var express = require('express');
const controllerUser = require("../controllers/User");
var router = express.Router();

// Endpoint to register a new user
router.post('/register', async (req, res, next) => {
  try {
    const { username, password,name,surname } = req.body;
    // Verifica che username e password siano presenti nel corpo della richiesta
    if (!username || !password||!name||!surname) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    await controllerUser.registerUser(username, password,name,surname,res);

  } catch (error) {
    console.log('Error registering user:', error)
    res.status(500).json({ error: error.message || 'unknown error' });
  }
});

// Endpoint to get user data
router.post('/getUserData', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Verifica che username e password siano presenti nel corpo della richiesta
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Chiamata alla funzione registerUser per registrare il nuovo utente
    await controllerUser.getUserData(username, password,res);

  } catch (error) {
    // In caso di errore, invia una risposta di errore 500 al client
    res.status(500).json({ error: error.message || 'unknown error' });
  }
});


// Endpoint to add a favorite player for the user
router.post('/addFavoritePlayer' ,async (req, res, next) => {

      try {
        const {token, entityId} = req.body;
        if (!token || !entityId) {
          return res.status(400).json({success: false, message: 'Token and player are required'});
        }
        const result = await controllerUser.addFavoritePlayer(token, entityId);
        res.status(200).json(result);

      }catch (error) {
        console.error('Error adding favorite player:', error);
        res.status(500).json({success: false, message: 'Internal server error'});
      }
    }
);

// Endpoint to remove a favorite player for the user
router.post('/removeFavoritePlayer', async  (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.removeFavoritePlayer(token, entityId);
    res.status(200).json(result);
  }catch (error) {
    console.error('Error remove favorite player:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Endpoint to add a favorite club for the user
router.post('/addFavoriteClub', async  (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.addFavoriteClub(token, entityId);
    res.status(200).json(result);
  }catch (error) {
    console.error('Error adding favorite club:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Endpoint to remove a favorite club for the user
router.post('/removeFavoriteClub', async  (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.removeFavoriteClub(token, entityId);
    res.status(200).json(result);
  }catch (error) {
    console.error('Error remove favorite club:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Endpoint to add a favorite competition for the user
router.post('/addFavoriteCompetition', async  (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.addFavoriteCompetition(token, entityId);
    res.status(200).json(result);
  }catch (error) {
    console.error('Error adding favorite competition:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Endpoint to remove a favorite competition for the user
router.post('/removeFavoriteCompetition', async  (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.addFavoriteCompetition(token, entityId);
    res.status(200).json(result);
  }catch (error) {
    console.error('Error remove favorite competition:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Endpoint to check if a user is subscribed to a competition
router.post('/isUserFavoriteCompetition', async (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.isUserSubscribedToCompetition(token, entityId);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error checking subscription status:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Endpoint to check if a user has added a player to favorites
router.post('/isUserFavoritePlayer', async (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.isUserFavoritePlayer(token, entityId);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error checking favorite player status:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Endpoint to check if a user has added a club to favorites
router.post('/isUserFavoriteClub', async (req, res) => {
  const { token, entityId } = req.body;

  try {
    const result = await controllerUser.isUserFavoriteClub(token, entityId);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error checking favorite club status:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// Endpoint to get user profile
router.post('/getProfile', async (req, res) => {
  const {token} = req.body;

  try {
    const result = await controllerUser.getProfile(token);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error in getProfile:', error);
    res.status(500).json({success: false, message: 'Internal server error'});
  }
});

// Endpoint to get the clubs of the moment
router.post('/clubofthemoment', async (req, res) => {

  try {
    const result = await controllerUser.getClubsOfTheMoment();
    res.json(result);
  } catch (error) {
    console.error('Error in geClubsOfTheMoment:', error);
    res.status(500).json({success: false, message: 'Internal server error'});
  }
});




module.exports = router;
