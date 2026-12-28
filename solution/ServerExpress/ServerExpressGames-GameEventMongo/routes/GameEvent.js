
var express = require('express');
var router = express.Router();
const controllerGameEvent = require("../controllers/GameEvent")

/**
 * Post request to retrieve a game event by its ID.
 * @param {string} game_event_id - The ID of the game event.
 */
router.post('/getGameEvent/game_event_id/:game_event_id', async (req, res, next) => {
  try {
    const gameEvent = await controllerGameEvent.getGameEventById(req.params.game_event_id);
    res.json(gameEvent);
  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});

/**
 * Post request to retrieve game events based on specific criteria.
 * @param {string} club_id - The ID of the club.
 * @param {string} game_id - The ID of the game.
 * @param {string} player_id - The ID of the player.
 */
router.post('/getGameEvent/', async (req, res, next) => {
  try {
    const clubId = req.body.club_id || null;
    const gameId = req.body.game_id || null;
    const playerId = req.body.player_id || null;
    console.log(clubId, gameId, playerId);
    if (playerId && clubId && gameId) {
      console.log("playerId and clubId and gameId");
      const gameEvent = await controllerGameEvent.getGameEventByIdGameidPlayeridClubid(gameId, playerId, clubId);
      res.json(gameEvent);
    } else if (clubId && gameId) {
      console.log("clubId and gameId");
      const gameEvent = await controllerGameEvent.getGameEventByIdGameidClubid(gameId, clubId);
      res.json(gameEvent);
    }else {
      res.status(500).json({error: 'Ricerca non disponibile'});

    }
  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});

/**
 * Post request to retrieve game events by game ID.
 * @param {string} game_id - The ID of the game.
 */
router.post('/getGameEvent/game_id/:game_id', async (req, res, next) => {
  try {
    const gameEvent = await controllerGameEvent.getGameEventByIdgame(req.params.game_id);
    res.json(gameEvent);
  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});

/**
 * Post request to retrieve game events by club ID.
 * @param {string} club_id - The ID of the club.
 */
router.post('/getGameEvent/club_id/:club_id', async (req, res, next) => {
  try {
    const gameEvent = await controllerGameEvent.getGameEventByIdclub(req.params.club_id);
    res.json(gameEvent);
  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});

/**
 * Post request to retrieve game events by player ID.
 * @param {string} player_id - The ID of the player.
 */
router.post('/getGameEvent/player_id/:player_id', async (req, res, next) => {
  try {
    const gameEvent = await controllerGameEvent.getGameEventByIdplayer(req.params.player_id);
    res.json(gameEvent);
  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});

module.exports = router;
