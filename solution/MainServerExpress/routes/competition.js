const express = require('express');
const router = express.Router();
const axios = require('axios');

/**
 * Endpoint to get a specific competition.
 * @param {string} competitionId - The ID of the competition.
 * @returns {Object} - Competition data.
 */
router.post('/:competitionId', async (req, res) => {
    const competitionId = req.params.competitionId;
    try {
        const response = await axios.post(`http://localhost:8081/CompetitionEur/${competitionId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in getCompetition:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get all competitions.
 * @returns {Array} - An array of all competitions.
 */
router.post('/all/', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/CompetitionEur/all');
        res.json(response.data);
    } catch (error) {
        console.error("Error in getCompetitions:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get all competitions in ascending order.
 * @returns {Array} - An array of all competitions in ascending order.
 */
router.post('/allAsc', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/CompetitionEur/allAsc');
        res.json(response.data);
    } catch (error) {
        console.error("Error in getCompetitionsAsc:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to search competitions based on search input.
 * @param {string} searchInput - The search string.
 * @returns {Array} - An array of competitions matching the search.
 */
router.post('/search/:searchInput', async (req, res) => {
    const searchInput = req.params.searchInput;
    try {
        const response = await axios.post(`http://localhost:8081/CompetitionEur/search/${searchInput}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in searchCompetitions:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get the years of the competition.
 * @param {string} competitionId - The ID of the competition.
 * @returns {Array} - An array of years of the competition.
 */
router.post('/getCompetitionYears/competitionId/:competitionId', async (req, res) => {
    try {
        const Competitionid = req.params.competitionId;
        const response = await axios.post(`http://localhost:3001/getCompetitionYears/competitionId/${Competitionid}`);

        res.json(response.data);
    } catch (error) {
        console.error("Error in getCompetitionYears:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

/**
 * Endpoint to get club wins in a specific competition.
 * @param {string} competition_id - The ID of the competition.
 * @param {string} season - The season of the competition.
 * @returns {Array} - An array of club wins.
 */
router.post("/getClubWins/competition/", async (req, res) => {
    try {
        const competition_id = req.body.competition_id;
        const season = req.body.season;
        axios.post('http://localhost:3001/getClubWins/competition/', {competition_id, season})
            .then(response => {
                res.json(response.data);
            })
            .catch(error => {
                console.error("Error in getClubWins:", error);
                res.status(500).json({error: "Internal Server Error"});
            });
    } catch (error) {
        console.error("Error in getClubWins:", error);
        res.status(500).json({error: "Internal Server Error"});
    }
});

module.exports = router;
