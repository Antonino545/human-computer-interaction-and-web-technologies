import {changeButton} from './Lib/Auth.js';
import bcryptjs from 'https://cdn.jsdelivr.net/npm/bcryptjs/+esm'
import {showModal} from "./Lib/Modals";
/**
 * @module Login
 * @description This module handles user login and registration.
 */
/*
* It's an event that triggers when the HTML document has been loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("loginButton").style.display = "block";  //login è visibile
    document.getElementById("profileButton").style.display = "none";   //ancora il bottone del profilo non è visibile
    changeButton();

    //vede se c'è già un pulsante di registrazione,se si agginge l'evento listener e se non c'è lo mette
    if( document.getElementById("RegisterButton")!=null){
        document.getElementById("RegisterButton").addEventListener("click", Register);
    }else{
        document.getElementById("Login").addEventListener("click", Login);
    }

});

/*
* Function to perform user login.
* It retrieves the email and password entered by the user,
* then makes a POST request to the server to verify the credentials
 */
function Login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("Password").value;

    if (email && password) {
        axios.post('users/Login/', {
            username: email,
            password: password
        }).then(function (response) {
            if (response.status === 200) {
                let token = response.data.token;
                const days = 1;
                const date = new Date();
                date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000)); // 1 giorno
                const expires = "expires=" + date.toUTCString();
                document.cookie = "authToken=" + token + "; " + expires + "; path=/"; // Assicura che sia accessibile su tutto il sito
                showModal("Logged in");
                changeButton(); // Aggiorna l'aspetto dei pulsanti
            } else {
                showModal("Email or Password is incorrect or account does not exist");
            }
        }).catch(function (error) {
            console.log(error);
            showModal("Email or Password is incorrect or account does not exist");
        });
    }
}


/**
 * Function to perform user registration.
 */
function Register() {
     //recupera l'email e la password(usando poi la crittografia con bcryptjs) inserite dall'utente
     let email = document.getElementById("Email").value;
     let name = document.getElementById("name").value;
        let surname = document.getElementById("surname").value;
        let password = document.getElementById("Password").value;
        if(email==="" || name==="" || surname===""||password===""){
            showModal("Fill all fields");
            return;
        }
     bcryptjs.hash(password, 10, function (err, hash) {
        //richiesta post al server pe rregistrare un nuovo utente
         axios.post('users/register/', {
             username: email,
             password: hash,
             name: name,
             surname: surname
         }).then(function (response) {
            // se la registrazione è riuscita memorizza in locale l'email e reidirizza l'utente alla home
             console.log(response);
             if(response.status === 200){
                 showModal("Registration successful now you can login");
             }else if(response.status===410){
                 showModal("User already exists");
             }else {
                 showModal("Registration failed");
             }}
         ).catch(function (error) {
             console.log(error);
             localStorage.setItem('User', null);
         });
     });
    changeButton();
    event.preventDefault();
}




