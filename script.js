
const titles = [
    "Software Developer",
    "Software Engineer",
    "UI/UX Designer",
    "Data Analyst"
];

let index = 0;
let charIndex = titles[0].length;

const speed = 150;
const element = document.getElementById("dynamic-title");

// Display the first title immediately
element.textContent = titles[0];

function type() {
    if (charIndex < titles[index].length) {
        element.textContent += titles[index].charAt(charIndex);
        charIndex++;
        setTimeout(type, speed);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        element.textContent = titles[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, speed / 2);
    } else {
        index = (index + 1) % titles.length;
        setTimeout(type, 500);
    }
}

// Start typing animation
setTimeout(erase, 2000);


// DARK MODE FUNCTIONALITY

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    body.setAttribute("data-theme", savedTheme);
    themeToggle.textContent =
        savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    if (body.getAttribute("data-theme") === "dark") {
        body.setAttribute("data-theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    } else {
        body.setAttribute("data-theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    }
});


// CONTACT FORM - EMAILJS

const EMAILJS_PUBLIC_KEY = "_BjE2npoZ_8_WZsX_";
const EMAILJS_SERVICE_ID = "service_8ph7d4h";
const EMAILJS_TEMPLATE_ID = "template_0bmsk1g";

// Initialize EmailJS
emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});

// Contact form
const contactForm = document.getElementById("contact-form");

// Create a message area
const formStatus = document.createElement("p");
formStatus.id = "form-status";
formStatus.setAttribute("role", "status");
contactForm.insertAdjacentElement("afterend", formStatus);

// Handle form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "";

    // Email template parameters
    const templateParams = {
        from_name: name,
        reply_to: email,
        message: message,
        to_email: "vuyorh10@gmail.com"
    };

    // Send email
    emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
    )
    .then(() => {
        formStatus.textContent =
            "Thank you! Your message has been sent successfully.";

        contactForm.reset();
    })
    .catch((error) => {
        console.error("Email sending error:", error);

        formStatus.textContent =
            "Sorry, your message could not be sent. Please try again.";
    })
    .finally(() => {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    });
});
