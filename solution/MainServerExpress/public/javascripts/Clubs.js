/**
 * @module Clubs
 * @description This module handles the fetching and displaying of club data.
 * It provides functionality for fetching all clubs, international clubs, and searching for clubs.
 */

// Importing necessary functions from Api.js
import {fetchDataAndInitializeList, nextPage, prevPage} from "./Lib/ListManager";

// A flag to indicate whether the current view is for international clubs or not.
let internationalClubs;

// Event listener for when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the internationalClubs flag to false
    internationalClubs = false;

    // Get the DOM element for InternationalClubs
    const InternationalClubs = document.getElementById("InternationalClubs");

    // Add event listeners for search input and button
    document.getElementById("searchInput").addEventListener("input", SearchClubs);
    document.getElementById("searchButton").addEventListener("click", SearchClubs);

    // Adding event listeners to the prevPage and nextPage elements to trigger the respective functions on click
    document.getElementById("prevPage").addEventListener("click", prevPage);
    document.getElementById("nextPage").addEventListener("click", nextPage);

    // Get the DOM element for AllClubs and add the "active" class
    const AllClubs = document.getElementById("AllClubs");
    AllClubs.classList.add("active");

    // Adding an event listener to the AllClubs element to trigger the getClubs function on click
    AllClubs.addEventListener("click", function () {
        getClubs().then(() => {
            console.log("Done");
        }).catch(e => {
            console.error(e);
        });
    });

    // Adding an event listener to the InternationalClubs element to trigger the getInternationalClubs function on click
    InternationalClubs.addEventListener("click", function () {
        getInternationalClubs().then(() => {
            console.log("Done");
        }).catch(e => {
            console.error(e);
        });
    });

    // Calling the getClubs function
    getClubs().then(() => {
        console.log("Done");
    }).catch(e => {
        console.error("Error fetching Clubs:", e);

    });

}, false);

/**
 * Asynchronous function to get all clubs from the API
 * It fetches the data and initializes the list with the fetched data.
 * If the current view is for international clubs, it switches the view to all clubs.
 */
async function getClubs() {
    if(internationalClubs===true) {
        internationalClubs = false;
        document.getElementById("InternationalClubs").classList.remove("active");
        document.getElementById("AllClubs").classList.add("active");
    }

    await fetchDataAndInitializeList("/club/all",1);
}

/**
 * Asynchronous function to get all international clubs from the API
 * It fetches the data and initializes the list with the fetched data.
 * If the current view is for all clubs, it switches the view to international clubs.
 */
async function getInternationalClubs() {
    if(internationalClubs===false) {
        internationalClubs = true;
        await fetchDataAndInitializeList("club/international", 1)
        document.getElementById("InternationalClubs").classList.add("active");
        document.getElementById("AllClubs").classList.remove("active");
    }
    else {
        document.getElementById("InternationalClubs").classList.remove("active");
        internationalClubs = false;
    }}

/**
 * Function to search for Clubs based on the input value
 * It fetches the data based on the search input and initializes the list with the fetched data.
 * The search is performed either on all clubs or international clubs based on the current view.
 */
function SearchClubs() {
    const SearchInput = document.getElementById("searchInput").value.toLowerCase();
    if(SearchInput !== "")
        if(internationalClubs===true)
            fetchDataAndInitializeList("club/searchinternational/" + SearchInput,2).then(() => {
                console.log("Done");
            });
        else
            fetchDataAndInitializeList("club/search/" + SearchInput,1).then(() => {
                console.log("Done");
            });
}