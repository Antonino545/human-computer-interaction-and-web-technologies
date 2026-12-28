const Message = require('../models/Message');


/**
 * Archive a message by saving it to the database
 * @param {Object} body - The message object containing user, message, room, and timestamp
 * @returns {Object} Object indicating success or failure of the operation
 */
async function ArchiveMessage(body) {
    try {
        // Create a new message instance using the values from the request body
        const newMessage = new Message({
            User: body.user,
            Message: body.message,
            Room: body.room,
            timestamp: body.timestamp
        });

        await newMessage.save();

        return { success: true, message: 'Message saved successfully' };
    } catch (error) {
        // Handle any errors that occur during the process
        console.error('Error saving message:', error);
        return { success: false, message: 'An error occurred while saving the message' };
    }
}


/**
 * Retrieve messages from the database based on the provided room
 * @param {string} room - The room identifier
 * @returns {Promise<Array>} Array of messages in the specified room
 */
async function getMessagesByRoom(room) {
    return new Promise((resolve, reject) => {
        Message.find({ Room: room  })

            .then(results => {
                results.forEach((character) => {
                    character._id = null;
                });
                resolve(results);
            })
            .catch(error => {
                reject(error);
            });
    });

}
/**
 * Retrieve a list of available rooms from the database
 * @returns {Object} Object containing a list of rooms or an error message
 */
async function getRooms() {
    try {
        // Lista delle stanze disponibili recuperate dal database
        const rooms = await Message.distinct('Room');
        return {success: true, rooms: rooms, message: 'Returning rooms'};
    }catch (error) {
        console.error('Error in getRooms:', error);
        return {success: false, message: 'An error occurred while getting the rooms'};
    }
}

module.exports = { getMessagesByRoom,ArchiveMessage,getRooms};
