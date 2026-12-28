const axios = require('axios');
exports.init = function (io) {//La funzione exports.init accetta un oggetto io, che è l'istanza principale di Socket.IO, utilizzata per gestire le connessioni WebSocket.

    // the chat namespace
    const chat = io
        .of('/chat')//definito uno spazio dei nomi (namespace per organizzare le connessioni) chiamato /chat utilizzando il metodo of('/chat') su io.
        .on('connection', function (socket) { //si attacca un gestore di eventi all'evento 'connection', che si attiva ogni volta che un client si connette al namespace /chat.
            try {
                /**
                 * evento creates or joins a room emesso dal client
                 * da room utilizzando il metodo join(room) e quindi emette un evento 'joined' a
                 * tutti i client nella stanza per notificarli che un nuovo utente (userId) si è unit
                 * da room utilizzando il metodo join(room) e quindi emette un evento 'joined'
                 * a tutti i client nella stanza per notificarli che un nuovo utente (userId) si è unito.
                 */

                socket.on('create or join', function (room, userId) {
                    socket.join(room);
                    chat.to(room).emit('joined', room, userId);
                });
                /**
                 * gestisce l'evento chat del client, quando l'evento viene ricevuto il server
                 * invia il mess a tutti i client della room, includento userId e chatText
                 */

                socket.on('chat', function (room, userId, chatText) {
                    chat.to(room).emit('chat', room, userId, chatText);
                    archiveMessage(chatText,userId,room,new Date().toISOString());
                });

                // 'disconnect', che si attiva quando un client si disconnette dal server
                // viene registrato un messaggio di log che indica che qualcuno si è disconnesso

                socket.on('disconnect', function () {
                    console.log('someone disconnected');
                });
            } catch (e) {
            }
        });


// Invia messaggio al server per l'archiviazione
    function archiveMessage(msg, user, roomNo,timestamp) {
        axios.post('http://localhost:4000/archive', {
            user: user,
            message: msg,
            room: roomNo,
            timestamp: timestamp
        })
            .then(response => {
                console.log('Message archived successfully');
            })
            .catch(error => {
                console.error('\n' + 'Error archiving message'+ error);
            });
    }


}