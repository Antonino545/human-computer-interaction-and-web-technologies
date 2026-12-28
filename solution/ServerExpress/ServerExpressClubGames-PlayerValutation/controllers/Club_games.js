const axios = require('axios');
const Club_gamesModel = require('../models/Club_games');

/**
 * Fetches a game by its ID from the database.
 *
 * @param {string} game_id - The ID of the game to fetch.
 * @returns {Promise} - A promise that resolves to the game object, with the _id field set to null.
 * @throws {Error} - If an error occurs during the database operation.
 */
function getGameById(game_id) {
    return new Promise((resolve, reject) => {
        Club_gamesModel.findOne({ game_id: game_id })
            .then(results => {
                results._id = null;
                resolve(results);
            })
            .catch(error => {
                reject(error);
            });
    });
}

module.exports.getGameById = getGameById;

/**
 * Fetches game statistics for a given club ID.
 *
 * @param {number} club_id - The ID of the club to fetch statistics for.
 * @returns {Promise<{ wins: number, losses: number, draws: number }>} - A promise that resolves to an object containing the number of wins, losses, and draws.
 * @throws {Error} - If an error occurs during the database operation.
 */
async function GetStatisticsFromClubId(club_id) {
    try {
        const games = await Club_gamesModel.find({ club_id: club_id });

        let wins = 0;
        let losses = 0;
        let draws = 0;

        games.forEach(game => {
            // If the scores are equal, consider the result as a draw
            if (game.own_goals === game.opponent_goals) {
                draws++;
            } else if (game.is_win === true) {
                wins++;
            } else if (game.is_win === false) {
                losses++;
            }
        });

        return { wins, losses, draws };
    } catch (error) {
        throw new Error('Error fetching game statistics: ' + error.message);
    }
}

module.exports.GetStatisticsFromClubId = GetStatisticsFromClubId;

/**
 * Fetches all games associated with a specific club from the database.
 *
 * @param {string} club_id - The ID of the club to fetch games for.
 * @returns {Promise} - A promise that resolves to an array of game objects, with the _id field set to null for each game.
 * @throws {Error} - If an error occurs during the database operation.
 */
function getGameByIdclub(club_id) {
    return new Promise((resolve, reject) => {
        Club_gamesModel.find({ club_id: club_id })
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

module.exports.getGameByIdclub = getGameByIdclub;

