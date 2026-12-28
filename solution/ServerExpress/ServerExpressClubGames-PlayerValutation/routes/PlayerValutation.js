var express = require('express');
var router = express.Router();
const controllerPlayerValutation = require("../controllers/PlayerValutation")

/**
 * Post request to retrieve all player valuations.
 */
router.post('/getPlayerValuation',controllerPlayerValutation.getAllPlayerValuation);

/**
 * Post request to retrieve player valuations by playerId.
 * @param {string} playerId - The ID of the player.
 */
router.post('/playerValuation/search/:playerId', controllerPlayerValutation.getPlayerValuationByPlayerId);

module.exports = router;
