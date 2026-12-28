const mongoose = require('mongoose');

// Definisci lo schema del tuo documento
const messageSchema = new mongoose.Schema({
    User: {  //the user who send the message
        type: String,
        required: true,
    },
    Message: {  //Represents the content of the messag
        type: String,
        required: true,
    },
    Room: {  //Represents the room or chat group where the message was sent
        type: String,
        required: true,
    },
    timestamp: {  //the timestamp when the message was sent
        type: String,
        require: true,
    }
}, { versionKey: false }); // Imposta versionKey su false per evitare l'inclusione di __v

// Crea il modello del documento
const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
