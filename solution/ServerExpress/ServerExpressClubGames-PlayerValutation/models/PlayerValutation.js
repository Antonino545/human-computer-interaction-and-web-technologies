const mongoose = require('mongoose');

const playerValuationSchema = new mongoose.Schema({
    player_id: { // ID of the player
        type: Number,
        required: true
    },
    last_season: { // The last season the player played
        type: Number,
        required: true
    },
    date: { // The date of the valuation
        type: Date,
        required: true
    },
    dateweek: { // The date of the week of the valuation
        type: Date,
        required: true
    },
    market_value_in_eur: { // The market value of the player in euros
        type: Number,
        required: true
    },
    n: { // Some numerical value associated with the player
        type: Number,
        required: true
    },
    current_club_id: { // ID of the current club of the player
        type: Number,
        required: true
    },
    player_club_domestic_competition_id: { // ID of the domestic competition of the player's club
        type: String,
        required: true
    }
}, { collection: 'playervalutation' }); // Specify the collection 'playervalutation'

const PlayerValuation = mongoose.model('playervalutation', playerValuationSchema);

module.exports = PlayerValuation;
