const express = require('express');
const router = express.Router();
const path = require('path');
/**
 * Send the page to the client.
 * @param route The route to listen to.
 * @param file The file to send.
 */
const sendFile = (route, file) => {
    router.get(route, (req, res) => {
        res.sendFile(path.join(__dirname, '..', 'public', file));
    });
};

sendFile('/', '/');
sendFile('/Competitions', 'Competitions.html');
sendFile('/Clubs', 'Clubs.html');
sendFile('/Players', 'Players.html');
sendFile('/Game', 'Game.html');
sendFile('/Player', 'Player.html');
sendFile('/Competition', 'Competition.html');
sendFile('/Club', 'Club.html');
sendFile('/Chat', 'Chat.html');
sendFile('/Login', 'Login.html');
sendFile('/SignIn', 'SignIn.html');
sendFile('/Profile', 'Profile.html');
sendFile('/Error', '/Error.html');
sendFile('/javascripts/Lib/FollowManager', 'javascripts/Lib/FollowManager.js');
sendFile('/javascripts/Lib/api', 'javascripts/Lib/Api.js');
sendFile('/javascripts/Lib/auth', 'javascripts/Lib/Auth.js');
sendFile('/javascripts/Lib/ListManager', 'javascripts/Lib/ListManager.js');
sendFile('/javascripts/Lib/Modals', 'javascripts/Lib/Modals.js');

module.exports = router;