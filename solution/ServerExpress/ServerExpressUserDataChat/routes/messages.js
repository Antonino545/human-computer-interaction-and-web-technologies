var express = require('express');
var router = express.Router();
const controllerMessage = require("../controllers/Message")
const bcrypt = require('bcryptjs');
const controllerUser = require("../controllers/User")

// Endpoint to archive a message
router.post('/archive', async (req, res, next) => {
  try {
    await controllerMessage.ArchiveMessage(req.body);

    res.json({message: 'User archived'});

  } catch (error) {
    // In caso di errore, invia una risposta di errore 500 al client
    res.status(500).json({error: error.message || 'unknown error'});
  }
});


// Endpoint to get messages by room
router.post('/getMessagesByRoom/', async (req, res, next) => {
  try {
    // Invia i dati della richiesta al controller
   const result = await controllerMessage.getMessagesByRoom(req.body.room);

    res.json(result);

  } catch (error) {
    // In caso di errore, invia una risposta di errore 500 al client
    res.status(500).json({error: error.message || 'unknown error'});
  }
});

// Endpoint to list all available rooms
router.post('/listRoom', async (req, res) => {

  try {
    const result = await controllerMessage.getRooms();
    res.json(result);
  } catch (error) {
    console.error('Error in getRooms:', error);
    res.status(500).json({success: false, message: 'Internal server error'});
  }
});
module.exports = router;
