/**
 * @module Club
 */
import {checkIsFollowed, getCookie, setFollowButtonListener} from './Lib/FollowManager';
import {getClub, getCompetitionEurById, getGames, getPlayersbyclub, getStatistics} from "./Lib/Api";

/**
 * Retrieves the club ID from the URL.
 * @returns {string} The club ID.
 */
function getClubId() {
    const url = new URL(window.location.href);
    return url.searchParams.get("clubid");
}

/**
 * Redirects the user to the error page.
 */
function redirectToErrorPage() {
    window.location.href = "../Error";
}
// It's an event that triggers when the HTML document has been loaded
document.addEventListener('DOMContentLoaded', init);

/**
 * Sets the search listeners.
 */
function setSearchListeners() {
    const searchInput = document.getElementById("searchPlayer");
    const searchButton = document.getElementById("searchButton");

    const filterPlayers = (query) => {
        const playerCards = document.querySelectorAll("#list-player .col.mb-4");
        playerCards.forEach((card) => {
            const playerName = card.querySelector(".card-title a").innerText.toLowerCase();
            card.style.display = playerName.includes(query) ? "block" : "none";
        });
    };

    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase();
        filterPlayers(query);
    });

    searchButton.addEventListener("click", function () {
        const query = searchInput.value.toLowerCase();
        filterPlayers(query);
    });
}

/**
 * Initializes the club page.
 * @returns {Promise<void>} - A promise that resolves when the club page has been initialized.
 */
async function init() {
    const clubId = getClubId();
    if (!clubId) {
        redirectToErrorPage();
        return;
    }

    const club = await getClub(clubId);
    if (club === "") {
        redirectToErrorPage();
        return;
    }
    const stacicsClub=await getStatistics(clubId);
    await displayClubDetails(club,stacicsClub);
    await displayPlayers(await getPlayersbyclub(clubId));

    const games = await getGames(clubId, club.lastSeason);
    await displayGames(games, club);

    setSearchListeners();
    setFollowButtonListener(clubId,"Club");
    checkIsFollowed(clubId, getCookie('authToken'), "Club");
}


/**
 * Displays the players in the UI.
 * @param players - The players data.
 */
function displayPlayers(players) {
    console.log(players);
    for (const player of players) {
        let age= new Date().getFullYear()-new Date(player.dateOfBirth).getFullYear();
        addPlayerList(player.name,player.subPosition, player.countryOfCitizenship ,age, player.playerId,player.imageUrl);
    }}

/**
 * Updates the UI with the club details.
 * @param {Object} club - The club data.
 */
function displayClubDetails(club,stacicsClub) {
    document.getElementById("ClubName").innerText = club.name;
    document.getElementById("NameClub").innerText += club.name;
    document.getElementById("imageClub").src = club.url;
    document.getElementById("imageClub").alt = `${club.name} logo`;
    document.getElementById("ClubStadium").innerText = "Stadium: " +club.stadiumName;
    document.getElementById("Clubinformation").innerHTML = `
    <div class="col">
        <h2>${club.averageAge}</h2>
        <p>Average age</p>
    </div>
<div class="col">
    <h2>
        ${club.netTransferRecord < 0 ? `€ -${Math.abs(club.netTransferRecord) >= 1000000 ?
            `${(Math.abs(club.netTransferRecord) / 1000000).toFixed(2)}m` :
            Math.abs(club.netTransferRecord) >= 1000 ?
                `${(Math.abs(club.netTransferRecord) / 1000).toFixed(0)}k` :
                `${Math.abs(club.netTransferRecord)}`}` :
        `€ +${Math.abs(club.netTransferRecord) >= 1000000 ?
            `${(Math.abs(club.netTransferRecord) / 1000000).toFixed(2)}m` :
            Math.abs(club.netTransferRecord) >= 1000 ?
                `${(Math.abs(club.netTransferRecord) / 1000).toFixed(0)}k` :
                `${Math.abs(club.netTransferRecord)}`}`}
    </h2>
    <p>Transfer record</p></div>
    <div class="col">
        <h2>${club.squadSize}</h2>
        <p>Squad Size</p>
    </div>
    <div class="col">
        <h2>${club.foreignersNumber} (${club.foreignersPercentage.toFixed(1)}%)</h2>
        <p>Foreigners</p>
    </div>
     <div class="col">
        <h2>${club.nationalTeamPlayers}  (${((club.nationalTeamPlayers / club.squadSize) * 100).toFixed(1)}%)</h2>
        <p>National Club Players</p>
    </div>
<div class="col">
        <h2>${club.lastSeason}</h2>
        <p>Last Season</p>
    </div>
    <div class="col">
        <h2>${stacicsClub.wins}(${((stacicsClub.wins / (stacicsClub.wins + stacicsClub.losses + stacicsClub.draws)) * 100).toFixed(1)}%)</h2>
        <p>Wins</p>
    </div>
    <div class="col">
        <h2>${stacicsClub.losses}(${((stacicsClub.losses / (stacicsClub.wins + stacicsClub.losses + stacicsClub.draws)) * 100).toFixed(1)}%)</h2>
        <p>Losses</p>
    </div>
    <div class="col">
        <h2>${stacicsClub.draws}(${((stacicsClub.draws / (stacicsClub.wins + stacicsClub.losses + stacicsClub.draws)) * 100).toFixed(1)}%)</h2>
        <p>Draws</p>
    </div>
`;
    let clubGamesSeason=  document.getElementById("clubGamesSeason");
    for (let i = 2012; i <= club.lastSeason; i++) {
        let a = document.createElement('a');
        a.classList = "btn btn-primary shadow mb-1 mx-1";
        a.type = "button";
        a.textContent = i;
        a.addEventListener('click', async function () {
            await displayGames(await getGames(club.clubId, i), club);
        });
        clubGamesSeason.appendChild(a); // Aggiungi l'elemento al documento HTML, cambia document.body con il contenitore desiderato
    }


}
/**
 * Updates the UI with the games data.
 * @param {Array} games - The games data.
 * @param {Object} club - The club data.
 */
