const titles = ["Software Developer", "Software Engineer", "UI/UX Designer","Data Analyst"];
        let index = 0;
        let charIndex = 0;
        const speed = 150; // Typing speed in milliseconds
        const element = document.getElementById("dynamic-title");

        function type() {
            if (charIndex < titles[index].length) {
                element.textContent += titles[index].charAt(charIndex);
                charIndex++;
                setTimeout(type, speed);
            } else {
                setTimeout(erase, 2000); // Wait before erasing
            }
        }

        function erase() {
            if (charIndex > 0) {
                element.textContent = titles[index].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, speed / 2);
            } else {
                index = (index + 1) % titles.length; // Move to the next title
                setTimeout(type, 500); // Wait before typing the next title
            }
        }

        // Start the typing effect
        type();

const themeToggle = document.getElementById("theme-toggle");
        const body = document.body;

        // Check for saved theme in localStorage
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            body.setAttribute("data-theme", savedTheme);
            themeToggle.textContent = savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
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
