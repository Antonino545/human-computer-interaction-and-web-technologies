const express = require('express');
const router = express.Router();
const gameLineupController = require("../controllers/GamesLineups");

/**
 * Middleware function to handle requests.
 *
 * @param {Function} controllerMethod - The gameLineupController method to handle the request.
 * @param {string} param - The route parameter.
 * @returns {Function} Express middleware function.
 */
const handleRequest = (controllerMethod, param) => {
    return async (req, res, next) => {
        try {
            // Execute the gameLineupController method passing the route parameter
            const result = await controllerMethod(req.params[param]);

            // Send the response as JSON
            res.json(result);
        } catch (error) {
            // If an error occurs, send an error response with status 500
            res.status(500).json({ error: error.message || 'Unknown error' });
        }
    };
};

/**
 * Post request to get game lineups information by lineup ID.
 * @param {string} game_lineups_id - The ID of the game lineups.
 */
router.post('/getGameLineups/game_lineups_id/:game_lineups_id', handleRequest(gameLineupController.getGamesLineupsById, 'game_lineups_id'));

/**
 * Post request to get game lineups information by game ID.
 * @param {string} game_id - The ID of the game.
 */
router.post('/getGameLineups/game_id/:game_id', handleRequest(gameLineupController.getGame_idById, 'game_id'));

/**
 * Post request to get game lineups information by club ID.
 * @param {string} club_id - The ID of the club.
 */
router.post('/getGameLineups/club_id/:club_id', handleRequest(gameLineupController.getClub_idById, 'club_id'));

// Export the router to be used elsewhere in the application
module.exports = router;
