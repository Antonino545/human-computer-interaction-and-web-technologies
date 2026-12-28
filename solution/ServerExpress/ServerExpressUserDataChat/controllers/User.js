

const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

/**
 * Registers a new user by saving their username, password, name, surname,
 * and initializing empty arrays for favorite players and favorite clubs in the database.
 * @param {string} username - The username of the user to register.
 * @param {string} password - The password of the user to register.
 * @param {string} name - The name of the user to register.
 * @param {string} surname - The surname of the user to register.
 * @param {Object} res - The response object to send the HTTP response.
 * @returns {Object} The HTTP response indicating success or failure of the registration process.
 */
async function registerUser(username, password, name, surname, res) {
    try {
        const user = await User.findOne({username: username});
        if (user) {
            return res.status(410).json({error: 'User already exists'});

        }
        // Create a new user instance using the provided information
        const newUser = new User({
            name: name,
            surname: surname,
            username: username,
            password: password,
            favoritePlayers: [],
            favoriteClubs: []
        });

        // Save the new user to the database
        await newUser.save();
        return res.status(200).json({message: 'User registered successfully'});

    } catch (error) {
        return res.status(500).json({error: 'Registration failed'});
    }
}

module.exports.registerUser = registerUser;

/**
 * Authenticates a user by checking their username and password against the database.
 * If authenticated, it generates a JWT token for the user's session.
 * @param {string} username - The username of the user trying to authenticate.
 * @param {string} password - The password of the user trying to authenticate.
 * @param {Object} res - The response object to send the HTTP response.
 * @returns {Object} The HTTP response containing a JWT token if authentication is successful, or an error message otherwise.
 */
async function getUserData(username, password, res) {
    try {
        // Find the user in the database using the provided username and password
        const user = await User.findOne({ username: username});
        if (!user) {
            return res.status(401).json({error: 'User not found'});
        } else {
            const passwordMatch = await bcrypt.compare(password, user.password);
            if (passwordMatch) {
                const token = jwt.sign({userId: user.username}, 'b7GJSG8ySexq4#', {
                    expiresIn: '24h',  //serve a mantenere la sessione attiva (in questo caso 24 ore) per non dover rifare il login
                });
                res.status(200).json({token});
            } else {
                return res.status(401).json({error: 'Authentication failed'});
            }
        }

    } catch (error) {
        res.status(500).json({error: 'Login failed'});
    }
}


module.exports.getUserData = getUserData;
/**
 * Verifies the authenticity of a JWT token.
 * @param {string} token - The JWT token to verify.
 * @returns {string|null} The user ID decoded from the token, or null if verification fails.
 */
async function verifyUser(token) {
    try {
        const decoded = jwt.verify(token, 'b7GJSG8ySexq4#');
        return decoded.userId;
    } catch (error) {
        return null;
    }
}

/**
 * This function is responsible for adding a player to the user's favorite players
 * @param token token of the user
 * @param player player to add to the user's favorite players
 * @returns {Promise<{success: boolean, message: string}>} response message
 */
async function addFavoritePlayer(token, player) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoritePlayers.push(player);
        await user.save();

        return {success: true, message: 'Player added to favorites'};
    } catch (error) {
        console.error('Error adding favorite player:', error);
        return {success: false, message: 'An error occurred while adding the player to favorites'};
    }
}

/**
 * This function is responsible for adding a club to the user's favorite clubs
 * @param token token of the user
 * @param club club to add to the user's favorite clubs
 * @returns {Promise<{success: boolean, message: string}>} response message
 */
async function addFavoriteClub(token, club) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoriteClubs.push(club);
        await user.save();

        return {success: true, message: 'Club added to favorites'};
    } catch (error) {
        console.error('Error adding favorite club:', error);
        return {success: false, message: 'An error occurred while adding the club to favorites'};
    }
}

/**
 * This function is responsible for adding a competition to the user's favorite competitions
 * @param token token of the user
 * @param competition  competition to add to the user's favorite competitions
 * @returns {Promise<{success: boolean, message: string}>} response message
 */
async function addFavoriteCompetition(token, competition) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoriteCompetitions.push(competition);
        await user.save();

        return {success: true, message: 'Competition added to favorites'};
    } catch (error) {
        console.error('Error adding favorite competition:', error);
        return {success: false, message: 'An error occurred while adding the competition to favorites'};
    }
}

/**
 * This function is responsible for removing a player from the user's favorite players
 * @param token token of the user
 * @param player player to remove from the user's favorite players
 * @returns {Promise<{success: boolean, message: string}>} response message
 */
async function removeFavoritePlayer(token, player) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoritePlayers = user.favoritePlayers.filter((favoritePlayer) => favoritePlayer !== player);
        await user.save();

        return {success: true, message: 'Player removed from favorites'};
    } catch (error) {
        console.error('Error removing favorite player:', error);
        return {success: false, message: 'An error occurred while removing the player from favorites'};
    }
}

/**
 *  This function is responsible for removing a club from the user's favorite clubs
 * @param token token of the user
 * @param club club to remove from the user's favorite clubs
 * @returns {Promise<{success: boolean, message: string}>} response message
 */
async function removeFavoriteClub(token, club) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoriteClubs = user.favoriteClubs.filter((favoriteClub) => favoriteClub !== club);
        await user.save();

        return {success: true, message: 'Club removed from favorites'};
    } catch (error) {
        console.error('Error removing favorite club:', error);
        return {success: false, message: 'An error occurred while removing the club from favorites'};
    }
}

