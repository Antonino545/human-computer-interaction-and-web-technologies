var express = require('express');
var router = express.Router();
const Apparancescontroller = require("../controllers/Appearances")
/**
 * Post request to get all appearances by game_id
 */
router.post('/GetAppearancesBygame', async (req, res, next) => {
  try {
    const gameId = req.body.game_id || null;
    if (gameId) {
      const Appearances = await Apparancescontroller.getAppearancesByGameId(gameId);
      res.json(Appearances);
    } else {
      res.status(500).json({error: 'Game_id is required'});
    }
  } catch (error) {
    res.status(500).json({error: error.message || 'Unknown error'});
  }
});
/**
 * Post request to get all appearances by game_id and player_id
 */
router.post('/GetAppearancesBygameidAndPlayerid', async (req, res, next) => {
  try {
        const gameId = req.body.game_id || null;
        const playerId = req.body.player_id || null;
        if (playerId && gameId) {
        const Appearances = await Apparancescontroller.getAppearancesByGameIdAndPlayerId(gameId, playerId);
        res.json(Appearances);
        } else {
        res.status(500).json({error: 'Game_id and player_id are required'});
        }
    } catch (error) {
        res.status(500).json({error: error.message || 'Unknown error'});
    }
});
module.exports = router;