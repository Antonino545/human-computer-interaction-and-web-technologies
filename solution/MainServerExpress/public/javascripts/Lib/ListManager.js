/**
 * Variable to store the pager object.
 * @type {object}
 */
export let pager; //pager object is used to paginate the data
/**
 * Global variable to store the type.
 * @type {number}
 */
var typeRequest; //
/**
 * Fetches data from the specified API URL.
 * @param {string} apiUrl - The URL of the API.
 * @param {number} type - The type of data to fetch.
 * @returns {Promise<void>}
 */
export async function fetchDataAndInitializeList(apiUrl, type) {
    typeRequest = type;
    try {
        // Get the player list element from the DOM.
        const list = document.getElementById("spinner");

        // Create and display a loading spinner.
        let spinner = document.createElement("div");
        spinner.className = "spinner-border text-primary align-self-center center-content mb-1";
        spinner.id = "loadingSpinner";
        spinner.role = "status";
        spinner.style.display = "block";
        list.insertBefore(spinner, list.firstChild);

        // Send a POST request to the API and await the response.
        const response = await axios.post(apiUrl);

        // Initialize the pager with the response data and a default of 10 items per page.
        pager = initPager(response.data, 15);

        // Bind the list after fetching and processing the data.
        bindList();
    } catch (error) {
        // Log any errors that occur during data fetching.
        console.error('Error fetching data:', error);
    } finally {
        // Remove the loading spinner once data fetching is complete.
        if (document.getElementById("loadingSpinner") != null)
            document.getElementById("loadingSpinner").remove();
    }
}

/**
 * Updates the list and binds it.
 */
export function updateListAndBind() {
    bindList();
}

/**
 * Moves to the previous page and updates the list.
 */
export function prevPage() {
    pager.prevPage();
    updateListAndBind();
}

/**
 * Moves to the next page and updates the list.
 */
export function nextPage() {
    pager.nextPage();
    updateListAndBind();
}

/**
 * Initializes the pager with the provided items and items per page.
 * @param {Array} items - The array of items to paginate.
 * @param {number} itemsPerPage - The number of items to display per page.
 * @returns {object} - The pager object.
 */
export function initPager(items, itemsPerPage) {
    const pager = {
        pagedItems: [],
        currentPage: 0,
        itemsPerPage,

        /**
         * Moves to the previous page.
         */
        prevPage() {
            pager.currentPage = Math.max(pager.currentPage - 1, 0);
        },

        /**
         * Moves to the next page.
         */
        nextPage() {
            pager.currentPage = Math.min(pager.currentPage + 1, pager.pagedItems.length - 1);
        }
    }

    // Initialize paged items based on items and itemsPerPage.
    function init() {
        items.forEach((item, i) => {
            const pageIndex = Math.floor(i / pager.itemsPerPage);//Math.floor() function returns the largest integer less than or equal to a given number.
            pager.pagedItems[pageIndex] = pager.pagedItems[pageIndex] || [];//If pager.pagedItems[pageIndex] is undefined, it will be initialized as an empty array.
            pager.pagedItems[pageIndex].push(item);//Push the item to the pagedItems array.
        });
    }

    // Call the initialization function.
    init();
    return pager; // Return the pager object.
}

/**
 * Binds the list with the current page items.
 */
export function bindList() {
    const pgItems = pager.pagedItems[pager.currentPage];
    const list = document.getElementById("list");
    // Clear the list.
    list.innerHTML = "";
    // Iterate over the current page items and create list elements based on the global variable type.
    try {
        pgItems.forEach(function (item) {
            if (typeRequest === 1) {
                // Create list item for type 1.
                const option = createClubListItem(item);
                list.appendChild(option);
            } else if (typeRequest === 2) {
                // Create list item for type 2.
                const option = createPlayerListItem(item);
                list.appendChild(option);
            } else if (typeRequest === 3) {
                // Create list item for type 2.
                const option = createCompetitionListItem(item);
                list.appendChild(option);
            }
        });
    } catch (e) {
        console.log("No more pages"); // Log message when no more pages are available.
    }
}

/**
 * Creates a list item for type 2. (Player)
 * @param {object} player - The item to create the list item for.
 * @returns {HTMLDivElement} - The created list item element.
 */
function createPlayerListItem(player) {
    return createCardItem(player.playerId, `Player?playerid=${player.playerId}`, player.name, player.imageUrl);
}

/**
 * Creates a list item for type 2. (Player)
 * @param {object} player - The item to create the list item for.
 * @returns {HTMLDivElement} - The created list item element.
 */
function createClubListItem(club) {
    return createCardItem(club.clubId, `club?clubid=${club.clubId}`, club.name, club.url);
}
/**
 * Creates a list item for type 3. (Competition)
 * @param {object} competition - The item to create the list item for.
 * @returns {HTMLDivElement} - The created list item element.
 */
function createCompetitionListItem(competition) {
    return createCardItem(competition.competitionId, `Competition?competitionid=${competition.competitionId}`, competition.competitionName, competition.url);
}

/**
 * Creates a generic card item.
 * @param {number|string} id - The ID of the item.
 * @param {string} link - The URL to link to.
 * @param {string} title - The title of the item.
 * @param {string} imageUrl - The URL of the item's image.
 * @returns {HTMLDivElement} - The created card item element.
 */
function createCardItem(id, link, title, imageUrl) {
    const colDiv = document.createElement("div");
    colDiv.className = "col mb-4";

    const cardLink = document.createElement("a");
    cardLink.href = link;
    cardLink.className = "card-link";
    cardLink.style.textDecoration = "none";

    const cardDiv = document.createElement("div");
    cardDiv.className = "card card-selectable h-100 shadow-sm";

    const cardBodyDiv = document.createElement("div");
    cardBodyDiv.className = "card-body center-content";

    const cardTitle = document.createElement("h5");
    cardTitle.className = "fw-bold card-title";
    cardTitle.textContent = title;

    const cardImage = document.createElement("img");
    cardImage.src = imageUrl;
    cardImage.className = "img-card";
    cardImage.alt = title;

    cardBodyDiv.appendChild(cardTitle);
    cardBodyDiv.appendChild(cardImage);
    cardDiv.appendChild(cardBodyDiv);
    cardLink.appendChild(cardDiv);
    colDiv.appendChild(cardLink);

    return colDiv;
}
