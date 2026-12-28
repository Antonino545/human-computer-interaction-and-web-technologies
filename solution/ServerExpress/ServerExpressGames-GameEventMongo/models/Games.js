const mongoose = require('mongoose');

const games = new mongoose.Schema({
    _id: {  //ID automatically assigned
        type: mongoose.Schema.Types.ObjectId,
        default: mongoose.Types.ObjectId
    },
    game_id: {  //id of the game
        type: Number,
        required: true
    },
    competition_id: {   //id of the competition to which the football match belong
        type: String,
        required: true
    },
    season: {  // season of the match
        type: Number,
        required: true
    },
    round: {  //The round of the competition of the football match
        type: String,
        required: true
    },
    date: { //The date of the football match
        type: Date,
        required: true
    },
    home_club_id: { //The ID of the home club
        type: Number,
        required: true
    },
    away_club_id: {  //The Id of the away club
        type: Number,
        required: true
    },
    home_club_goals: {  //The number of goals scored by the home club during the match
        type: Number,
        required: true
    },
    away_club_goals: {  //The number of goals scored by the away club during the match
        type: Number,
        required: true
    },
    home_club_position: {  //The position of the home club in the league table at the time of the match
        type: Number,
        required: true
    },
    away_club_position: {  // The position of the away club in the league table at the time of the match
        type: Number,
        required: true
    },
    home_club_manager_name: String,  //Name of the manager of the home club
    away_club_manager_name: String,  //Name of the manager of the away club
    stadium: String,  //Name of the stadium where the match took place
    attendance: {  //Number of spectators present at the match
        type: Number,
        required: true
    },
    referee: String,  //Name of the referee who officiated the match
    url: {  //URL for further details about the match
        type: String,
        required: true
    },
    home_club_name: String, //The name of the home club
    away_club_name: String, //The name of the away club
    aggregate: {  //Information about the aggregate, if the match is part of a series of matches
        type: String,
        required: true
    },
    competition_type: String  //Type of competition
});

const Game = mongoose.model('Game', games);

module.exports = Game;
