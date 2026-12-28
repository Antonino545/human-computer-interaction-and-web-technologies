// Import necessary functions from FollowManager and Api modules
import {setFollowButtonListener,checkIsFollowed,getCookie} from './Lib/FollowManager';
import {getPlayer, getPlayerValution, getClub} from "./Lib/Api";
/*
 * è un evento che si attiva quando il documento html è stato caricato vedendo le informazioni del giocatore e il grafico
 */

/**
 * An event listener that triggers when the HTML document has been loaded, displaying player information and a chart.
 */
document.addEventListener('DOMContentLoaded', async () => {
    // Extract player ID from the URL query string
    const url = new URL(window.location.href);  //oggetto url che utilizza l'url corrente della finestra. Questo per estrarre i parametri della query string dell'url
    const playerid = url.searchParams.get("playerid");  //estrae valore del paramentro playerid dalla query string dell'url

    // Fetch player data using player ID
    const player = await getPlayer(playerid);   //informazioni di un giocatore dato l'id

// If player data is not found, redirect to an error page; otherwise, display player information and chart
    if (player === "") {
        window.location.href = "../Error";
    } else {
        await displayPlayer(player);

        // Get the canvas element for the chart
        var ctx = document.getElementById('myChart').getContext('2d');  //si ottiene il contesto canvas HTML con l'id"myChart". Questo canvas è usato per disegnare il grafico usando la libreria Chart
        // Fetch player valuations data
        const playerValuations = await getPlayerValution(playerid);  //per ottenere le valutazioni dei giocatori. La chiamata è asincrona e si usa await per attendere il completamento ndella chiamata e ottenere i dati.
        // Extract dates and market values from player valuations data
        var labels = [];  //per le etichette (date) del grafico
        var data = [];  //per i valori di mercato dei giocatori
        console.log(playerValuations)


        //for per estrarre le date e i valori di mercato
        // make a For loop to extract the dates and market values
        for (const playerValuation of playerValuations) {
           let date= new Date(playerValuation.date).toLocaleDateString('it-IT');

            labels.push(date);
            data.push(playerValuation.market_value_in_eur);
        }
        // Crea il grafico a linea
        // Create a line chart using Chart.js library
        const myChart = new Chart(ctx, {
            type: 'line',   //tipo di grafico a linea
            data: {
                labels: labels,
                datasets: [{
                    label: 'Player Valutation',
                    data: data,
                    borderColor: 'green',
                    borderWidth: 2,
                    fill: false,  //indica di non riempire l'area sotto la linea del grafico con un colore.
                }]
            },
            options: {
                // specify additional options
                scales: {  //consente di personalizzare le scale del grafico
                    //in questo caso l'asse y inizia da zero
                    y: {
                        beginAtZero: true

                    }
                },
                responsive: true,  //specifica se il grafico deve essere responsive, ovvero adattarsi alle dimensioni del contenitore.
            }
        });
        // Set follow button listener for the player
        setFollowButtonListener(playerid,"Player");
        // Check if the player is followed and update UI accordingly
        checkIsFollowed(playerid, getCookie('authToken'), "Player");

    }

});

//funzione asincrona che prende i dati di un giocatore e li utilizza per popolare campi htlm sulla pagina
/**
 * An asynchronous function that fetches player data and uses it to populate HTML fields on the page.
 */
async function displayPlayer(player) {
    document.getElementById("playerName").innerText = player.name || "Undefined";  //nell'html dove ci sarà l'id playerName verrà scritto il nome del giocatore preso con l'operazione player.name
    document.getElementById("NamePlayer").innerText += player.name || "Undefined";
    document.getElementById("playerImage").src = player.imageUrl;
    document.getElementById("playerImage").alt = `${player.name || "Undefined"} logo`;

    const club = await getClub(player.currentClubId);
    document.getElementById("clubName").innerText = club.name || "Undefined";
    document.getElementById("clubImage").src = club.url;
    document.getElementById("clubImage").alt = `${club.name || "Undefined"} logo`;

    const age = player.dateOfBirth ? (new Date().getFullYear() - new Date(player.dateOfBirth).getFullYear()) : "Undefined";
    const contractExpirationDate = player.contractExpirationDate ? new Date(player.contractExpirationDate).toLocaleDateString('it-IT') : "Undefined";

    const marketValue = player.marketValueInEur === -1 ? "Undefined" : player.marketValueInEur + " €";

    //nell'html dove c'è l'id playerInformation verranno scritti i dati dei giocatori
    document.getElementById("playerInformation").innerHTML = `
    <div class="col">
        <h2>${age}</h2>
        <p>Age</p>
    </div>
    <div class="col">
        <h2>${player.lastSeason || "Undefined"}</h2>
        <p>Last Season</p>
    </div>
    <div class="col">
        <h2>${player.countryOfBirth || "Undefined"}</h2>
        <p>Country Of Birth</p>
    </div>
    <div class="col">
        <h2>${player.countryOfCitizenship || "Undefined"}</h2>
        <p>Country Of Citizenship</p>
    </div>
    <div class="col">
        <h2>${player.foot || "Undefined"}</h2>
        <p>Foot</p>
    </div>
    <div class="col">
        <h2>${player.subPosition || "Undefined"}</h2>
        <p>Position</p>
    </div>
    <div class="col">
        <h2>${player.heightInCm || "Undefined"} cm</h2>
        <p>Height</p>
    </div>
    <div class="col">
        <h2>${marketValue}</h2>
        <p>Market Value </p>
    </div>
    <div class="col">
        <h2>${player.cityOfBirth || "Undefined"}</h2>
        <p>City Of Birth</p>
    </div>
    <div class="col">
        <h2>${player.highestMarketValueInEur || "Undefined"} € </h2>
        <p>Highest Market Value</p>
    </div>
    <div class="col">
        <h2>${player.agentName || "Undefined"}</h2>
        <p>Agent</p>
    </div>
    <div class="col">
        <h2>${contractExpirationDate}</h2>
        <p>Contract Expiration Date</p>
    </div>
`;
}






