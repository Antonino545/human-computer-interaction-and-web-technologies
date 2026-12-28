/**
 * Shows the modal with the specified message.
 * @param message - The message to display in the modal.
 * @param showLoginButton - Whether to show the login button in the modal.
 */
function createAndShowModal(message, showLoginButton = false) {
    let modalDiv = document.getElementById('customModal');
    if (modalDiv == null) {
        modalDiv = document.createElement("div");
        modalDiv.className = "modal fade";
        modalDiv.id = "customModal";
        modalDiv.tabIndex = -1;
        modalDiv.setAttribute("aria-labelledby", "customModalLabel");
        modalDiv.setAttribute("aria-hidden", "true");
        const modalDialog = document.createElement("div");
        modalDialog.className = "modal-dialog";
        const modalContent = document.createElement("div");
        modalContent.className = "modal-content";
        const modalHeader = document.createElement("div");
        modalHeader.className = "modal-header";
        const modalTitle = document.createElement("h5");
        modalTitle.className = "modal-title";
        modalTitle.id = "customModalLabel";
        modalTitle.textContent = "Alert";
        const modalCloseButton = document.createElement("button");
        modalCloseButton.type = "button";
        modalCloseButton.className = "btn-close";
        modalCloseButton.setAttribute("data-bs-dismiss", "modal");
        modalCloseButton.setAttribute("aria-label", "Close");
        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(modalCloseButton);
        const modalBody = document.createElement("div");
        modalBody.className = "modal-body";
        modalBody.id = "modal-body";
        modalBody.textContent = message;
        const modalFooter = document.createElement("div");
        modalFooter.className = "modal-footer";
        const closeFooterButton = document.createElement("button");
        closeFooterButton.type = "button";
        closeFooterButton.className = "btn btn-secondary";
        closeFooterButton.setAttribute("data-bs-dismiss", "modal");
        closeFooterButton.textContent = "Close";
        modalFooter.appendChild(closeFooterButton);
        if (showLoginButton) {
            const loginFooterButton = document.createElement("button");
            loginFooterButton.type = "button";
            loginFooterButton.className = "btn btn-primary";
            loginFooterButton.textContent = "Login";
            loginFooterButton.addEventListener("click", () => {
                console.log("Login button clicked");
                window.location.href = "/login";
            });

            modalFooter.appendChild(loginFooterButton);
        }
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        modalContent.appendChild(modalFooter);
        modalDialog.appendChild(modalContent);
        modalDiv.appendChild(modalDialog);

        // Aggiungi il modale al documento
        document.body.appendChild(modalDiv);
    } else {
        document.getElementById('modal-body').textContent = message;
    }

    // Mostra il modale utilizzando un'istanza di Bootstrap Modal
    const modalInstance = new bootstrap.Modal(modalDiv);
    modalInstance.show();
}

/**
 * Shows the modal with the specified message.
 * @param message - The message to display in the modal.
 */
export function showModal(message) {
    createAndShowModal(message);
}

/**
 * Shows the modal with a login message.
 * @param message - The message to display in the modal.
 */
export function showModalLogin(message) {
    createAndShowModal(message, true);
}