async function displayGames(games, club) {
    document.getElementById("ClubGames").innerHTML = "";
    let data;
    for (const game of games) {
        let opponentClub = null;
        if (game.away_club_id !== club.clubId && game.away_club_id !== undefined) {
            opponentClub = await getClub(game.away_club_id);

        } else if (game.home_club_id !== club.clubId && game.away_club_id !== undefined) {
            opponentClub = await getClub(game.home_club_id);
        }
        let competition = await getCompetitionEurById(game.competition_id);
        data = new Date(game.date).toLocaleDateString('it-IT');
        if (game.home_club_id === club.clubId) {
            document.getElementById("ClubGames").appendChild(generateTimelineItem(data, club.name, game.home_club_id, game.home_club_goals, club.url, game.away_club_goals, game.away_club_name, game.away_club_id, opponentClub.url || 'assets/ClubsNologo.svg', game.game_id, competition.competitionName, game.competition_id));
        } else {
            document.getElementById("ClubGames").appendChild(generateTimelineItem(data, club.name, club.clubId, game.away_club_goals, club.url, game.home_club_goals, game.home_club_name, game.home_club_id, opponentClub.url || 'assets/ClubsNologo.svg', game.game_id, competition.competitionName, game.competition_id));
        }


    }
}

/**
 * Generates a timeline item for a game.
 * @param {string} matchday - The matchday.
 * @param {string} club1Name - The name of the first club.
 * @param {string} club1Id - The ID of the first club.
 * @param {number} score1 - The score of the first club.
 * @param {string} logo1 - The logo URL of the first club.
 * @param {number} score2 - The score of the second club.
 * @param {string} club2Name - The name of the second club.
 * @param {string} club2Id - The ID of the second club.
 * @param {string} logo2 - The logo URL of the second club.
 * @param {string} gamesLink - The games link.
 * @param {string} competitionName - The name of the competition.
 * @param {number} competitionId - The ID of the competition.
 * @returns {HTMLDivElement} The timeline item.
 */
function generateTimelineItem(matchday, club1Name, club1Id, score1, logo1, score2, club2Name, club2Id, logo2, gamesLink, competitionName, competitionId) {
    const timelineItem = document.createElement('div');
    timelineItem.classList.add('timeline', 'timeline-left', 'mx-lg-10');

    timelineItem.innerHTML = `
        <div class="timeline-item m-4 row text-center p-2 card-player" onclick="window.location.href='Game?gamesid=${gamesLink}'">
            <div class="timeline-day">${matchday}</div>

            <div class="col">
                <div class="col text-primary">${score1}</div>
                <img src="${logo1}" class="col logo-timeline" alt="logo_${club1Name}">
                <a href="club?clubid=${club1Id}"><div class="col text-primary">${club1Name}</div></a>
            </div>
            <a class="col-md fs-2 fw-bolder align-content-center" href="Game?gamesid=${gamesLink}">VS</a>
            <div class="col">
                <div class="col text-primary">${score2}</div>
                <img src="${logo2}" class="col logo-timeline" alt="logo_${club2Name}">
                <a href="club?clubid=${club2Id}"><div class="col text-primary">${club2Name}</div></a>
            </div>
            <a class="col-12  " href="Competition?=Competitionid=${competitionId}">${competitionName}</a>
            <a class="col-12  " href="Game?gamesid=${gamesLink}">Read More</a>
        </div>
    `;
    return timelineItem;
}

/**
 * Adds a player to the player list.
 * @param {string} Name - The name of the player.
 * @param {string} Position - The position of the player.
 * @param {string} eta - The age of the player.
 * @param {string} imageurl - The image url of the player.
 * @param {string} Nationality - The nationality of the player.
 * @param playerid - The id of the player.
 */
function addPlayerList(Name, Position, Nationality, eta, playerid, imageurl) {
    const playerList = document.getElementById("list-player"); // Sezione dove aggiungere le card
    const card = document.createElement("div"); // Creazione di un nuovo div
    card.className = "col mb-4"; // Aggiunta delle classi Bootstrap per le card e margine inferiore
    const displayText = Nationality === null ? 'undefined' : Nationality;

    // Costruzione della card
    card.innerHTML = `
  <div class="col-auto card card-player card-list-player  mb-3">
        <div class="row g-0">
            <div class="col-md-4 card-body d-flex align-items-center justify-content-center ">
                <img src="${imageurl}" class="img-fluid " alt="Player image: ${Name}"
                        onerror="this.onerror=null; this.src='https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';"
>
            </div>
            <div class="col-md-8">
                <div class="card-body">
                    <h5 class="card-title">
                        <a href="Player?playerid=${playerid}">${Name}</a>
                    </h5>
                    <p class="card-text">Position: ${Position}</p>
                    <p class="card-text">Nationality: ${displayText}</p>
                    <p class="card-text">Age: ${eta}</p>
                </div>
            </div>
        </div>
        </div>
    `;

    playerList.appendChild(card); // Aggiunge la card alla lista dei giocatori
}
