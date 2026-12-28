/**
 * This script is responsible for fetching and displaying game data.
 * It fetches data from various endpoints and updates the UI accordingly.
 * It also handles errors and displays a loading spinner while fetching data.
 */

// Event listener for when the DOM is fully loaded
import {getimgfromclubid,getPlayerImageUrl} from "./Lib/Api";

document.addEventListener('DOMContentLoaded', async () => {
    // Create and append a loading spinner to the DOM
    const spinner = createSpinner();
    document.getElementById("spinner-container").appendChild(spinner);

    try {
        // Fetch game and competition data
        const gameId = new URL(window.location.href).searchParams.get("gamesid");
        const [gameResponse] = await Promise.all([
            axios.post(`/game/game_id/${gameId}`),
        ]);
        const competitionID=await gameResponse.data[0].competition_id;
        let competitionResponse=await axios.post(`/CompetitionEur/${competitionID}`);

        await updateUI(gameResponse.data[0], competitionResponse.data.competitionName);
        await Clubsquad(gameResponse.data[0].home_club_id, gameResponse.data[0].away_club_id, gameResponse.data[0].game_id);
    } catch (error) {
        // Log any errors
        console.error(error);
    } finally {
        // Remove the loading spinner
        spinner.remove();
    }
});
/**
 * Updates the UI with the provided game and competition data.
 * @param {Object} game - The game data.
 * @param {string} competitionName - The name of the competition.
 */
async function updateUI(game, competitionName) {
    const homeLogo = await getimgfromclubid(game.home_club_id) || 'assets/Clubs No logo white.svg';
    const awayLogo = await getimgfromclubid(game.away_club_id) || 'assets/Clubs No logo white.svg';

    document.getElementById("HomeScore").innerText = game.home_club_goals;
    document.getElementById("AwayScore").innerText = game.away_club_goals;
    document.getElementById("Awaylogo").src = awayLogo;
    document.getElementById("Homelogo").src = homeLogo;
    document.getElementById("HomeName").innerText = game.home_club_name;
    document.getElementById("AwayName").innerText = game.away_club_name;
    document.getElementById("Stadium").innerText = `${game.stadium}\n Attendance: ${game.attendance}`;
    document.getElementById("referee").innerText = `Referee: ${game.referee}`;
    document.getElementById("date").innerText = `Date: ${game.date.split('T')[0]}\n ${competitionName || 'Competition Unknown'}`;
}


/**
 * Fetches and displays the club squads for the given game.
 * @param homeid - The ID of the home club.
 * @param awayid - The ID of the away club.
 * @param gameid - The ID of the game.
 * @returns {Promise<void>} - A promise that resolves when the squads have been fetched and displayed.
 */
async function Clubsquad(homeid, awayid, gameid) {
    try {
        const [gameLineupsResponse, gameEventResponse, appearancesResponse] = await Promise.all([
            axios.post(`/game/getGameLineups/${gameid}`),
            axios.post(`/game/GetGameEvent/${gameid}`),
            axios.post('game/GetAppearancesBygame/', { game_id: gameid }, { headers: { 'Content-Type': 'application/json' } })
        ]);

        const gameLineups = gameLineupsResponse.data;
        const gameEvents = gameEventResponse.data;
        const playerAppearances = appearancesResponse.data;
        const playerList = gameLineups.map(player => player.player_id);
        gameEvents.sort((a, b) => a.minute - b.minute);

        // Process Summary
        processGameEvents(gameEvents, playerAppearances, homeid, awayid);
        // Fetch player image URLs
        const imageUrls = await fetchPlayerImageUrls(playerList);

        // add image in gameLineups data
        gameLineups.forEach((player) => {
            player.image_url = imageUrls[player.player_id];
        });

        // Prepare player data for rendering
        const playersData = preparePlayersData(gameLineups, playerAppearances);

        // Render starting lineup
        renderStartingLineup(playersData, homeid, awayid);

        // Add substitutions to the squads
        await addAllSubstitutions(gameEvents, new Map(playersData.map(player => [player.player_id, player])));

    } catch (error) {
        console.error("Error loading Clubs:", error);
    }
}

/**
 * Processes game events and updates the summaries.
 * @param gameEvents - The game events data.
 * @param playerAppearances - The player appearances data.
 * @param homeid - The ID of the home club.
 * @param awayid - The ID of the away club.
 */
