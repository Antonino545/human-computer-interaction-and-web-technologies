const mongoose = require('mongoose');

const GamesLineupsSchema = new mongoose.Schema({
    _id: {  //id automatically generated
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    game_lineups_id: {  //id for the game lineup
        type: Number,
        required: true
    },
    game_id: {  //id of the game associated with this lineup
        type: Number,
        required: true
    },
    club_id: {  // id of the club associated with this lineup
        type: Number,
        required: true},
    type: {  // type of lineup
        type: String,
        required: true},
    number: {  //player's jersey number
        type: Number,
        required: true},
    player_id: {  // id of the player
        type: Number,
        required: true},
    player_name: {  //player's name
        type: String,
        required: true},
    club_captain: {  //indicating whether the player is the club captain or not
        type: Boolean,
        required: true},
    position: {  //position where the player plays in the lineup
        type: String,
        required: true}
});

const game_lineups = mongoose.model('game_lineups', GamesLineupsSchema);

module.exports = game_lineups;