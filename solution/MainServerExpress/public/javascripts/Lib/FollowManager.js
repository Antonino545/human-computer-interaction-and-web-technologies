import {showModal, showModalLogin} from "./Modals";

/**
 * Get the value of a cookie. If the cookie is not found, return null .
 * @param name - The name of the cookie.
 * @returns {string|null} - The value of the cookie.
 */
export function getCookie(name) {
    const cookies = document.cookie.split(';').map(cookie => cookie.trim());
    const cookie = cookies.find(cookie => cookie.startsWith(name + '='));
    if(cookie===undefined)
    return null;
    return cookie ? cookie.substring(name.length + 1) : null;
}

/**
 * Add or remove a follow. If the user is not logged in, show a login modal.
 * @param id - The id of the entity to follow.
 * @param token - The user's token.
 * @param type - The type of entity to follow.
 */
export function addorRemove(id, token,type) {
    const followButton = document.getElementById("FollowButton");
    if (followButton.textContent === "Follow") {
        addFollow(id, token,type);
    } else {
        removeFollow(id, token,type);
    }
}


/**
 * Add a follow to a user.
 * @param id - The id of the entity to follow.
 * @param token - The user's token.
 * @param type - The type of entity to follow.
 */
export function addFollow(id, token, type) {
    const url = `users/addFavorite${type}`;
    type = type.charAt(0).toUpperCase() + type.slice(1);

    axios.post(url, {
        token: token,
        entityId: id
    }).then(function (response) {
            console.log(response);
            showModal(`${type} followed`);
            updateFollowButton(type, "Followed", true);
        }
    ).catch(function (error) {
        console.log(error);
    });
}

/**
 * Check if the user is following an entity.
 * @param id - The id of the entity.
 * @param token - The user's token.
 * @param type - The type of entity.
 */
export function checkIsFollowed(id, token, type) {
    const url = `users/isUserFavorite${type}`;
    type = type.charAt(0).toUpperCase() + type.slice(1);

    axios.post(url, {
        token: token,
        entityId: id
    }).then(function (response) {
            if (response.data.isSubscribed) {
                updateFollowButton(type, "Followed", true);
            }
        }
    ).catch(function (error) {
        console.log(error);
    });
}

/**
 * Remove a follow from a user.
 * @param id - The id of the entity to unfollow.
 * @param token - The user's token.
 * @param type - The type of entity to unfollow.
 */
export function removeFollow(id, token, type) {
    const url = `users/removeFavorite${type}`;
    type = type.charAt(0).toUpperCase() + type.slice(1);
    axios.post(url, {
        token: token,
        entityId: id
    }).then(function (response) {
            console.log(response);
            showModal(`${type} Unfollowed`);
            updateFollowButton(type, "Follow", false);
        }
    ).catch(function (error) {
        console.log(error);
    });
}

/**
 * Update the follow button.
 * @param type - The type of entity to follow.
 * @param text - The text to display on the button.
 * @param isFollowed - Whether the entity is followed.
 */
function updateFollowButton(type, text, isFollowed) {
    const followButton = document.getElementById(`FollowButton`);
    const followContainer = document.getElementById(`FollowContainer`);

    followButton.innerText = text;
    followButton.innerHTML += "<i class=\"bi bi-heart-fill ms-2\"></i>";
    if(followContainer===null)
    return;
    if (isFollowed) {
        if(followContainer.classList.contains("btn-inco-follow"))
        followContainer.classList.remove("btn-inco-follow");
        followContainer.classList.add("btn-inco-Followed");
    } else {
        if(followContainer.classList.contains("btn-inco-Followed"))
        followContainer.classList.remove("btn-inco-Followed");
        followContainer.classList.add("btn-inco-follow");
    }
}

/**
 * Set the follow button listener.
 * @param EntityID - The ID of the entity to follow.
 * @param type - The type of entity to follow.
 */
export function setFollowButtonListener(EntityID, type) {
    const token= getCookie('authToken');
    const followButton = document.getElementById("FollowButton");
    if (token) {
        followButton.addEventListener('click', () => addorRemove(EntityID,token,type));
    } else {
        followButton.addEventListener('click', async () => {
            showModalLogin("You need an Account to follow. Do you want to login?");

        });
    }
}