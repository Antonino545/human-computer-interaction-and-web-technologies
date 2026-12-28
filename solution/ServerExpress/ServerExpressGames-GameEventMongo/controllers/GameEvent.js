const ModelGameEvent = require('../models/GameEvent');

/**
 * Returns the game events that match the given game_event_id.
 *
 * @param {Number} game_event_id - The ID of the game event to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the game_event_id.
 */
function getGameEventById(game_event_id){   //funzione che accetta un parametro game_id
    return new Promise( (resolve, reject) => {   //restituisce una promise, risolta o rigettata in base al risultato della query
        ModelGameEvent.find({game_event_id: game_event_id})  //esegue query cercando tutti i documenti corrispondenti al valore di 'game_id'.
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
module.exports.getGameEventById = getGameEventById;

/**
 * Returns the game events that match the given game_id.
 *
 * @param {Number} game_id - The ID of the game to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the game_id.
 */
function getGameEventByIdgame(game_id) {
    console.log(game_id);
    return new Promise((resolve, reject) => {
        ModelGameEvent.find({ game_id: game_id })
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

module.exports.getGameEventByIdgame = getGameEventByIdgame;

/**
 * Returns the game events that match the given club_id.
 *
 * @param {Number} club_id - The ID of the club to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the club_id.
 */
function getGameEventByIdclub(club_id) {
    return new Promise((resolve, reject) => {
        ModelGameEvent.find({ club_id: club_id })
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

module.exports.getGameEventByIdclub = getGameEventByIdclub;

/**
 * Returns the game events that match the given player_id.
 *
 * @param {Number} player_id - The ID of the player to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the player_id.
 */
function getGameEventByIdplayer(player_id) {
    return new Promise((resolve, reject) => {
        ModelGameEvent.find({ player_id: player_id })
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

module.exports.getGameEventByIdplayer = getGameEventByIdplayer;


/**
 * Returns the game events that match game_id, player_id, and club_id.
 *
 * @param {Number} game_id - The ID of the game to search for.
 * @param {Number} player_id - The ID of the player to search for.
 * @param {Number} club_id - The ID of the club to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the criteria.
 */
function getGameEventByIdGameidPlayeridClubid(game_id,player_id,club_id){   //funzione che accetta un parametro game_id
    return new Promise( (resolve, reject) => {   //restituisce una promise, risolta o rigettata in base al risultato della query
        ModelGameEvent.find({game_id: game_id ,player_id: player_id,club_id: club_id})  //esegue query cercando tutti i documenti corrispondenti al valore di 'game_id'.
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
module.exports.getGameEventByIdGameidPlayeridClubid = getGameEventByIdGameidPlayeridClubid;

/**
 * Returns the game events that match game_id and club_id.
 *
 * @param {Number} game_id - The ID of the game to search for.
 * @param {Number} club_id - The ID of the club to search for.
 * @returns {Promise<Array>} - A promise that resolves to an array of game event objects matching the criteria.
 */
function getGameEventByIdGameidClubid(game_id,club_id){   //funzione che accetta un parametro game_id
    return new Promise( (resolve, reject) => {   //restituisce una promise, risolta o rigettata in base al risultato della query
        ModelGameEvent.find({game_id: game_id ,club_id: club_id})  //esegue query cercando tutti i documenti corrispondenti al valore di 'game_id'.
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
module.exports.getGameEventByIdGameidClubid = getGameEventByIdGameidClubid;
