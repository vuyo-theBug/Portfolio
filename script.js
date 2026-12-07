

// DYNAMIC JOB TITLE ANIMATION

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
if (element) {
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

    setTimeout(erase, 2000);
}


// DARK MODE FUNCTIONALITY

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    body.setAttribute("data-theme", savedTheme);

    if (themeToggle) {
        themeToggle.textContent =
            savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
}

// Toggle theme
if (themeToggle) {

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

}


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

if (contactForm) {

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

}


// ABOUT ME IMAGE - SCROLL-CONTROLLED HORIZONTAL ROTATION

const aboutSection = document.getElementById("about");
const aboutImage = document.querySelector(".about-me img");

if (aboutSection && aboutImage) {

    let currentRotation = 0;
    let previousScrollPosition = window.scrollY;
    let aboutIsVisible = false;

    function updateImageRotation() {
        aboutImage.style.transform =
            `perspective(900px) rotateY(${currentRotation}deg)`;
    }

    function resetImageRotation() {
        currentRotation = 0;
        updateImageRotation();
    }

    const aboutVisibilityObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting && !aboutIsVisible) {

                    currentRotation = 0;
                    previousScrollPosition = window.scrollY;
                    aboutIsVisible = true;

                    updateImageRotation();

                } else if (!entry.isIntersecting && aboutIsVisible) {

                    aboutIsVisible = false;
                    previousScrollPosition = window.scrollY;

                    resetImageRotation();

                }

            });

        },
        {
            threshold: 0.01
        }
    );

    aboutVisibilityObserver.observe(aboutSection);

    window.addEventListener("scroll", function () {

        const currentScrollPosition = window.scrollY;

        const scrollDifference =
            currentScrollPosition - previousScrollPosition;

        previousScrollPosition = currentScrollPosition;

        if (!aboutIsVisible) {
            return;
        }

        currentRotation += scrollDifference * 0.06;

        currentRotation = Math.max(
            -88,
            Math.min(88, currentRotation)
        );

        updateImageRotation();

    }, { passive: true });

    resetImageRotation();

}


// ABOUT ME TEXT - SLOWER TYPING EFFECT

const aboutTypingText =
    document.getElementById("about-typing-text");

if (aboutTypingText) {

    const originalText = aboutTypingText.textContent.trim();

    aboutTypingText.textContent = "";

    const letters = [];

    Array.from(originalText).forEach(function (character) {

        const letter = document.createElement("span");

        letter.textContent = character;

        aboutTypingText.appendChild(letter);

        letters.push(letter);

    });

    let letterIndex = 0;
    let typingStarted = false;

    function typeAboutText() {

        if (letterIndex < letters.length) {

            letters[letterIndex].classList.add("typed");

            letterIndex++;

            // Slower typing speed
            setTimeout(typeAboutText, 65);

        }

    }

    const aboutObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting && !typingStarted) {

                typingStarted = true;

                typeAboutText();

                aboutObserver.disconnect();

            }

        });

    }, {
        threshold: 0.3
    });

    aboutObserver.observe(aboutTypingText);

}


// COLOURFUL CURSOR GLOW

const cursorGlowEnabled = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (cursorGlowEnabled) {

    let mouseX = 0;
    let mouseY = 0;

    let glowVisible = false;

    // Elements where the glow should disappear
    const cardSelector = [
        ".project-card",
        ".skill",
        ".theme-toggle",
        "button",
        "input",
        "textarea",
        "a"
    ].join(",");

    // Update the glow position
    function moveCursorGlow(event) {

        mouseX = event.clientX;
        mouseY = event.clientY;

        body.style.setProperty("--glow-x", `${mouseX}px`);
        body.style.setProperty("--glow-y", `${mouseY}px`);

        // Check whether the cursor is over a card or interactive element
        const elementUnderMouse = document.elementFromPoint(
            mouseX,
            mouseY
        );

        const isOverCard = elementUnderMouse &&
            elementUnderMouse.closest(cardSelector);

        if (isOverCard) {

            // Slowly fade out when entering a card
            body.style.setProperty("--glow-opacity", "0");
            glowVisible = false;

        } else {

            // Slowly reveal the glow on the exposed background
            body.style.setProperty("--glow-opacity", "1");
            glowVisible = true;

        }

    }

    // Follow the mouse
    document.addEventListener("mousemove", moveCursorGlow);

    // Fade out when the mouse leaves the browser window
    document.addEventListener("mouseleave", function () {

        body.style.setProperty("--glow-opacity", "0");
        glowVisible = false;

    });

    // Restore the glow when the mouse returns
    document.addEventListener("mouseenter", function (event) {

        moveCursorGlow(event);

    });

}
