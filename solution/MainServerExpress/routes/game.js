const express = require('express');
const router = express.Router();
const axios = require('axios');

/**
 * Endpoint to get details of a specific game.
 * @param {string} gameId - The ID of the game.
 * @returns {Object} - Data of the game.
 */
router.post("/game_id/:gameId", async (req, res) => {
    const gameId = req.params.gameId;
    try {
        const response = await axios.post(`http://localhost:3001/getGame/game_id/${gameId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerSearchbyClubId:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get lineups of a game.
 * @param {string} gameid - The ID of the game.
 * @returns {Object} - Lineups of the game.
 */
router.post("/getGameLineups/:gameid", async (req, res) => {
    const gameid = req.params.gameid;
    try {
        const response = await axios.post(`http://localhost:3002/getGameLineups/game_id/${gameid}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerSearchbyClubId:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get events of a game.
 * @param {string} gameid - The ID of the game.
 * @returns {Object} - Events of the game.
 */
router.post("/getGameEvent/:gameid", async (req, res) => {
    const gameid = req.params.gameid;
    try {
        const response = await axios.post(`http://localhost:3001/GetGameEvent/game_id/${gameid}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerSearchbyClubId:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get game data for a specific club and season.
 * @param {string} club_id - The ID of the club.
 * @param {string} season - The season.
 * @returns {Object} - Game data for the specified club and season.
 */
router.post("/GetGame", async (req, res) => {
    const club_id = req.body.club_id;
    const season = req.body.season;
    try {
        const response = await axios.post(`http://localhost:3001/getGetGame/`, { club_id, season });
        res.json(response.data);
    } catch (error) {
        console.error("Error in getGetGame:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get the season of a specific competition.
 * @param {string} competition_id - The ID of the competition.
 * @param {string} season - The season.
 * @returns {Object} - Data of the competition season.
 */
router.post('/getCompetitionSeason', async (req, res) => {
    const competition_id = req.body.competition_id;
    const season = req.body.season;
    try {
        const response = await axios.post('http://localhost:3001/getCompetitionSeason', { competition_id, season });
        res.json(response.data);
    } catch (error) {
        console.error("Error in getCompetitionSeason:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }

});


/**
 * Endpoint to get appearances in a specific game.
 * @param {string} game_id - The ID of the game.
 * @returns {Object} - Appearances in the specified game.
 */
router.post('/GetAppearancesBygame', async (req, res) => {
    const game_id = req.body.game_id;
    try {
        const response = await axios.post('http://localhost:3002/GetAppearancesBygame', { game_id });
        res.json(response.data);
    } catch (error) {
        console.error("Error in GetAppearancesBygame:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }});

/**
 * Endpoint to get game data.
 * @param {Object} playersResponse - Player data.
 * @param {Object} gameEventResponse - Game event data.
 * @param {Object} appearancesResponse - Appearances data.
 * @returns {Object} - Game data.
 */
router.post("/getGameData", async (req, res) => {
    try {
        const playersResponse = req.body.playersResponse;
        const gameEventResponse = req.body.gameEventResponse;
        const appearancesResponse = req.body.appearancesResponse;
        const response = await axios.post('http://localhost:3005/getGameData', { playersResponse, gameEventResponse, appearancesResponse });
        res.json(response.data);
    }catch (error) {
        console.error("Error in getGameData:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
module.exports = router;
