const Game = require('../models/Games');

/**
 * Returns the games that match the given game_id input.
 *
 * @param {Number} game_id - The ID of the game to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game objects matching the game_id.
 */
function getGamesById(game_id){   //funzione che accetta un parametro game_id
    return new Promise( (resolve, reject) => {   //restituisce una promise, risolta o rigettata in base al risultato della query
        Game.find({game_id: game_id})  //esegue query cercando tutti i documenti corrispondenti al valore di 'game_id'.
            .then(results  => {
                results.forEach((character) =>{
                    character._id = null;   //questo per tenere l'id privato e far si che non sia visto da tutti pubblicamente quando sono restituiti i dati
                });
                resolve(results);

            })
            .catch(error =>{   //Se c'è errore nella query, il catch viene chiamato e la Promise viene rigettata con l'errore.
                reject(error);
            });

        });

}
module.exports.getGamesById = getGamesById;

/**
 * Search among the games all the matches involving a specific club during a specified season.
 *
 * @param {Number} club_id - The ID of the club.
 * @param {Number} season - The season to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game objects.
 */
function getGetGameClubidSeason(club_id, season) {
    return new Promise((resolve, reject) => {
        Game.find({
            $or: [
                { home_club_id: club_id, season: season },
                { away_club_id: club_id, season: season }
            ]
        })
            .then(results => {
                results.forEach((character) => {
                    character._id = null;
                });
                resolve(results);
            })
            .catch(error => {
                reject(error);
            });
    });

}

module.exports.getGetGameClubidSeason = getGetGameClubidSeason;

/**
 * Returns the games involving a specified club.
 *
 * @param {Number} club_id - The ID of the club.
 * @returns {Promise<Array>} - A promise that resolves to an array of game objects.
 */
function getClubId(club_id){
    return new Promise( (resolve, reject) => {
        Game.find({club_id: club_id})
            .then(results  => {
                results.forEach((character) =>{
                    character._id = null;
                });
                resolve(results);

            })
            .catch(error =>{   //Se c'è errore nella query, il catch viene chiamato e la Promise viene rigettata con l'errore.
                reject(error);
            });

    });

}
module.exports.getClubId = getClubId;

/**
 * Searches for all games associated with a competition and returns an array of the years in which the matches related to that competition took place.
 *
 * @param {String} competitionId - The ID of the competition.
 * @returns {Promise<Array>} - A promise that resolves to an array of years.
 */
async function getCompetitionYears(competitionId) {
    try {
        // Trova tutti i giochi associati a una competizione specifica
        const games = await Game.find({ competition_id: competitionId });

        // Estrai l'anno dalla data di ciascun gioco e mettilo in un set per evitare duplicati
        const years = new Set();
        games.forEach(game => {
            const gameDate = game.date;
            const year = gameDate.getFullYear();
            years.add(year);
        });

        // Converti il set in un array, quindi ordina l'array in ordine crescente degli anni
        const sortedYears = Array.from(years).sort((a, b) => a - b);

        // Restituisci l'array ordinato degli anni
        return sortedYears;
    } catch (error) {
        console.error('Errore durante il recupero degli anni delle competizioni:', error);
        throw error;
    }
}

module.exports.getCompetitionYears = getCompetitionYears;

/**
 * Searches for all the matches related to a specified competition during a specified season and returns the IDs of the clubs involved in those matches.
 *
 * @param {String} competitionId - The ID of the competition.
 * @param {Number} season - The season to search for.
 * @returns {Promise<Set>} - A promise that resolves to a set of club IDs.
 */
async function getSquadreCompetizioneStagione(competitionId, season) {
    try {
        // Esegui una query per trovare tutte le partite con la competizione e la stagione specificate
        const games = await Game.find({ competition_id: competitionId, season: season });

        // Inizializza un set per memorizzare gli id delle squadre
        const squadreSet = new Set();

        // Itera su ogni partita trovata e aggiungi gli id delle squadre al set
        games.forEach(game => {
            squadreSet.add(game.home_club_id);
            squadreSet.add(game.away_club_id);
        });

        // Converte il set in un array e lo restituisce

        return squadreSet;
    } catch (error) {
        console.error('Errore durante il recupero delle squadre:', error);
        throw error;
    }

}


module.exports.getSquadreCompetizioneStagione = getSquadreCompetizioneStagione;

/**
 * Calculates the club statistics for a specified competition and season, and sends the result as a JSON response.
 *
 * @param {String} competition_id - The ID of the competition.
 * @param {Number} season - The season to search for.
 * @param {Object} res - The response object to send the result.
 */
async function getClubStatsByCompetitionAndSeason(competition_id, season, res) {
    try {
        // Trova tutte le partite nella competizione e stagione specificate
        const games = await Game.find({ competition_id, season });

        // Oggetti per memorizzare le statistiche per ogni squadra
        const stats = {};

        games.forEach(game => {
            // Inizializza le statistiche per ogni squadra se non esistono già
            if (!stats[game.home_club_id]) {
                stats[game.home_club_id] = { wins: 0, losses: 0, draws: 0 };
            }
            if (!stats[game.away_club_id]) {
                stats[game.away_club_id] = { wins: 0, losses: 0, draws: 0 };
            }

            // Aggiorna le statistiche in base al risultato della partita
            if (game.home_club_goals > game.away_club_goals) {
                // La squadra di casa ha vinto
                stats[game.home_club_id].wins += 1;
                stats[game.away_club_id].losses += 1;
            } else if (game.away_club_goals > game.home_club_goals) {
                // La squadra in trasferta ha vinto
                stats[game.away_club_id].wins += 1;
                stats[game.home_club_id].losses += 1;
            } else {
                // La partita è finita in pareggio
                stats[game.home_club_id].draws += 1;
                stats[game.away_club_id].draws += 1;
            }
        });

        res.status(200).json(stats);
    } catch (error) {
        console.error('Errore nel recupero delle statistiche per squadra:', error);
        res.status(500).json({ message: 'Errore nel recupero delle statistiche per squadra' });
    }
}

module.exports.getClubStatsByCompetitionAndSeason = getClubStatsByCompetitionAndSeason;
