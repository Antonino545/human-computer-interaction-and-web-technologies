const mongoose = require('mongoose');

const appearancesSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    game_id: {//id of the game associated with this lineup
        type: Number,
        required: true,
    },
    player_id: {// id of the player
        type: Number,
        required: true,
    },
    player_club_id: {// id of the club associated with this lineup
        type: Number,
        required: true,
    },
    player_current_club_id: {// id of the club associated with this lineup
        type: Number,
        required: true,
    },
    date: {//date of the game
        type: Date,
        required: true,
    },
    player_name: {//player's name
        type: String,
        required: true,
    },
    competition_id: {
        type: String,
        required: true,
    },
    yellow_cards: {//number of yellow cards
        type: Number,
        required: true,
    },
    red_cards: {//number of red cards
        type: Number,
        required: true,
    },
    goals: {//number of goals
        type: Number,
        required: true,
    },
    assists: {//number of assists
        type: Number,
        required: true,
    },
    minutes_played: {//number of minutes played
        type: Number,
        required: true,
    },
});

const Appearances = mongoose.model('appearances', appearancesSchema);

module.exports = Appearances;
