const express = require('express');
const router = express.Router();
const axios = require('axios');

/**
 * Endpoint to search players by club ID.
 * @param {string} clubId - The ID of the club.
 * @returns {Array} - An array of players associated with the specified club.
 */
router.post("/searchByClubId/:clubId", async (req, res) => {
    const clubId = req.params.clubId;
    try {
        const response = await axios.post(`http://localhost:8081/player/searchByClubId/${clubId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerSearchbyClubId:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get all players.
 * @returns {Array} - An array of all players.
 */
router.post("/getPlayers", async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/player/getPlayers');
        res.json(response.data);
    } catch (error) {
        console.error("Error in getPlayers:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to sort players by market value.
 * @returns {Array} - An array of players sorted by market value.
 */
router.post("/orderByMarketValue", async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/player/orderByMarketValue');
        res.json(response.data);
    } catch (error) {
        console.error("Error in orderByMarketValue:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to sort players by name.
 * @returns {Array} - An array of players sorted by name.
 */
router.post("/orderByName", async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/player/orderByName');
        res.json(response.data);
    } catch (error) {
        console.error("Error in orderByName:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to search players by search input and nationality.
 * @param {string} inputRic - The search input.
 * @param {string} national - The nationality of the player.
 * @returns {Array} - An array of players matching the specified search input and nationality.
 */
router.post("/search/:inputRic/:national", async (req, res) => {
    const inputRic = req.params.inputRic;
    const national = req.params.national;
    try {
        const response = await axios.post(`http://localhost:8081/player/search/${inputRic}/${national}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in search:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get all distinct nationalities of players.
 * @returns {Array} - An array of all distinct nationalities of players.
 */
router.post("/getAllDistinctNationalities", async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/player/getAllDistinctNationalities');
        res.json(response.data);
    } catch (error) {
        console.error("Error in getAllDistinctNationalities:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to search player valuation by player ID.
 * @param {string} playerId - The ID of the player.
 * @returns {Object} - The valuation of the player corresponding to the specified ID.
 */
router.post("/playerValuation/search/:playerid", async (req, res) => {
    const playerid = req.params.playerid;
    try {
        const response = await axios.post(`http://localhost:3005/playerValuation/search/${playerid}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerValutationSearchByPlayerid:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to search player by player ID.
 * @param {string} playerId - The ID of the player.
 * @returns {Object} - The player corresponding to the specified ID.
 */
router.post("/searchbyid/:playerId", async (req, res) => {
    const playerId = req.params.playerId;
    try {
        const response = await axios.post(`http://localhost:8081/player/searchbyid/${playerId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in playerSearchByPlayerid:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
