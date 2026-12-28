 var express = require('express');
var router = express.Router();
const controllerClubGame = require("../controllers/Club_games");

 /**
  * Middleware function to handle requests.
  *
  * @param {Function} controllerMethod - The controllerClubGame method to handle the request.
  * @param {string} param - The route parameter.
  * @returns {Function} Express middleware function.
  */
const handleRequest = (controllerMethod, param) => {
  return async (req, res) => {
    try {
      const result = await controllerMethod(req.params[param]);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message || 'Errore sconosciuto' });
    }
  };
};

 /**
  * Post request to get club game information by game ID.
  * @param {string} game_id - The ID of the game.
  */
 router.post('/ClubGame/game_id/:game_id', handleRequest(controllerClubGame.getGameById, 'game_id'));

 /**
  * Post request to get club game information by club ID.
  * @param {string} club_id - The ID of the club.
  */
 router.post('/ClubGame/club_id/:club_id', handleRequest(controllerClubGame.getGameByIdclub, 'club_id'));

 /**
  * Post request to get game data.
  */
 router.post('/getGameData', async (req, res) => {
   try {
     const {  playersResponse, gameEventResponse, appearancesResponse } = req.body;
     await controllerClubGame.GetDatagames(playersResponse, gameEventResponse, appearancesResponse, res);
   } catch (error) {
     res.status(500).json({ error: 'Errore nel recupero dei dati del gioco' });
   }
 });

 /**
  * Post request to get statistics from club ID.
  * @param {string} club_id - The ID of the club.
  */
 router.post('/ClubGame/getStatisticsFromClubId/:club_id', async (req, res) => {
     try {
         const club_id = req.params.club_id; // Accesso corretto al parametro club_id
         console.log(club_id);
         res.json(await controllerClubGame.GetStatisticsFromClubId(club_id));
     } catch (error) {
         res.status(500).json({ error: 'Errore nel recupero delle statistiche del gioco' });
     }
 });



 module.exports = router;