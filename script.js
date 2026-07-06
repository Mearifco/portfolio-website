// Back to Top button and Header shadow on scroll
const topBtn = document.querySelector(".back-to-top");
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    // Back to top button visibility
    if (window.scrollY > 300) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

    // Floating header styled on scroll
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Mobile menu toggle
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Mobile navigation links auto-close drawer when clicked
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(item => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ScrollSpy: highlight navbar links on section scroll
const sections = document.querySelectorAll("section");
const navLinksArray = document.querySelectorAll(".nav-links a");

const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -55% 0px", // Focus observation zone in the middle of viewport
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinksArray.forEach(link => {
                if (link.getAttribute("href") === `#${id}`) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Typewriter Effect
const words = ["Full Stack Web Developer", "Visual Designer", "Tech Learner"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedTextSpan = document.querySelector(".typed-text");

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }
    
    if (typedTextSpan) {
        typedTextSpan.textContent = currentWord.substring(0, charIndex);
    }

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 1500; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if (typedTextSpan) {
        setTimeout(typeEffect, 1000);
    }
});

// Contact Form submission intercept & toast notification
const contactForm = document.querySelector(".contact-form");
const toast = document.getElementById("toast");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent default page refresh submission
        
        // Show success notification
        if (toast) {
            toast.classList.add("show");
            setTimeout(() => {
                toast.classList.remove("show");
            }, 4000);
        }
        
        contactForm.reset(); // Clear input fields
    });
}

// Theme Toggle Logic
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

if (themeToggle && themeIcon) {
    // Check local storage for theme preference, default to light mode (original pink theme)
    const storedTheme = localStorage.getItem("theme");
    
    if (storedTheme === "dark") {
        document.body.classList.remove("light-mode");
        themeIcon.className = "fa-solid fa-sun"; // Show sun icon to switch back to light mode
    } else {
        // Default is light (pink) mode
        document.body.classList.add("light-mode");
        themeIcon.className = "fa-solid fa-moon"; // Show moon icon to switch to dark mode
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        
        let theme = "dark";
        if (document.body.classList.contains("light-mode")) {
            theme = "light";
            themeIcon.className = "fa-solid fa-moon"; // Show moon icon in light mode
        } else {
            themeIcon.className = "fa-solid fa-sun"; // Show sun icon in dark mode
        }
        localStorage.setItem("theme", theme);
    });
}