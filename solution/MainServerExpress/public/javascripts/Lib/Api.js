/**
 * @module Api
 * @description This module provides functions to interact with the server.
 *
 */

/*
* An asynchronous operation that sends a POST request to the local
* server to fetch club data based on the clubId.
* If the request is successful, it returns the player data;
* otherwise, it handles the error
 */

/**
 * Fetches club data from the server.
 * @param {string} clubId - The ID of the club.
 * @returns {Promise<Club>} The club data.

 */
export async function getClub(clubId) {
    try {
        const response = await axios.post(`/club/${clubId}`);
        return response.data;
    } catch (error) {
        console.error("Error in getClub:", error);
    }
}

/**
 * Fetches club data from the server.
 * @param {string} clubId - The ID of the club.
 * @returns {Promise<ClubStats>} The club data.
 */
export async function getStatistics(clubId) {
    try {
        const response = await axios.post(`Club/getStatisticsFromClubId/${clubId}`);

        return response.data;
    } catch (error) {
        console.error(error+"Error in get club");
    }

}


//è un operazione asincrona che invia una richiesta POST al server locale per ottenere i dati del giocatore con playerid, se la richiesta ha successo restituisce i dati del giocatore altrimenti gestisce l'errore
/*
* An asynchronous operation that sends a POST request to the local
* server to fetch player data based on the playerid.
* If the request is successful, it returns the player data;
* otherwise, it handles the error
 */
export async function getPlayer(playerid) {
    try {
        const response = await axios.post(`/player/searchbyid/${playerid}`);
        return response.data;
    } catch (error) {
        console.error(error+"Error in get player");
    }
}


/**
 * Fetches games data from the server.
 * @param {string} clubId - The ID of the club.
 * @param season
 * @returns {Promise<GamesArray>} The list of games of the club.
 */
export async function getGames(clubId, season) {
    try {
        const response = await axios.post(
            'game/GetGame/',
            { club_id: clubId, season: season },
            { headers: { 'Content-Type': 'application/json' } }
        );
        return response.data;
    } catch (error) {
        console.error(error);
        // Handle error as needed
    }
}

/**
 * Fetches the list of competitions from the server.
 * @param clubId - The ID of the club.
 * @returns {Promise<*>} - The list of Player of the club.
 */
export async function getPlayersbyclub(clubId) {
    try {
        const response = await axios.post(`/player/searchByClubId/${clubId}`);
        return response.data;
    } catch (error) {
        console.error(error+"Error in get club");
    }

}


/**
 * Fetches competition data from the server.
 * @param {string} Competitionid - The ID of the competition.
 * @returns {Promise<Competition>} The competition data.
 */
export async function getCompetitionEurById(Competitionid) {
    try {
        const response = await axios.post(`/CompetitionEur/${Competitionid}`);
        return response.data;
    } catch (error) {
        console.error(error + "Error in get competition");
    }

}

/**
 * Fetches the valuation of market value of a player from the server.
 * @param {string} playerid - The ID of the player.
 * @returns {Promise<PlayerValuation>} The valuation data of the player.
 */
export async function getPlayerValution(playerid) {
    try {
        const response = await axios.post(`/player/playerValuation/search/${playerid}`);
        return response.data;
    } catch (error) {
        console.error(error+"Error in get Player Valution");
    }}



/**
* Fetches the image URL for a club with the provided ID.
* @param {string} clubid - The ID of the club.
* @returns {string} The URL of the club's image.
*/
export async function getimgfromclubid(clubid) {
    try {
        const clubResponse = await axios.post(`/club/${clubid}`);
        return clubResponse.data.url;
    } catch (error) {
        console.error(error);
    }
}

/**
 * Fetches the image URL for a player with the provided ID.
 * @param {string} playerId - The ID of the player.
 * @returns {Promise<string>} The URL of the player's image.
 */
export async function getPlayerImageUrl(playerId) {
    try {
        const response = await axios.post(`/player/searchbyid/${playerId}`);

        if (response.status === 200 && response.data) {
            // Restituisce l'URL dell'immagine del giocatore, se presente
            return response.data.imageUrl || 'https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';
        } else {
            // In caso di risposta non valida, restituisce l'immagine predefinita
            return 'https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';
        }
    } catch (error) {
        console.error(`Errore durante il recupero dell'immagine per il giocatore con ID ${playerId}:`, error);
        // Restituisce l'immagine predefinita in caso di errore
        return 'https://img.a.transfermarkt.technology/portrait/header/default.jpg?lm=1';
    }
}