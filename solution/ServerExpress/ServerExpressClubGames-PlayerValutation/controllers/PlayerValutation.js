
const PlayerValuation = require('../models/PlayerValutation');


/**
 * Handles the request to get all player valuations.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @returns {Promise} - A promise indicating the success or failure of the operation.
 */
const getAllPlayerValuation = async (req, res) => {
    try {
        const playerValuations = await PlayerValuation.find();
        res.json(playerValuations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.getAllPlayerValuation = getAllPlayerValuation;

/**
 * Handles the request to get player valuations by player ID.
 *
 * @param {Object} req - The request object containing the player ID as a parameter.
 * @param {Object} res - The response object.
 * @returns {Promise} - A promise indicating the success or failure of the operation.
 */
const getPlayerValuationByPlayerId = async (req, res) => {
    const playerId = req.params.playerId;
    console.log(playerId);
    try {
        const playerValuations = await PlayerValuation.find({player_id: playerId});
        res.json(playerValuations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.getPlayerValuationByPlayerId= getPlayerValuationByPlayerId;
