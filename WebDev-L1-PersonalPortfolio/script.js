// Dynamic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Active Navigation Highlighting
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const header = document.querySelector("header");

function updateNavigation() {
    let current = "home";

    sections.forEach(function (section) {
        if (window.scrollY >=
            section.offsetTop - header.offsetHeight - 100) {
            current = section.id;
        }
    });

    if (window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5) {
        current = "contact";
    }

    navLinks.forEach(function (link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", updateNavigation);

// Adjust Navigation Scroll Spacing
function adjustSpacing() {
    document.documentElement.style.scrollPaddingTop =
        (header.offsetHeight + 20) + "px";
}

window.addEventListener("resize", adjustSpacing);

adjustSpacing();
updateNavigation();

// Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("navLinks");

function setMenu(open) {
    mobileNav.classList.toggle("show", open);

    menuToggle.setAttribute("aria-expanded", open);

    menuToggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    adjustSpacing();
}

menuToggle.addEventListener("click", function () {
    setMenu(!mobileNav.classList.contains("show"));
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});