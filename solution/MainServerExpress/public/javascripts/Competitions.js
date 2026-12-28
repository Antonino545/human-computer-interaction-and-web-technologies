// Import necessary functions from the ListManager module
import {fetchDataAndInitializeList, nextPage, prevPage} from "./Lib/ListManager";

/*
* /**
 * Event listener for when the DOM is fully loaded.
 */
document.addEventListener('DOMContentLoaded', function () {
    // Get the button with the ID "OrderByName" (labeled as "Alphabetical order" on the page)
    const OrdineAlfabetico = document.getElementById("OrderByName");  //riferimento al bottone con id OrderByName (che nella pagina si chiama Alphabetical order)

    // Add event listener to the previous page button to trigger the prevPage function when clicked
    document.getElementById("prevPage").addEventListener("click", prevPage);  //quando viene cliccato richiama la funzione prevPage
    // Add event listener to the next page button to trigger the nextPage function when clicked
    document.getElementById("nextPage").addEventListener("click", nextPage);  //quando viene cliccato richiama la funzione nextPage
// Add event listener to the search input field to trigger the SearchCompetitions function on input
    document.getElementById("searchCompetitionsInput").addEventListener("input", SearchCompetitions);  //quando digiti si attiva la funzione SearchCompetitions che cerca la competizione


    // Add event listener to the alphabetical order button to trigger the getCompetitionOrderByName function when clicked
    OrdineAlfabetico.addEventListener("click", function () {
       //cliccato il pulsante si attiva la funzione getCompetitionOrderByName
        getCompetitionOrderByName().then(r => {
            console.log("Done");
        }).catch(e => {
            console.error(e);
        });});
    //funzione che esce di defeault
    // Default function to fetch and display all competitions when the page loads
    getCompetitionEur().then(r => {
        console.log("Done");
    }).catch(e => {
        console.error(e);
    });
}, false);


//An asynchronous function that retrieves competitions from the API
/**
 * An asynchronous function that retrieves all competitions from the API.
 */
    async function getCompetitionEur(){
        await fetchDataAndInitializeList('/CompetitionEur/all',3)
    }

//An asynchronous function that retrieves competitions sorted by Name from the API
/**
 * An asynchronous function that retrieves competitions sorted by name from the API.
 */
   async function getCompetitionOrderByName(){
        await fetchDataAndInitializeList('/CompetitionEur/allAsc',3)

    }

/**
 * Searches for competitions based on the input value.
 * Takes the value of the search input, converts it to lowercase, and searches for competitions with that name in the API.
 */
//It takes the value of the search input, converts it to lowercase, and searches for competitions with that name in the API
function SearchCompetitions() {
    const inputRic = document.getElementById("searchCompetitionsInput").value.toLowerCase();
    if (inputRic !== "")
        fetchDataAndInitializeList("/CompetitionEur/search/" + inputRic, 3).then(r => {
            console.log("Done");
        });
}






