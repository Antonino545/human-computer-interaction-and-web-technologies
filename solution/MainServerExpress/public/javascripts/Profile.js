import { getCookie } from "./Lib/FollowManager";
import { getClub, getPlayer, getCompetitionEurById } from "./Lib/Api";

// Base URL for API requests

// Event listener triggered when the HTML document has been loaded
document.addEventListener('DOMContentLoaded', async function () {
    // Get the authentication token from the cookie
    const cookie = getCookie('authToken');

    // Redirect to error page if authentication token is invalid or missing
    if (cookie === "" || cookie === null) {
        window.location.href = "/";
    }

    // Fetch the user profile using the authentication token
    const profile = await getProfile(cookie);

    // Display the user profile if available, otherwise redirect to error page
    if (profile === "") {
        window.location.href = "/";
    } else {
        await displayProfile(profile);
    }
});

/**
 * Fetches the user profile from the API using the authentication token.
 * @param {string} token - Authentication token for user identification.
 * @returns {Promise<object>} - Promise representing the user profile data.
 */
async function getProfile(token) {
    try {
        const url = `users/getProfile`;
        const response = await axios.post(url, { token: token });
        return response.data;
    } catch (error) {
        console.log(error);
        return ""; // or any other default value you desire
    }
}

/**
 * Displays the user profile on the web page.
 * @param {object} profile - User profile data fetched from the API.
 */
async function displayProfile(profile) {
    console.log(profile);

    // Display user's name and surname
    document.getElementById("NomeUtente").innerText += " " + profile.name;
    document.getElementById("NomeUtente").innerText += " " + profile.surname;
    document.getElementById("email").innerText += " " + profile.username;
    if (profile.favoriteClubs == null || profile.favoriteClubs.length === 0) {
        profile.favoriteClubs = [];
        document.getElementById("followClubs").innerHTML = "<h1 class='text-center'>You are not following any club yet.</h1>";
    }
    profile.favoriteClubs.forEach(Club => {
        if (Club != null) {
            getClub(Club).then((clubData) => {
                const card = cardCreate(clubData.name, clubData.url, Club, "Club");
                document.getElementById("followClubs").appendChild(card);
            });
        }
    });

    // Display user's favorite competitions
    if (profile.favoriteCompetitions == null || profile.favoriteCompetitions.length === 0) {
        document.getElementById("followClubs").innerHTML = "<h1 class='text-center'>You are not following any Competion yet.</h1>";
    }
    profile.favoriteCompetitions.forEach(competition => {
        if (competition != null) {
            getCompetitionEurById(competition).then((competitionData) => {
                const card = cardCreate(competitionData.competitionName, competitionData.url, competition, "competition");
                document.getElementById("followCompetitions").appendChild(card);
            });
        }
    });
    if (profile.favoritePlayers == null || profile.favoritePlayers.length === 0) {
        document.getElementById("followClubs").innerHTML = "<h1 class='text-center'>You are not following any Player yet.</h1>";
    }
    // Display user's favorite players
    profile.favoritePlayers.forEach(player => {
        if (player != null) {
            getPlayer(player).then((playerData) => {
                const card = cardCreate(playerData.name, playerData.imageUrl, player, "player");
                document.getElementById("followPlayers").appendChild(card);
            });
        }
    });
}

/**
 * Creates a card element for displaying club, competition, or player information.
 * @param {string} name - Name of the club, competition, or player.
 * @param {string} imageUrl - URL of the image associated with the club, competition, or player.
 * @param {string} link - Link to the club, competition, or player details page.
 * @param {string} type - Type of entity (Club, competition, or player).
 * @returns {HTMLElement} - Card element containing the entity information.
 */
function cardCreate(name, imageUrl, link, type) {
    // Create HTML elements
    const divCol = document.createElement("div");
    divCol.classList.add("col");

    const divCard = document.createElement("div");
    divCard.classList.add("p-4");

    const divCenterContent = document.createElement("div");
    divCenterContent.classList.add("center-content");

    const img = document.createElement("img");
    img.classList.add("img-card");
    img.setAttribute("src", imageUrl);
    img.setAttribute("alt", name);

    const lineBreak = document.createElement("br");

    const linkElement = document.createElement("a");
    linkElement.classList.add("btn", "btn-primary", "shadow");

    // Customize link based on entity type
    if (type === "competition") {
        link = "Competition?competitionid=" + link;
    } else if (type === "player") {
        link = "Player?playerid=" + link;
    } else if (type === "Club") {
        link = "Club?clubid=" + link;
    }
    linkElement.setAttribute("href", link);
    linkElement.textContent = name;

    // Build the hierarchical structure
    divCenterContent.appendChild(img);
    divCenterContent.appendChild(lineBreak);
    divCenterContent.appendChild(linkElement);

    divCard.appendChild(divCenterContent);

    divCol.appendChild(divCard);

    return divCol;
}
