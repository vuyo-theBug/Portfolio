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


// ABOUT ME IMAGE - SUBTLE SCROLL-BASED TILT
// The image is at 0 degrees when the About section is not being viewed.

const aboutSection = document.getElementById("about");
const aboutImage = document.querySelector(".about-me img");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function updateAboutImageTilt() {

    if (!aboutSection || !aboutImage) return;

    if (prefersReducedMotion) {
        aboutImage.style.transform = "perspective(900px) rotateY(0deg)";
        return;
    }

    const rect = aboutSection.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const isVisible = rect.bottom > 0 && rect.top < viewportHeight;

    if (!isVisible) {
        aboutImage.style.transform = "perspective(900px) rotateY(0deg)";
        return;
    }

    const progress = Math.max(
        0,
        Math.min(
            1,
            (viewportHeight - rect.top) / (viewportHeight + rect.height)
        )
    );

    const rotation = -8 + (progress * 16);

    aboutImage.style.transform =
        `perspective(900px) rotateY(${rotation}deg)`;
}

if (aboutImage && aboutSection) {

    window.addEventListener(
        "scroll",
        updateAboutImageTilt,
        { passive: true }
    );

    window.addEventListener("resize", updateAboutImageTilt);

    updateAboutImageTilt();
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


// LOCAL FLOWING LIQUID-SMOKE EFFECT - SKILLS AND PROJECTS ONLY
// Smoke is drawn behind the cards. The cards remain solid and opaque.
// It follows mouse movement, then slowly drifts and fades when movement stops.

const smokeCanvases = [];

const smokeAreas = [
    document.querySelector(".skills-grid"),
    document.querySelector(".projects-animation-area")
].filter(Boolean);

const canUseMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (canUseMouse && !prefersReducedMotion) {

    smokeAreas.forEach(function (area) {

        const canvas = document.createElement("canvas");

        canvas.className = "liquid-smoke-canvas";
        canvas.setAttribute("aria-hidden", "true");

        area.appendChild(canvas);

        const context = canvas.getContext("2d");
        const particles = [];

        let width = 0;
        let height = 0;
        let pixelRatio = 1;
        let animationFrame = null;
        let lastPointer = null;
        let hue = 285;
        let lastTime = 0;


        // Resize the canvas to fit its area
        function resizeCanvas() {

            const bounds = area.getBoundingClientRect();

            pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

            width = Math.max(1, bounds.width);
            height = Math.max(1, bounds.height);

            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);

            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            context.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );
        }

        resizeCanvas();

        window.addEventListener("resize", resizeCanvas);


        // Create new smoke particles
        function addSmoke(x, y, directionX, directionY) {

            const speed = Math.hypot(directionX, directionY);
            const direction = Math.atan2(directionY, directionX);

            const count = Math.min(
                8,
                3 + Math.floor(speed / 5)
            );

            for (let i = 0; i < count; i++) {

                const spread = (Math.random() - 0.5) * 1.9;
                const angle = direction + spread + Math.PI;
                const force = 0.35 + Math.random() * 1.15;
                const life = 1.8 + Math.random() * 1.5;

                particles.push({

                    x: x + (Math.random() - 0.5) * 18,
                    y: y + (Math.random() - 0.5) * 18,

                    vx:
                        Math.cos(angle) * force +
                        (Math.random() - 0.5) * 0.8,

                    vy:
                        Math.sin(angle) * force -
                        0.25 +
                        (Math.random() - 0.5) * 0.8,

                    age: 0,
                    life: life,

                    size: 18 + Math.random() * 30,

                    stretch: 1.2 + Math.random() * 1.8,

                    angle: Math.random() * Math.PI * 2,

                    spin: (Math.random() - 0.5) * 0.018,

                    wave: Math.random() * Math.PI * 2,

                    hue: hue

                });

                hue = (hue + 17 + Math.random() * 13) % 360;

            }

            // Prevent the particle list from growing without limit
            if (particles.length > 180) {

                particles.splice(
                    0,
                    particles.length - 180
                );

            }

        }


        // Draw a soft, colourful smoke particle
        function drawSmoke(particle, delta) {

            const progress = particle.age / particle.life;

            const fadeIn = Math.min(1, progress * 5);
            const fadeOut = Math.pow(1 - progress, 1.35);

            const alpha = fadeIn * fadeOut * 0.34;

            const size = particle.size * (0.65 + progress * 1.15);

            particle.wave += delta * 0.0012;
            particle.angle += particle.spin * delta;

            const driftX = Math.sin(particle.wave) * size * 0.18;
            const driftY = Math.cos(particle.wave * 0.8) * size * 0.12;

            const x = particle.x + driftX;
            const y = particle.y + driftY;

            context.save();

            context.translate(x, y);
            context.rotate(particle.angle);

            context.globalAlpha = alpha;
            context.filter = "blur(10px)";

            // Several overlapping soft plumes create a wispy smoke edge
            for (let layer = 0; layer < 3; layer++) {

                const offset = (layer - 1) * size * 0.22;

                const radiusX =
                    size * particle.stretch * (0.72 + layer * 0.12);

                const radiusY =
                    size * (0.58 + layer * 0.12);

                const gradient = context.createRadialGradient(
                    offset,
                    -offset * 0.25,
                    1,
                    offset,
                    -offset * 0.25,
                    radiusX
                );

                gradient.addColorStop(
                    0,
                    `hsla(${particle.hue + layer * 9}, 96%, 66%, 0.72)`
                );

                gradient.addColorStop(
                    0.34,
                    `hsla(${particle.hue + 22 + layer * 7}, 95%, 62%, 0.34)`
                );

                gradient.addColorStop(
                    0.72,
                    `hsla(${particle.hue + 48}, 90%, 60%, 0.10)`
                );

                gradient.addColorStop(
                    1,
                    `hsla(${particle.hue + 48}, 90%, 60%, 0)`
                );

                context.fillStyle = gradient;

                context.beginPath();

                context.ellipse(
                    offset,
                    -offset * 0.25,
                    radiusX,
                    radiusY,
                    0,
                    0,
                    Math.PI * 2
                );

                context.fill();

            }

            context.restore();

        }


        // Animate the smoke particles
        function animate(timestamp) {

            if (!lastTime) lastTime = timestamp;

            const delta = Math.min(timestamp - lastTime, 40);

            lastTime = timestamp;

            context.clearRect(0, 0, width, height);

            for (let i = particles.length - 1; i >= 0; i--) {

                const particle = particles[i];

                particle.age += delta / 1000;

                if (particle.age >= particle.life) {

                    particles.splice(i, 1);

                    continue;

                }

                const progress = particle.age / particle.life;

                const curl =
                    Math.sin(particle.wave + progress * 4) * 0.018;

                particle.vx += -particle.vy * curl;
                particle.vy += particle.vx * curl;

                particle.x += particle.vx * delta * 0.055;
                particle.y += particle.vy * delta * 0.055;

                particle.vx *= 0.997;
                particle.vy *= 0.997;

                drawSmoke(particle, delta);

            }

            if (particles.length > 0) {

                animationFrame = requestAnimationFrame(animate);

            } else {

                context.clearRect(0, 0, width, height);

                animationFrame = null;
                lastTime = 0;

            }

        }


        // Start the animation when particles are available
        function startAnimation() {

            if (!animationFrame && particles.length > 0) {

                lastTime = 0;

                animationFrame = requestAnimationFrame(animate);

            }

        }


        // Create smoke when the mouse moves over the area
        area.addEventListener("pointermove", function (event) {

            if (event.pointerType && event.pointerType !== "mouse") {
                return;
            }

            const bounds = area.getBoundingClientRect();

            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;

            if (lastPointer) {

                const dx = x - lastPointer.x;
                const dy = y - lastPointer.y;

                const distance = Math.hypot(dx, dy);

                if (distance > 2) {

                    addSmoke(x, y, dx, dy);

                    startAnimation();

                }

            }

            lastPointer = {
                x: x,
                y: y
            };

        });


        // Stop tracking when the mouse leaves the area
        area.addEventListener("pointerleave", function () {

            lastPointer = null;

        });


        smokeCanvases.push(canvas);

    });

}