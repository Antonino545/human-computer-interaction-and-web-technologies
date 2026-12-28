const express = require('express');
const axios = require("axios");
const router = express.Router();

/**
 * Adds a favorite club.
 * @route POST /addFavoriteClub
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/addFavoriteClub", function(req, res) {
    axios.post('http://localhost:4000/addFavoriteClub', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in addFavoriteClub:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Adds a favorite player.
 * @route POST /addFavoritePlayer
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/addFavoritePlayer", function(req, res) {
    axios.post('http://localhost:4000/addFavoritePlayer', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in addFavoritePlayer:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Adds a favorite competition.
 * @route POST /addFavoriteCompetition
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/addFavoriteCompetition", function(req, res) {
    axios.post('http://localhost:4000/addFavoriteCompetition', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in addFavoriteCompetition:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Removes a favorite club.
 * @route POST /removeFavoriteClub
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/removeFavoriteClub", function(req, res) {
    axios.post('http://localhost:4000/removeFavoriteClub', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in removeFavoriteClub:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Removes a favorite player.
 * @route POST /removeFavoritePlayer
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/removeFavoritePlayer", function(req, res) {
    axios.post('http://localhost:4000/removeFavoritePlayer', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in removeFavoritePlayer:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Removes a favorite competition.
 * @route POST /removeFavoriteCompetition
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/removeFavoriteCompetition", function(req, res) {
    axios.post('http://localhost:4000/removeFavoriteCompetition', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in removeFavoriteCompetition:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Checks if a competition is a user's favorite.
 * @route POST /isUserFavoriteCompetition
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/isUserFavoriteCompetition", function(req, res) {
    axios.post('http://localhost:4000/isUserFavoriteCompetition', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in isUserFavoriteCompetition:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Checks if a club is a user's favorite.
 * @route POST /isUserFavoriteClub
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/isUserFavoriteClub", function(req, res) {
    axios.post('http://localhost:4000/isUserFavoriteClub', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in isUserFavoriteClub:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Checks if a player is a user's favorite.
 * @route POST /isUserFavoritePlayer
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/isUserFavoritePlayer", function(req, res) {
    axios.post('http://localhost:4000/isUserFavoritePlayer', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in isUserFavoritePlayer:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Gets the club of the moment.
 * @route POST /Clubofthemoment
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/Clubofthemoment", function(req, res) {
    axios.post('http://localhost:4000/Clubofthemoment', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in Clubofthemoment:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Logs in the user.
 * @route POST /Login
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/Login", function(req, res) {
    axios.post('http://localhost:4000/getUserData', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in Login:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Registers a new user.
 * @route POST /Register
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/Register", function(req, res) {
    axios.post('http://localhost:4000/Register', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in Register:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Gets the user's profile.
 * @route POST /getProfile
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/getProfile", function(req, res) {
    axios.post('http://localhost:4000/getProfile', req.body)
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in getProfile:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Lists all rooms.
 * @route POST /listRoom
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/listRoom", function(req, res) {
    axios.post('http://localhost:4000/listRoom')
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in listRoom:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

/**
 * Gets messages by room.
 * @route POST /getMessagesByRoom
 * @param {Object} req - The HTTP request object.
 * @param {Object} res - The HTTP response object.
 * @param {Function} next - The next middleware function.
 */
router.post("/getMessagesByRoom", function(req, res) {
    const roomNo = req.body.room;
    axios.post('http://localhost:4000/getMessagesByRoom', { room: roomNo })
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            console.error("Error in getMessagesByRoom:", error);
            res.status(500).json({ error: "Internal Server Error" });
        });
});

module.exports = router;
