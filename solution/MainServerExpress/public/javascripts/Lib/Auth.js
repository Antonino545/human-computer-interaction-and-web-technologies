//retrieves the value associated with the key 'User' from the browser's localStorage

import {showModal} from "./Modals";


document.addEventListener('DOMContentLoaded', function() {initLogin()});

/**
 * function that changes the login and logout button based on the user's login status
 */
function initLogin() {
    changeButton();
}

/**
 * Get the value of a cookie. If the cookie is not found, return null.
 * @param name - The name of the cookie.
 * @returns {string|null} Returns the value of the cookie.
 */
function getCookie(name) {
    const cookies = document.cookie.split(';').map(cookie => cookie.trim());
    const cookie = cookies.find(cookie => cookie.startsWith(name + '='));
    return cookie ? cookie.substring(name.length + 1) : null;
}

/**
 * Change the text of the login button based on the user's login status.
 */
export function changeButton() {
    // Usa getCookie per ottenere il valore del cookie 'User'
    let User = getCookie('authToken');
    if (User != null) {
        // Cambia il testo del pulsante login
        document.getElementById("loginButton").innerText = "Logout";

        // Assegna una funzione per il logout al click del pulsante
        document.getElementById("loginButton").onclick = function () {
            logout();
        };

        // Mostra il pulsante del profilo
        document.getElementById("profileButton").style.display = "block";
    } else {
        // Mostra il pulsante di login e assegna la funzione di login al click
        document.getElementById("loginButton").style.display = "block";
        document.getElementById("loginButton").onclick = function () {
            window.location.href = "login";
        };

        // Cambia il testo del pulsante login
        document.getElementById("loginButton").innerText = "Login";

        // Nascondi il pulsante del profilo
        document.getElementById("profileButton").style.display = "none";
    }
}

/**
 * Logout the user and remove the 'authToken' cookie.
 */
 function logout() {
    // Cancella il cookie 'authToken'
    document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
     showModal("Logged Out")
     changeButton();  //aggiorna stato dei pulsanti
     event.preventDefault();  //prevenire il comportamento predefinito di logout
     location.reload();

}
