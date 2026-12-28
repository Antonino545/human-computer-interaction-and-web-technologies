const mongoose = require('mongoose');

// The MongoDB URL to connect to. Make sure to run "mongod.exe" for this connection to work.
const mongoDB = 'mongodb://localhost:27017/football';

// Set Mongoose Promise to the global Promise object
mongoose.Promise = global.Promise;

// Establish a connection to the MongoDB database using Mongoose
const connection = mongoose.connect(mongoDB, {
    // Ignore server identity check for self-signed certificates
    checkServerIdentity: false,
    // Force IPv4 connection
    family: 4
})
    .then(() => {
        // Connection successful, log success message
        console.log('Connection to MongoDB successful!');
    })
    .catch((error) => {
        // Connection failed, log error message
        console.error('Connection to MongoDB failed:', error);
    });

module.exports = connection;
