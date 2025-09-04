import { sectionsData } from "../data-structures/sections-data.js";
import { getNavLinkStructure } from "../utils/structures.js";

const navLinksContainer = document.querySelectorAll(".nav-links");
const navLinks = document.querySelectorAll("nav .nav-links a");
const menu = document.querySelector(".menu");
const closeMenuButton = document.querySelector(".close-menu");
const openMenuButtons = document.querySelectorAll(".open-menu");
const nav = document.querySelector("nav");
const homeNavigation = document.querySelector("#home .navigation");
const scrollUp = document.querySelector(".scroll-up");
const sections = document.querySelectorAll("section");

export const setupNavigation = () => {
    sectionsData.forEach((section, index) => {
        const className = index === 0 ? "active" : "";
        navLinksContainer.forEach((container) => {
            const navLink = getNavLinkStructure(section, className);
            container.appendChild(navLink);
        });
    });

    navLinks.forEach((link) =>
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        })
    );

    openMenuButtons.forEach((button) =>
        button.addEventListener("click", () => {
            menu.classList.add("active");
        })
    );

    closeMenuButton.addEventListener("click", () => {
        menu.classList.remove("active");
    });

    window.addEventListener("scroll", () => {
        revealNavbar();
        revealScrollToTop();
        highlightCurrentSection();
    });
};

const revealNavbar = () => {
    const { bottom } = homeNavigation.getBoundingClientRect();

    const isNavbarActive = bottom < 0;
    nav.classList.toggle("active", isNavbarActive);
};

const revealScrollToTop = () => {
    const isScrollToTopActive = window.scrollY >= 350;
    scrollUp.classList.toggle("active", isScrollToTopActive);
};

const highlightCurrentSection = () => {
    sections.forEach((section) => {
        const id = section.id;

        const { top, bottom } = section.getBoundingClientRect();
        const midpoint = window.innerHeight / 2;
        const isActive = midpoint > top && midpoint <= bottom;

        const navLinks = document.querySelectorAll(
            `.nav-links a[href*="${id}"]`
        );

        navLinks.forEach((link) => {
            link.classList.toggle("active", isActive);
        });
    });
};
