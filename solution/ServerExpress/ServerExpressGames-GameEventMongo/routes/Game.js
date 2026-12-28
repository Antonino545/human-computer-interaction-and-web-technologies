var express = require('express');
var router = express.Router();
const controller = require("../controllers/Games")

/**
 * Post request to retrieve game information by game ID.
 * @param {string} game_id - The ID of the game.
 */
router.post('/getGame/game_id/:game_id', async (req, res, next) => {
  try{
    const game = await controller.getGamesById(req.params.game_id);
    res.json(game);
  } catch (error){
    res.status(500).json({error: error.message || 'undefined error'});
  }
});

/**
 * Post request to retrieve games based on club ID and season.
 * @param {string} club_id - The ID of the club.
 * @param {string} season - The season of the game.
 */
router.post('/getGetGame/', async (req, res, next) => {
  try{
    const club_id = req.body.club_id || null;
    const season = req.body.season || null;
    if(club_id && season){
      const Games = await controller.getGetGameClubidSeason(club_id, season);
      res.json(Games);
    }else{
      res.status(404).json({error: error.message || 'Not found'});
    }
  }catch (error){
    res.status(500).json({error: error.message || 'undefined error'})
  }
});

/**
 * Post request to retrieve games by club ID.
 * @param {string} club_id - The ID of the club.
 */
router.post('/getGameByClub/club_id/:club_id', async (req, res, next) => {
  try{
    const gameByClub = await controller.getClubId(req.params.club_id);
    res.json(gameByClub);
  } catch (error){
    res.status(500).json({error: error.message || 'undefined error'});
  }
});

/**
 * Post request to retrieve game years by competition ID.
 * @param {string} competitionId - The ID of the competition.
 */
router.post('/getCompetitionYears/competitionId/:competitionId', async (req, res, next) => {
  try{
    const gameByYear = await controller.getCompetitionYears(req.params.competitionId);
    res.json(gameByYear);
  } catch (error){
    res.status(500).json({error: error.message || 'undefined error'});
  }
});

/**
 * Post request to retrieve competition season by competition ID and season.
 * @param {string} competition_id - The ID of the competition.
 * @param {string} season - The season of the competition.
 */
router.post('/getCompetitionSeason/', async (req, res, next) => {
  try {

    const competitionId = req.body.competition_id ;
    const season = req.body.season;

      const CompSeasonSquad = await controller.getSquadreCompetizioneStagione(competitionId, season);
    res.json(Array.from(CompSeasonSquad));

  } catch (error) {
    res.status(500).json({error: error.message || 'Errore sconosciuto'});
  }
});


/**
 * Post request to retrieve club wins by competition ID and season.
 * @param {string} competition_id - The ID of the competition.
 * @param {string} season - The season of the competition.
 */
router.post('/getClubWins/competition/', async (req, res, next) => {
  try {
    const competitionId = req.body.competition_id ;
    const season = req.body.season;

    console.log(competitionId, season);
    await controller.getClubStatsByCompetitionAndSeason(competitionId, season,res);

  } catch (error) {
    res.status(500).json({ error: error.message || 'undefined error' });
  }
});



module.exports = router;

