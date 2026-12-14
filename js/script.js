
/* =========================
   1. MOBILE NAVIGATION
========================= */

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("show");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "Close Menu" : "☰ Menu";
    });
}

/* =========================
   2. CONTACT FORM FEEDBACK
========================= */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (contactForm.checkValidity()) {
            alert("Thank you for contacting Fairy Cake! Your message is ready.");
            contactForm.reset();
        } else {
            contactForm.reportValidity();
        }
    });
}