function processGameEvents(gameEvents, playerAppearances, homeid, awayid) {
    gameEvents.forEach((event) => {
        const appearance = playerAppearances.find(ap => ap.player_id === event.player_id);
        if (!appearance) return;

        let summaryText;
        if (event.type === "Goals") {
            summaryText = `<p>Goal scored by <b>${appearance.player_name}</b> at minute ${event.minute} <img class="goal" alt="Football ball" src="assets/games/FootBall.svg" style="height: 15px;"></p>`;
        } else if (event.type === "Substitutions") {
            const playerIn = playerAppearances.find(ap => ap.player_id === event.player_in_id);
            const playerOut = playerAppearances.find(ap => ap.player_id === event.player_id);
            if (playerIn && playerOut) {
                summaryText = `<p>Substitution: Out <b>${playerOut.player_name}</b> in <b>${playerIn.player_name}</b> at minute ${event.minute}</p>`;
            }
        } else if (event.type === "Cards") {
            let cardType, iconClass;
            if (event.description.toLowerCase().includes("yellow")) {
                cardType = "Yellow";
                iconClass = "bi bi-file-post yellow-card";
            } else if (event.description.toLowerCase().includes("red")) {
                cardType = "Red";
                iconClass = "bi bi-file-post red-card";
            } else {
                cardType = "Unknown";
                iconClass = "";
            }
            summaryText = `<p>${cardType} card for <b>${appearance.player_name}</b> at minute ${event.minute} <i class="${iconClass}"></i></p>`;
        }
        if (summaryText) {
            if (event.club_id === homeid) {
                document.getElementById("HomeSummary").innerHTML += summaryText;
            } else if (event.club_id === awayid) {
                document.getElementById("AwaySummary").innerHTML += summaryText;
            }
        }
    });
}

/**
 * Fetches the image URLs for players.
 * @param {Array<number>} players - List of player IDs.
 * @returns {Promise<Object>} - Promise resolving to an object with player IDs as keys and image URLs as values.
 */
async function fetchPlayerImageUrls(players) {
    try {
        // Mappa ciascun ID giocatore all'URL dell'immagine corrispondente
        const imageUrlPromises = players.map(playerId => getPlayerImageUrl(playerId));
        const imageUrls = await Promise.all(imageUrlPromises);

        // Crea un oggetto associativo con gli ID giocatore come chiavi e gli URL delle immagini come valori
        const playerImageUrls = {};
        players.forEach((playerId, index) => {
            playerImageUrls[playerId] = imageUrls[index];
        });

        return playerImageUrls;
    } catch (error) {
        console.error("Error fetching player image URLs:", error);
        return {}; // Restituisci un oggetto vuoto in caso di errore
    }
}


/**
 * Prepares player data for rendering.
 * @param gameLineups - The game lineups data.
 * @param playerAppearances - The player appearances data.
 * @returns {*} - The prepared player data.
 */
function preparePlayersData(gameLineups, playerAppearances) {
    const appearancesMap = new Map(playerAppearances.map(ap => [ap.player_id, ap]));
    return gameLineups.map(player => {
        const appearance = appearancesMap.get(player.player_id);
        return {
            player_id: player.player_id,
            player_name: player.player_name,
            number: player.number,
            position: player.position,
            club_id: player.club_id,
            type: player.type,
            image_url: player.image_url,
            goals: appearance ? appearance.goals : 0,
            yellow_cards: appearance ? appearance.yellow_cards : 0,
            red_cards: appearance ? appearance.red_cards : 0
        };
    });
}

/**
 * Renders the starting lineup for both clubs.
 * @param playersData - The player data.
 * @param homeid - The ID of the home club.
 * @param awayid - The ID of the away club.
 */
function renderStartingLineup(playersData, homeid, awayid) {
    const awaySquadElement = document.getElementById("AwaySquad");
    const homeSquadElement = document.getElementById("HomeSquad");
    awaySquadElement.innerHTML = '';
    homeSquadElement.innerHTML = '';

    playersData.forEach(player => {
        const playerLi = createPlayerLi(player);
        if (player.club_id === homeid && player.type === "starting_lineup") {
            homeSquadElement.appendChild(playerLi);
        } else if (player.club_id === awayid && player.type === "starting_lineup") {
            awaySquadElement.appendChild(playerLi);
        }
    });
}

