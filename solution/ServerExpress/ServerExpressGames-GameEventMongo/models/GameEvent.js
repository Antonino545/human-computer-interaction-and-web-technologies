const mongoose = require('mongoose');

// Define the schema for game events
const GameEventSchema = new mongoose.Schema({
    _id: { // The unique identifier for each game event, of type ObjectId
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    game_event_id: { // The unique ID of the game event
        type: Number,
        required: true,
        unique: true, // Ensures the game_event_id is unique
    },
    date: { // The date the event occurred
        type: Date,
        required: true,
    },
    game_id: { // The ID of the game in which the event occurred
        type: Number,
        required: true,
    },
    minute: { // The minute in the game when the event occurred
        type: Number,
        required: true,
    },
    type: { // The type of event (e.g., goal, foul)
        type: String,
        required: true,
    },
    club_id: { // The ID of the club involved in the event
        type: Number,
        required: true,
    },
    player_id: { // The ID of the player involved in the event
        type: Number,
        required: true,
    },
    description: { // A description of the event
        type: String,
    },
    player_in_id: { // The ID of the player coming in (substitution events)
        type: Number,
        default: NaN, // Default value set to NaN for numeric fields
    },
    player_assist_id: { // The ID of the player providing an assist (if applicable)
        type: Number,
        default: NaN,
    },
}, {
    timestamps: true, // Automatically add createdAt and updatedAt timestamps
});

// Create a Mongoose model named 'game_events' using the schema
const GameEvent = mongoose.model('game_events', GameEventSchema);

// Export the model to use it in other parts of the application
module.exports = GameEvent;
