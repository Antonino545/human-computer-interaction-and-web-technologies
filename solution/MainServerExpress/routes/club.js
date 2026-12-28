const express = require('express');
const router = express.Router();
const axios = require('axios');

/**
 * Fetches a club by its ID.
 */
router.post('/:clubId', async (req, res) => {
    const clubId = req.params.clubId;
    try {
        const response = await axios.post(`http://localhost:8081/club/${clubId}`);
        res.json(response.data); // Invia la risposta al client
    } catch (error) {
        console.error("Error in getClub:", error);
        res.status(500).json({ error: "Internal Server Error" }); // Invia un errore al client
    }
});
/**
 * Fetches all the clubs.
 */
router.post('/all', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/club/all');
        res.json(response.data); // Invia la risposta al client
    } catch (error) {
        console.error("Error in getClubs:", error);
        res.status(500).json({ error: "Internal Server Error" }); // Invia un errore al client
    }
});
/**
 * Fetches all the international clubs.
 */
router.post('/international', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:8081/club/international');
        res.json(response.data); // Invia la risposta al client
    } catch (error) {
        console.error("Error in getInternationalClubs:", error);
        res.status(500).json({ error: "Internal Server Error" }); // Invia un errore al client
    }
});
router.post("/searchinternational/:searchInput", async (req, res) => {
    const searchInput = req.params.searchInput;
    try {
        const response = await axios.post(`http://localhost:8081/club/searchinternational/${searchInput}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in searchInternationalClubs:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
/**
 * Fetches the clubs that played in a specific season of a competition.
 */
router.post("/search/:searchInput", async (req, res) => {
    const searchInput = req.params.searchInput;
    try {
        const response = await axios.post(`http://localhost:8081/club/search/${searchInput}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in searchClubs:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
/**
 * Fetches the statistics of a club by its ID
 */
router.post("/getStatisticsFromClubId/:clubId", async (req, res) => {
    const clubId = req.params.clubId;
    try {
        const response = await axios.post(`http://localhost:3005/ClubGame/getStatisticsFromClubId/${clubId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Error in getStatisticsFromClubId:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
