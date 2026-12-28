/*
 * This script is responsible for fetching and displaying competition data.
 * It handles asynchronous data retrieval, updates the UI, and manages user interactions.
 */


// Import necessary functions from other modules
import {setFollowButtonListener, checkIsFollowed, getCookie} from "./Lib/FollowManager";
import {getClub, getCompetitionEurById} from "./Lib/Api";


/*
* It's an event that triggers when the HTML document has been loaded
*/

document.addEventListener('DOMContentLoaded', async () => {
    const url = new URL(window.location.href);  //ottiene l'url della pagina corrente
    const competitionId = url.searchParams.get("competitionid");  //ottiene l'id dalla pagina corrente
    //Fetch competition data
    const CompetitionEur = await getCompetitionEurById(competitionId);  //chiama la funzione getCompetitionEurById per ottenre i dati della competizione
    // Redirect to error page if competition data is not found
    if (CompetitionEur === "") {
        window.location.href = "../Error"
    }

    // Display competition information
    await displayCompetition(CompetitionEur); //visualizza le informazioni della competizione
    checkIsFollowed(competitionId, getCookie('authToken'), "Competition");

    //get the of the competition by season
    const competionYears = await getButtonYears(competitionId);  //prende gli anni delle stagioni della competizione
    const lastYear = competionYears.length > 0 ? competionYears[competionYears.length - 1] : null;  //ultimo anno tra quelli trovati
    //If the year are found, display the latest season information
    if (lastYear) {
        await displayCompSeason(competitionId, lastYear);
    }
    //Display button for different competition years
    await displayButton(competitionId,competionYears); //viaulaizza i bottoni dei vari anni delle competizioni

    //Set follow button listener and check if the competition is followed
    setFollowButtonListener(competitionId,"Competition");

});



/**
 * Displays competition information such as the competition's name and logo.
 * @param {Object} CompetitionEur - The competition data.
 */
async function displayCompetition(CompetitionEur) {

    document.getElementById("NameCompetition").innerText += " " + CompetitionEur.competitionName;
    document.getElementById("CompetitionName").innerText += " " + CompetitionEur.competitionName;  //dove c'è id CompetitionName
    document.getElementById("MatchName").innerText += " " + CompetitionEur.competitionName;
    document.getElementById("competitionImage").src = CompetitionEur.url;
    document.getElementById("competitionImage").alt = `${CompetitionEur.competitionName || "Undefined"} logo`;


}

//Obtains the years of the competition seasons through an asynchronous call with the competition Id
/**
 * Fetches the years of the competition seasons.
 * @param {string} Competitionid - The competition ID.
 * @returns {Array} The years of the competition seasons.
 */
async function getButtonYears(Competitionid) {
    try {
        const response = await axios.post(`CompetitionEur/getCompetitionYears/competitionId/${Competitionid}`);
        return response.data;
    } catch (error) {
        console.error(error + "Error in get button years");
    }

}

//Display and create the buttons for the years of the competition seasons, using the obtained years

/**
 * Displays buttons for the competition seasons.
 * @param {string} competitionId - The competition ID.
 * @param {Array} competitionYears - The years of the competition seasons.
 */
async function displayButton(competitionId,competionYears) {
    const ButtonContainer = document.getElementById("ButtonContainer");
    ButtonContainer.innerHTML = ""; // Pulisce il contenuto del container prima di inserire i nuovi bottoni

    for (const yearText of competionYears) {
        const button = document.createElement('button');
        button.textContent = yearText; // Imposta il testo del bottone al valore dell'array
        button.classList = "btn btn-primary shadow mb-5 mx-1";
        button.addEventListener('click', async function () {
                await displayCompSeason(competitionId, yearText);
            }
        );
        ButtonContainer.appendChild(button); // Aggiunge il bottone al container
    }
}



//prende tutte le squadre con quell'id che hanno giocato nella season di quell'anno

//It retrieves all the Clubs with that ID that have played in the season of that year
/**
 * Fetches the clubs that played in a specific season of a competition.
 * @param {string} Competitionid - The competition ID.
 * @param {string} season - The season year.
 * @returns {Array} The IDs of the clubs.
 */
async function getCompetitionSeason(Competitionid, season) {

    try {
        const response = await axios.post(`game/getCompetitionSeason/`, {
            competition_id: Competitionid,
            season: season
        });
        return response.data;
    } catch (error) {
        console.error("Error in get game", error);
        throw error; // Rilancia l'errore per gestirlo altrove, se necessario
    }
}

//Display information about the Clubs that have played in a specific season of a specific competition
/**
 * Displays information about the clubs that played in a specific season of a competition.
 * @param {string} Competitionid - The competition ID.
 * @param {string} season - The season year.
 */
async function displayCompSeason(Competitionid, season) {
    var squadInfo = document.getElementById("InfoSquad");
    squadInfo.innerHTML = "";

    const clubsId = await getCompetitionSeason(Competitionid, season);
    const WinLoseDraw =  await getWinLosserDraw(Competitionid, season);

    // Creare un array di oggetti contenenti le informazioni del club e il numero di vittorie
    let clubsWithWins = [];
    for (const clubId of clubsId) {
        let club = await getClub(clubId);
        if (club !== "") {
            clubsWithWins.push({
                id: clubId,
                name: club.name,
                url: club.url,
                squadSize: club.squadSize,
                averageAge: club.averageAge,
                foreignersNumber: club.foreignersNumber,
                wins: WinLoseDraw[clubId].wins,
                losses: WinLoseDraw[clubId].losses,
                draws: WinLoseDraw[clubId].draws
            });
        }
    }

    // Ordinare l'array in base al numero di vittorie in ordine decrescente
    clubsWithWins.sort((a, b) => b.wins - a.wins);
console.log(clubsWithWins);
    // Aggiungere le righe alla tabella nell'ordine corretto
    clubsWithWins.forEach(club => {
        var row = squadInfo.insertRow();
        row.innerHTML = `<td><img src="${club.url}" class="imgSmall"></td>
                <td><a class="link" href="club?clubid=${club.id}">${club.name}</a></td>
                <td>${club.squadSize}</td>
                <td>${club.averageAge}</td>
                <td>${club.foreignersNumber}</td>
                <td>${club.wins}</td>
                <td>${club.losses}</td>
                <td>${club.draws}</td>`;
    });
}

/**
 * Fetches the win/loss/draw statistics for clubs in a specific season of a competition.
 * @param {string} competition_id - The competition ID.
 * @param {string} season - The season year.
 * @returns {Object} The win/loss/draw statistics for the clubs.
 */

async function getWinLosserDraw(competition_id, season){
    try {
        const response = await axios.post(`CompetitionEur/getClubWins/competition/`, {
            competition_id: competition_id,
            season: season
        });
        return response.data;
    } catch (error) {
        console.error("Error in get game", error);
        throw error; // Rilancia l'errore per gestirlo altrove, se necessario
    }
}

