document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navlinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function ()  {
    const isOpen = navlinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";

});