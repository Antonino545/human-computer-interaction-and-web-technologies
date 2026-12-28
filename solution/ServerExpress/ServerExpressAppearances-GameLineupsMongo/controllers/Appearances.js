Appearances = require("../models/Appearances");
/**
 * Retrieves appearances based on the game ID.
 * @param {string} game_id - The ID of the game.
 * @returns {Promise<Array>} - A promise that resolves to an array of appearances.
 */
function getAppearancesByGameId(game_id) {
    return new Promise((resolve, reject) => {
        Appearances.find({ game_id: game_id })
            .then(results => {
                results.forEach((appearance) => {
                    appearance._id = null;
                });
                resolve(results);
            })
            .catch(error => {
                reject(error);
            });
    });
}

/**
 * Retrieves appearances based on the game ID and player ID.
 * @param {string} game_id - The ID of the game.
 * @param {string} player_id - The ID of the player.
 * @returns {Promise<Array>} - A promise that resolves to an array of appearances.
 */
function getAppearancesByGameIdAndPlayerId(game_id, player_id) {
    return new Promise((resolve, reject) => {
        Appearances.find({ game_id: game_id, player_id: player_id })
            .then(results => {
                results.forEach((appearance) => {
                    appearance._id = null;
                });
                resolve(results);
            })
            .catch(error => {
                reject(error);
            });
    });
}

module.exports = {
    getAppearancesByGameId,
    getAppearancesByGameIdAndPlayerId
};
