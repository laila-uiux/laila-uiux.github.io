const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
}