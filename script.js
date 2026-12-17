// Project Details
const projects = [
    {
        name: "Digital Clock",
        description: "A digital clock displaying current time in hours, minutes and seconds.",
        link: "https://chaudhary-ruchi.github.io/Digital-Clock/"
    },
    {
        name: "Stone Paper Scissors",
        description: "An interactive game built using JavaScript.",
        link: "https://chaudhary-ruchi.github.io/Stone-Paper-Scissors-Game/"
    },
    {
        name: "Weather App",
        description: "A weather application for exploring weather information.",
        link: "https://chaudhary-ruchi.github.io/Weather-App/"
    },
    {
        name: "Tic Tac Toe",
        description: "A classic two-player game built with JavaScript.",
        link: "https://chaudhary-ruchi.github.io/Tic-Tac-Toe-Game/"
    },
    {
        name: "Age Calculator",
        description: "Calculate age using date of birth.",
        link: "https://chaudhary-ruchi.github.io/Age-Calculator/"
    },
    {
        name: "Tip Calculator",
        description: "Calculate tips and split bills easily.",
        link: "https://chaudhary-ruchi.github.io/Tip-Calculator/"
    },
    {
        name: "Calculator App",
        description: "A simple calculator for mathematical operations.",
        link: "https://chaudhary-ruchi.github.io/Calculator-App/"
    }
];

// Display Projects
const projectList = document.getElementById("project-list");

projects.forEach((project, index) => {
    const card = document.createElement("article");

    card.className = "project-card reveal";

    card.innerHTML = `
        <span class="project-number">PROJECT 0${index + 1}</span>
        <h3>${project.name}</h3>
        <p>${project.description}</p>

        <div class="project-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
        </div>

        <a class="project-link"
           href="${project.link}"
           target="_blank"
           rel="noopener noreferrer">
           View Live Project ↗
        </a>
    `;

    projectList.appendChild(card);
});

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Typing Animation
const words = [
    "Full Stack Developer",
    "Web Developer",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1300;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Scroll Reveal Animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();
