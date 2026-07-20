const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
const navigationLinks = navigation.querySelectorAll("a");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Open and close the mobile navigation.
menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
});

// Close the mobile menu after clicking a navigation link.
navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("open");
    });
});

// Demonstrate form interaction without sending real email yet.
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const visitorName = nameInput.value.trim();

    formMessage.textContent =
        "Thank you, " + visitorName + "! Your message has been received.";

    contactForm.reset();
});