/**
 * Adds all substitutions to the UI.
 * @param {Array} gameEvents - The game events data.
 * @param {Map} playersMap - A map of player data.
 */
async function addAllSubstitutions(gameEvents, playersMap){
    for (const element of gameEvents) {
        if (element.type === "Substitutions") {
            const player = playersMap.get(element.player_in_id);
            try {
                const playersResponse = await axios.post(`player/searchbyid/${player.player_id}`);
                await AddSubstitution(player, element.player_id, playersResponse.data.imageUrl);
            } catch (error) {
                console.error("Error adding substitution" + error);
            }
        }
    }
}

/**
 * Creates a list item for a player.
 * @param {Object} player - The player data.
 * @returns {HTMLElement} The created list item.
 */
function createPlayerLi(player) {
    const li = document.createElement("li");
    const [PlayerName, playerSurname = ""] = player.player_name.split(" ");
    li.className = "list-group-item";
    li.innerHTML = playerTemplate(player, PlayerName, playerSurname,false);
    return li;
}

/**
 /**
 * Creates a template for a player list item or substitution.
 * @param {Object} player - The player data.
 * @param {string} PlayerName - The player's name.
 * @param {string} playerSurname - The player's surname.
 * @param {boolean} isSubstitution - Whether the player is a substitution.
 * @returns {string} The created template.
 */
function playerTemplate(player, PlayerName, playerSurname, isSubstitution) {
    const playerImage = player.image_url || 'https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';
    return `
        <div class="row h-100">
            <div class="col" id="${player.player_id}">
                <div class="col-auto">
                    <div class="row">
                        <div class="card card-player col-auto">
                            <div class="card-body">
                                <a href="/Player?playerid=${player.player_id}">
                                    <img src="${playerImage}" class="player-game" alt="${PlayerName} image"
                                        onerror="this.onerror=null; this.src='https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';">
                                </a>
                            </div>
                        </div>
                        <div class="col-auto align-self-start">
                            ${isSubstitution ? `<p>Enter:</p>` : '<br>'}
                            <a href="/Player?playerid=${player.player_id}">${player.number} ${PlayerName}<br> ${playerSurname}</a><br>
                            <p>${player.position}</p>
                            ${player.goals !== 0 ? `<img alt="Football ball" class="goal" src="assets/games/FootBall.svg" style=" height: 15px;"> ${player.goals}` : ''}
                            ${player.red_cards !== 0 ? `<i class="bi bi-file-post red-card" >${player.red_cards}</i>` : ''}
                            ${player.yellow_cards !== 0 ? `<i class="bi bi-file-post yellow-card" >${player.yellow_cards}</i>` : ''}
                            ${player.yellow_cards === 0 && player.red_cards === 0 && player.goals === 0 ? `<br>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
}


/**
 * Adds a substitution to the UI.
 * @param {Object} player - The player data.
 * @param {string} playerIdOut - The ID of the player being substituted out.
 */
async function AddSubstitution(player, playerIdOut) {
    try {
        const elementOut = document.getElementById(playerIdOut);
        if (!elementOut) {
            console.error(`Element with ID ${playerIdOut} not found in DOM`);
            return;
        }

        const parent = elementOut.parentNode;
        const arrow = document.createElement("div");
        arrow.className = "col-12 col-md-1 mx-auto center-content mb-3";
        arrow.innerHTML = `<i class="bi bi-arrow-left-right"></i>`;
        parent.appendChild(arrow);

        const playerInDiv = document.createElement("div");
        playerInDiv.className = "col";

        const [playerName, playerSurname = ""] = player.player_name.split(" ");

        playerInDiv.innerHTML = playerTemplate(player, playerName, playerSurname,true);
        parent.appendChild(playerInDiv);

    } catch (error) {
        console.error("Error adding substitution:", error);
    }
}

/**
 * Creates a loading spinner.
 * @returns {HTMLElement} The created spinner.
 */
function createSpinner() {
    const spinner = document.createElement("div");
    spinner.className = "spinner-border text-primary align-self-center mb-1";
    spinner.id = "loadingSpinner";
    spinner.role = "status";
    spinner.style.display = "block";
    return spinner;
}
