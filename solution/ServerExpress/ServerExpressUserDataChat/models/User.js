const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    surname: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {  // the password of the user
        type: String,
        required: true
    },
    favoritePlayers: [{  // the favorite players of the user
        type: String
    }],
    favoriteClubs: [{  // the favorite clubs of the user
        type: String
    }],
    favoriteCompetitions: [{
        type: String
    }]
}, { versionKey: false });

const User = mongoose.model('User', userSchema);

module.exports = User;
