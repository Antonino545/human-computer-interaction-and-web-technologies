// Import necessary functions from ListManager module
import {bindList, fetchDataAndInitializeList, nextPage, pager, prevPage} from "./Lib/ListManager";
/**
 * An event listener that triggers when the HTML document has been loaded.
 * It initializes the functionality for player listing, pagination, sorting, and searching.
 */
document.addEventListener('DOMContentLoaded', function () {
    // Get references to UI elements
    var TopPlayerButton = document.getElementById("TopPlayerButton");   //ottiene il riferimento al pulsante TopPlayerButton
    var PlayerOrderByName = document.getElementById("OrderByName");  //ottiene il riferimento al pulsante OrderByName

    // Add event listeners for pagination buttons
    document.getElementById("prevPage").addEventListener("click", prevPage);  //quando viene cliccato richiama la funzione prevPage
    document.getElementById("nextPage").addEventListener("click", nextPage);  //quando viene cliccato richiama la funzione nextPage

    // Add event listener for player search input
    document.getElementById("searchPlayerInput").addEventListener("input", SearchPlayers);  //quando digiti si attiva la funzione SearchPlayers che cerca il giocatore

    // Populate the dropdown menu for player nationalities
    populateNationalitiesDropdown();



    // Event listener for sorting players by market value
    TopPlayerButton.addEventListener("click", function () {
        //quando TopPlayerButton viene cliccato chiama la funzione getPlayerMarketValue dall'Api
        getPlayerByMarketValue().then(r => {
            console.log("Done");
        }).catch(e => {
            console.error(e);
        });});
    // Event listener for sorting players by name
        PlayerOrderByName.addEventListener("click", function () {
            //quando PlayerOrderByName viene cliccato chiama la funzione getPlayerOrderByName dall'Api
            getPlayerOrderByName().then(r => {
                console.log("Done");
            }).catch(e => {
                console.error(e);
            });
        });


    // Retrieve and display players by default
        getPlayers().then(r => {
            console.log("Done");
        }).catch(e => {
            console.error(e);
        });
    }, false);

//An asynchronous function that retrieves players from the API
    async function getPlayers() {
       await fetchDataAndInitializeList('player/getPlayers',2) ;
    }

/**
 * An asynchronous function that retrieves players sorted by market value from the API and initializes the player list.
 */
    async function getPlayerByMarketValue() {
        await fetchDataAndInitializeList ("player/orderByMarketValue",2);
    }


/**
 * An asynchronous function that retrieves players sorted by name from the API and initializes the player list.
 */
    async function getPlayerOrderByName() {
        await fetchDataAndInitializeList ("/player/orderByName",2);
    }

/**
 * A function that searches for players based on the input value and updates the player list accordingly.
 */
    function SearchPlayers() {
    const inputRic = document.getElementById("searchPlayerInput").value.toLowerCase();
    if (inputRic !== "")
        fetchDataAndInitializeList("/player/search/" + inputRic + "/" + document.getElementById("playerNationalities").textContent,2).then(r => {
            console.log("Done");
        });
    }

// Funzione per popolare dinamicamente il menu a tendina delle nazionalità
// Funzione per popolare dinamicamente il menu a tendina delle nazionalità
/**
 * A function to dynamically populate the dropdown menu for player nationalities.
 */
async function populateNationalitiesDropdown() {
    const dropdownMenu = document.getElementById("Nationalities");

    try {
        // Fetch distinct nationalities from the API
        const response = await axios.post("player/getAllDistinctNationalities");
        const nationalities = response.data;

        // Clear the dropdown menu before adding new options
        dropdownMenu.innerHTML = "";

        // Add nationality options to the dropdown menu
        nationalities.forEach(nationality => {
            if (nationality) {
                const listItem = document.createElement("li");
                const link = document.createElement("a");
                link.classList.add("dropdown-item");
                link.href = "#"; // Assicurati che il link sia cliccabile
                link.textContent = nationality;

                // Add click event listener to each nationality option
                link.addEventListener("click", async (event) => {
                    event.preventDefault(); // Previeni il comportamento predefinito del link
                    const selectedNationality = event.target.textContent;


                    try {
                        // Fetch and initialize player list with the selected nationality
                        await fetchDataAndInitializeList(`http://localhost:8081/player/nationality/${encodeURIComponent(selectedNationality)}`, 2);
                        document.getElementById("playerNationalities").innerText = encodeURIComponent(selectedNationality).toString().replace("%20", " ");
                    } catch (error) {
                        console.error(error);
                    }

                });
                listItem.appendChild(link);
                dropdownMenu.appendChild(listItem);
            }
        });

        console.log("Done");
    } catch (error) {
        console.error(error);
    }
}