/**
 * This function is responsible for removing a competition from the user's favorite competitions
 * @param {string} token - Token of the user
 * @param {string} competition - Competition to remove from the user's favorite competitions
 * @returns {Promise<Object>} Response message
 */
async function removeFavoriteCompetition(token, competition) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        user.favoriteCompetitions = user.favoriteCompetitions.filter((favoriteCompetition) => favoriteCompetition !== competition);
        await user.save();

        return {success: true, message: 'Competition removed from favorites'};
    } catch (error) {
        console.error('Error removing favorite competition:', error);
        return {success: false, message: 'An error occurred while removing the competition from favorites'};
    }
}

/**
 * This function is responsible for checking if the user is subscribed to a player
 * @param token token of the user
 * @param player player to check if the user is subscribed
 * @returns {Promise<{isSubscribed: *, success: boolean, message: string}|{success: boolean, message: string}>}
 */
async function isUserFavoritePlayer(token, player) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        const isSubscribed = user.favoritePlayers.includes(player);
        return {success: true, isSubscribed, message: 'Favorite player status checked'};
    } catch (error) {
        console.error('Error checking favorite player status:', error);
        return {success: false, message: 'An error occurred while checking favorite player status'};
    }
}

/**
 * This function is responsible for checking if the user is subscribed to a competition
 * @param token token of the user
 * @param competition competition to check if the user is subscribed
 * @returns {Promise<{isSubscribed: *, success: boolean, message: string}|{success: boolean, message: string}>}
 */
async function isUserSubscribedToCompetition(token, competition) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        const isSubscribed = user.favoriteCompetitions.includes(competition);
        return {success: true, isSubscribed, message: 'Subscription status checked'};
    } catch (error) {
        console.error('Error checking subscription status:', error);
        return {success: false, message: 'An error occurred while checking subscription status'};
    }
}

/**
 * This function is responsible for checking if the user is subscribed to a club
 * @param token token of the user
 * @param club club to check if the user is subscribed
 * @returns {Promise<{isSubscribed: *, success: boolean, message: string}|{success: boolean, message: string}>}
 */
async function isUserFavoriteClub(token, club) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }

        const isSubscribed = user.favoriteClubs.includes(club);
        return {success: true, isSubscribed, message: 'Favorite club status checked'};
    } catch (error) {
        console.error('Error checking favorite club status:', error);
        return {success: false, message: 'An error occurred while checking favorite club status'};
    }
}

/**
 * This function is responsible for getting the profile of the user
 * @param token
 * @returns {Promise<{success: boolean, message: string}|{success: boolean, name: *, favoritePlayers: *, favoriteClubs: *, favoriteCompetitions: *, message: string, username: *}>}
 */
async function getProfile(token) {
    try {
        const userId = await verifyUser(token);
        if (!userId) {
            return {success: false, message: 'Invalid token'};
        }

        const user = await User.findOne({username: userId});
        if (!user) {
            return {success: false, message: 'User not found'};
        }
        return {
            success: true,
            name: user.name,
            username: user.username,
            surname: user.surname,
            favoritePlayers: user.favoritePlayers,
            favoriteClubs: user.favoriteClubs,
            favoriteCompetitions: user.favoriteCompetitions,
            message: 'Returning Profile'
        };
    } catch (error) {
        console.error('Error checking favorite club status:', error);
        return {success: false, message: 'An error occurred while checking favorite club status'};
    }

}

/**
 * This function is responsible for getting the clubs of the moment
 * @returns {Promise<{clubs: Aggregate<Array<any>>, success: boolean, message: string}|{success: boolean, message: string}>}
 */
async function getClubsOfTheMoment() {
    try {
        // Aggregazione per contare le occorrenze di ogni squadra nella lista 'favoriteClubs'
        const ClubsOfTheMoment = await User.aggregate([
            {$unwind: '$favoriteClubs'},  // Espande la lista 'favoriteClubs' in documenti separati
            {
                $group: {
                    _id: '$favoriteClubs',  // Gruppo per nome della squadra
                    count: {$sum: 1}  // Conta le occorrenze
                },
            },
            {$sort: {count: -1}},  // Ordina in ordine decrescente
            {$limit: 4}  // Limita a 4 squadre
        ]);  // Restituisce il risultato dell'aggregazione
        return {success: true, clubs: ClubsOfTheMoment, message: 'Returning clubs of the moment'};
    } catch (err) {
        return {success: false, message: 'An error occurred while getting the clubs of the moment'};
    }
}

module.exports.getClubsOfTheMoment = getClubsOfTheMoment;
module.exports.getProfile = getProfile;
module.exports.addFavoritePlayer = addFavoritePlayer;
module.exports.addFavoriteClub = addFavoriteClub;
module.exports.addFavoriteCompetition = addFavoriteCompetition;
module.exports.removeFavoritePlayer = removeFavoritePlayer;
module.exports.removeFavoriteClub = removeFavoriteClub;
module.exports.removeFavoriteCompetition = removeFavoriteCompetition;
module.exports.isUserSubscribedToCompetition = isUserSubscribedToCompetition;
module.exports.isUserFavoritePlayer = isUserFavoritePlayer;
module.exports.isUserFavoriteClub = isUserFavoriteClub;