const mongoose = require('mongoose');

const ClubgamesSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,    // MongoDB ObjectID type
        required: true
    },
    game_id: {
        type: Number,    // ID of the game
        required: true
    },
    club_id: {
        type: Number,    // ID of the club
        required: true
    },
    own_goals: {
        type: Number,    // Number of goals scored by the club
        required: true
    },
    own_position: {
        type: Number,    // Position of the club in the league
        required: true
    },
    own_manager_name: {
        type: String,    // Name of the manager of the club
        required: true
    },
    opponent_id: {
        type: Number,    // ID of the opponent club
        required: true
    },
    opponent_goals: {
        type: Number,    // Number of goals scored by the opponent club
        required: true
    },
    opponent_position: {
        type: Number,    // Position of the opponent club in the league
        required: true
    },
    opponent_manager_name: {
        type: String,    // Name of the manager of the opponent club
        required: true
    },
    hosting: {
        type: Boolean,    // Indicates if the club is hosting the game
        required: true
    },
    is_win: {
        type: Boolean,    // Indicates if the club won the game
        required: true
    }
});

const Game = mongoose.model('Club_games', ClubgamesSchema);

module.exports = Game;
