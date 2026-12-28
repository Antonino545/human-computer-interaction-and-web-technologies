/**
 * @module Chat
 * @description This module provides functions to interact with the chat server.
 */
let chat = io.connect('/chat');
let name = null;
let roomNo = null;

/**
 * This function is called when the DOM is loaded.
 */
document.addEventListener('DOMContentLoaded', async () => {
    await populateDropdown('dropbox-chat', getClubs, 'name');
    await populateRoomList();
});

/**
 * Populates a dropdown menu with data fetched from the server.
 * @param {string} dropdownId - ID of the dropdown menu element.
 * @param {Function} fetchData - Function to fetch data from the server.
 * @param {string} dataProperty - Property of the fetched data to display.
 */
async function populateDropdown(dropdownId, fetchData, dataProperty) {
    // Fetch data from the server
    const dropdown = document.getElementById(dropdownId);
    const data = await fetchData();
    // Populate dropdown menu with fetched data
    data.forEach(item => {
        let listItem = document.createElement("li");
        let anchor = document.createElement("a");
        anchor.setAttribute("class", "dropdown-item");
        anchor.innerText = item[dataProperty];
        listItem.appendChild(anchor);
        dropdown.appendChild(listItem);
        // Event listener to update dropdown name on selection
        anchor.addEventListener('click', () => {
            document.getElementById("dropdown-name").innerText = item[dataProperty];
        });
    });
}

/**
 * Populates the room list with available chat rooms.
 */
async function populateRoomList() {
    let rooms = await getRooms();
    let list = document.getElementById("roomList");
    list.innerHTML = "";
    rooms.forEach((room) => {
        let listItem = document.createElement("li");
        listItem.className = "list-group-item";
        listItem.textContent = room;
        listItem.addEventListener('click', () => {
            // Update dropdown name and room number on selection
            let [clubName, roomNumber] = room.split("-");
            document.getElementById("dropdown-name").innerText = clubName;
            document.getElementById('roomNo').value = roomNumber;
        });
        list.appendChild(listItem);
    });
}

/**
 * Fetches available chat rooms from the server.
 * @returns {Promise<Array<string>>} - Promise containing array of room names.
 */
async function getRooms() {
    return (await axios.post(`users/listRoom/`)).data.rooms;
}

/**
 * Fetches club data from the server.
 * @returns {Promise<Array<Object>>} - Promise containing array of club objects.
 */
async function getClubs() {
    return (await axios.post(`club/all`)).data;
}

/**
 * Initializes the chat interface.
 */
function init() {
    // Show login form and hide chat interface
    document.getElementById('initial_form').style.display = 'block';
    document.getElementById('chat_interface').style.display = 'none';
    // Initialize chat socket connection
    initChatSocket();
}

/**
 * Generates a random room number and updates the room input field.
 */
function generateRoom() {
    roomNo = Math.round(Math.random() * 10000);
    document.getElementById('roomNo').value = 'R' + roomNo;
}

/**
 * Initializes the chat socket and defines event listeners.
 */
function initChatSocket() {
    // Event listener for user joining a room
    chat.on('joined', function (room, userId) {
        if (userId === name) {
            hideLoginInterface(room, userId);
        } else {
            writeOnChatHistory('Me', userId + ' has joined the room', 'right', new Date().toLocaleTimeString());
        }
    });
    // Event listener for receiving chat messages
    chat.on('chat', function (room, userId, chatText) {
        let who = userId === name ? 'Me' : userId;
        let alignmentClass = userId === name ? 'right' : 'left';
        writeOnChatHistory(who, chatText, alignmentClass, new Date().toLocaleTimeString());
    });
}

/**
 * Sends a chat message to the server.
 */
function sendChatText() {
    let chatText = document.getElementById('chat_input').value;
    chat.emit('chat', roomNo, name, chatText);
}

/**
 * Connects the user to the selected chat room.
 */
function connectToRoom() {
    roomNo = document.getElementById("dropdown-name").textContent;
    let roomNumber = document.getElementById('roomNo').value;
    name = document.getElementById('name').value || 'Unknown-' + Math.floor(10000 + Math.random() * 90000);
    // Validate room and name inputs
    if (roomNumber === "" || roomNo === "Club") {
        document.getElementById('RoomAlert').style.display = 'block';
        return;
    }
    // Construct room identifier
    roomNo = roomNo + "-" + roomNumber;
    // Emit 'create or join' event to join the room
    chat.emit('create or join', roomNo, name);
    // Retrieve chat history for the room
    chathistory();
}

/**
 * Writes a message to the chat history.
 * @param {string} who - Sender of the message.
 * @param {string} text - Content of the message.
 * @param {string} textalign - Alignment of the message (left or right).
 * @param {string} time - Timestamp of the message.
 */
function writeOnChatHistory(who, text, textalign, time) {
    const history = document.getElementById('chat_history');
    let messageContainer = document.createElement('div');
    messageContainer.className = 'chat-message-' + textalign + ' mb-4 w-50';
    let message = document.createElement('div');
    message.className = 'flex-shrink-1 bg-' + (textalign === 'left' ? 'light' : 'primary') + ' rounded py-2 px-3 ' + (textalign === 'left' ? 'mr-3' : 'ml-3') + (textalign === 'right' ? ' text-white' : '');
    let sender = document.createElement('div');
    sender.className = 'font-weight-bold mb-1';
    sender.textContent = who;
    let messageText = document.createElement('div');
    messageText.textContent = text;
    let timestamp = document.createElement('div');
    timestamp.className = 'text-muted small text-nowrap mt-2';
    timestamp.textContent = time;
    message.appendChild(sender);
    message.appendChild(messageText);
    message.appendChild(timestamp);
    messageContainer.appendChild(message);
    history.appendChild(messageContainer);
    document.getElementById('chat_input').value = '';
    // Scroll to the bottom of the chat history
    setTimeout(() => {
        history.scrollTop = history.scrollHeight;
    }, 0);
}

/**
 * Retrieves chat history for the current room from the server.
 */
async function chathistory() {
    let messages = (await axios.post('users/getMessagesByRoom/', { room: roomNo })).data;
    messages.forEach((message) => {
        let who = message.User === name ? 'Me' : message.User;
        let alignmentClass = message.User === name ? 'right' : 'left';
        writeOnChatHistory(who, message.Message, alignmentClass, new Date(message.timestamp).toLocaleTimeString());
    });
}
/**
 * Hides the login interface and displays the chat interface upon successful login.
 * @param {string} room - Room identifier.
 * @param {string} userId - User identifier.
 */
function hideLoginInterface(room, userId) {
    // Hide the initial login form
    document.getElementById('initial_form').style.display = 'none';
    // Display the chat interface
    document.getElementById('chat_interface').style.display = 'block';
    // Display the logged-in user's name and room information
    document.getElementById('who_you_are').innerHTML = userId;
    document.getElementById('in_room').innerHTML = ' ' + room;
    // Hide any displayed room alerts
    document.getElementById('RoomAlert').style.display = 'none';
    // Hide the chat header and footer elements
    document.getElementById('header-chat').style.display = 'none';
    document.getElementById("footer").style.display = 'none';
}
