const GamesLineupsModel = require('../models/GamesLineups');

/**
 * Handles the database request and nullifies the `_id` field of each result.
 * @param {Object} param - The search parameter.
 * @returns {Promise<Array>} The results with nullified `_id` fields.
 * @throws {Error} If an error occurs during the database request.
 */
const handleRequest = async (param) => {
  try {
    const results = await GamesLineupsModel.find(param);
    results.forEach((character) => {
      character._id = null;
    });
    return results;
  } catch (error) {
    throw error;
  }
};

/**
 * Gets game lineups by their ID.
 * @param {string} game_lineups_id - The ID of the game lineups.
 * @returns {Promise<Array>} The game lineups with nullified `_id` fields.
 */
const getGamesLineupsById = (game_lineups_id) => handleRequest({ game_lineups_id });

/**
 * Gets games by their ID.
 * @param {string} game_id - The ID of the game.
 * @returns {Promise<Array>} The games with nullified `_id` fields.
 */
const getGame_idById = (game_id) => handleRequest({ game_id });

/**
 * Gets clubs by their ID.
 * @param {string} club_id - The ID of the club.
 * @returns {Promise<Array>} The clubs with nullified `_id` fields.
 */
const getClub_idById = (club_id) => handleRequest({ club_id });

module.exports = {
  getGamesLineupsById,
  getGame_idById,
  getClub_idById
};
