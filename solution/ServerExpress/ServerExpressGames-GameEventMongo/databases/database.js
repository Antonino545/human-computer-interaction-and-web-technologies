const mongoose = require('mongoose');  //richiede il modulo Mongoose

//The URL which will be queried. Run "mongod.exe" for this to connect
//var url = 'mongodb://localhost:27017/test';
const mongoDB = 'mongodb://localhost:27017/football';  //stringa di connessione Mongoose, sulla porta 27017
mongoose.Promise = global.Promise;  //imposta la promessa Mongoose sulla promessa globale di Node.js per una compatibilità certa tra Mongo e Node
connection = mongoose.connect(mongoDB, {
    checkServerIdentity: false,
    family: 4  //indirizzi ipv4
})
    .then(() => {
        console.log('connection to mongodb worked!');
    })
    .catch((error) => {
        console.log('connection to mongodb did not work! ' + JSON.stringify(error));
    });
