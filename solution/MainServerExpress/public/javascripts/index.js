/**
 * @module index
 * @description This module exports functions for fetching and displaying Clubs of the moment.
 */
import {getClub} from "./Lib/Api";

/**
 * @function addClubsofthemoment
 * @description Fetches and displays the Clubs of the moment.
 */
function addClubsofthemoment() {
    getClubsofthemoment().then(() => {

    }).catch(e => {
        console.error(e);
    });
}

/**
 * @function getClubsofthemoment
 * @description Fetches the Clubs of the moment from the server.
 * @returns {Promise<Array>} - Returns a promise that resolves with the Clubs of the moment.
 */
async function  getClubsofthemoment() {
    const response = await axios.post("users/Clubofthemoment");
    const clubs = response.data.clubs;
    console.log(clubs);
    if (clubs.length === 0) {
        const club = await  getClub("416")
        const card = createCard(club.name, club.url, club.clubId);
        document.getElementById("Clubsofthemoment").appendChild(card);
        return null;
    }
    return clubs.forEach(club => {
        console.log(club);
        getClub(club._id).then((clubData) => {

            const card = createCard(clubData.name, clubData.url, (club._id).toString());
            document.getElementById("Clubsofthemoment").appendChild(card);
        });
    });
}
/**
 * @function createCard
 * @description Creates a card for a club.
 * @param {string} clubName - The name of the club.
 * @param {string} clubImageUrl - The URL of the club's image.
 * @param {string} clubId - The ID of the club.
 * @returns {HTMLElement} - Returns the card element.
 */
function createCard(clubName, clubImageUrl, clubId) {
    // Creazione della colonna
    const colDiv = document.createElement("div");
    colDiv.className = "col mb-4";

    // Creazione della card
    const cardDiv = document.createElement("div");
    cardDiv.className = "card h-100 shadow-sm";

    // Corpo della card
    const cardBodyDiv = document.createElement("div");
    cardBodyDiv.className = "card-body center-content";

    // Titolo della card
    const cardTitle = document.createElement("h2");
    cardTitle.className = "fw-bold card-title";
    cardTitle.textContent = clubName; // Imposta il testo del titolo

    // Immagine della card
    const cardImage = document.createElement("img");
    cardImage.src = clubImageUrl; // Imposta l'URL dell'immagine
    cardImage.className = "img-card";
    cardImage.alt = `Logo ${clubName}`; // Testo alternativo dell'immagine

    // Link per maggiori informazioni
    const learnMoreButton = document.createElement("a");
    learnMoreButton.href = `club?clubid=${clubId}`; // URL del club
    learnMoreButton.className = "btn btn-primary shadow";
    learnMoreButton.textContent = "Learn more"; // Testo del bottone

    // Inserimento degli elementi nella struttura
    cardBodyDiv.appendChild(cardTitle);
    cardBodyDiv.appendChild(cardImage);
    cardBodyDiv.appendChild(document.createElement("br")); // Aggiungi un'interruzione di linea
    cardBodyDiv.appendChild(learnMoreButton); // Aggiungi il bottone "Learn more"

    cardDiv.appendChild(cardBodyDiv);
    colDiv.appendChild(cardDiv);

    // Restituzione della colonna completa
    return colDiv;
}

/**
 * @description Event listener that calls the function to add the Clubs of the moment when the DOM content is loaded.

 */
document.addEventListener('DOMContentLoaded', function() {
    addClubsofthemoment();
});