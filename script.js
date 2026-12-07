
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


// ABOUT ME IMAGE
// Keep the image straight at 0 degrees.
// No scroll rotation is applied.

const aboutImage = document.querySelector(".about-me img");

if (aboutImage) {
    aboutImage.style.transform = "none";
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


// MULTICOLOUR ANIMATED BACKGROUND
// Colours follow the mouse, move around it and fade away
// when the mouse stops moving.

const cursorGlowEnabled = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (cursorGlowEnabled && !reducedMotion) {

    // Create the canvas
    const colourCanvas = document.createElement("canvas");

    colourCanvas.id = "ambient-colour-canvas";

    // Insert it behind the website content
    body.insertBefore(colourCanvas, body.firstChild);

    const ctx = colourCanvas.getContext("2d");

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;

    let mouseX = canvasWidth / 2;
    let mouseY = canvasHeight / 2;

    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    let activity = 0;
    let lastMovementTime = 0;
    let lastFrameTime = 0;
    let animationFrame = null;

    // Six bright colours
    const colourBlobs = [
        {
            colour: "255, 0, 128",
            angle: 0,
            distance: 100,
            radius: 260
        },
        {
            colour: "0, 190, 255",
            angle: 1.05,
            distance: 120,
            radius: 280
        },
        {
            colour: "150, 0, 255",
            angle: 2.1,
            distance: 90,
            radius: 250
        },
        {
            colour: "255, 125, 0",
            angle: 3.15,
            distance: 115,
            radius: 250
        },
        {
            colour: "0, 255, 170",
            angle: 4.2,
            distance: 100,
            radius: 260
        },
        {
            colour: "255, 220, 0",
            angle: 5.25,
            distance: 130,
            radius: 230
        }
    ];

    // Set canvas size
    function resizeColourCanvas() {

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvasWidth = window.innerWidth;
        canvasHeight = window.innerHeight;

        colourCanvas.width = canvasWidth * pixelRatio;
        colourCanvas.height = canvasHeight * pixelRatio;

        colourCanvas.style.width = canvasWidth + "px";
        colourCanvas.style.height = canvasHeight + "px";

        ctx.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );

    }

    resizeColourCanvas();

    window.addEventListener("resize", resizeColourCanvas);


    // Start the animation when the mouse moves
    function startColourAnimation() {

        if (!animationFrame) {
            lastFrameTime = 0;
            animationFrame = requestAnimationFrame(animateColours);
        }

    }


    // Track mouse movement
    document.addEventListener("pointermove", function (event) {

        if (event.pointerType !== "mouse") {
            return;
        }

        targetMouseX = event.clientX;
        targetMouseY = event.clientY;

        // Bring the colours back when the mouse moves
        activity = 1;

        lastMovementTime = performance.now();

        startColourAnimation();

    });


    // Draw the moving colours
    function animateColours(timestamp) {

        if (!lastFrameTime) {
            lastFrameTime = timestamp;
        }

        const deltaTime = Math.min(
            timestamp - lastFrameTime,
            50
        );

        lastFrameTime = timestamp;

        // Slowly reduce activity when the mouse stops
        if (timestamp - lastMovementTime > 50) {

            activity *= Math.pow(
                0.988,
                deltaTime / 16.67
            );

        }

        // Smoothly follow the mouse position
        const followSpeed = 0.12 * activity;

        mouseX += (targetMouseX - mouseX) * followSpeed;
        mouseY += (targetMouseY - mouseY) * followSpeed;

        // Clear the previous frame
        ctx.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );

        // Stop drawing when the colours have disappeared
        if (activity < 0.004) {

            activity = 0;

            ctx.clearRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );

            animationFrame = null;

            return;

        }

        // The colours move more slowly as activity fades
        const movementSpeed = activity;

        colourBlobs.forEach(function (blob, i) {

            const orbitAngle =
                blob.angle +
                timestamp * 0.00035 * movementSpeed;

            const wobble =
                Math.sin(
                    timestamp * 0.0007 * movementSpeed + i
                ) * 35;

            const x =
                mouseX +
                Math.cos(orbitAngle) * (blob.distance + wobble);

            const y =
                mouseY +
                Math.sin(orbitAngle) * (blob.distance + wobble);

            const gradient = ctx.createRadialGradient(
                x,
                y,
                0,
                x,
                y,
                blob.radius
            );

            gradient.addColorStop(
                0,
                `rgba(${blob.colour}, ${0.55 * activity})`
            );

            gradient.addColorStop(
                0.35,
                `rgba(${blob.colour}, ${0.28 * activity})`
            );

            gradient.addColorStop(
                0.7,
                `rgba(${blob.colour}, ${0.09 * activity})`
            );

            gradient.addColorStop(
                1,
                `rgba(${blob.colour}, 0)`
            );

            ctx.fillStyle = gradient;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                blob.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        // Continue until the colours have faded away
        animationFrame = requestAnimationFrame(animateColours);

    }

}
