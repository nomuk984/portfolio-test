import { projects } from "../data-structures/projects-data.js";
import { getScreenSize } from "../utils/screen-size.js";
import { scrollReveal } from "../utils/scroll-reveal.js";
import {
    getFilterOptionStructure,
    getProjectStructure,
} from "../utils/structures.js";

const projectsContainer = document.querySelector(".projects-container");
const loadMoreButton = document.querySelector("#projects button");
const select = document.querySelector("#projects select");

let displayedProjects = [];
let filteredProjects = [...projects];
let initialProjects = getInitialProjects();
let projectsToLoad = getProjectsToLoad();
let currentCount = initialProjects;

export const setupProjects = () => {
    setupFilters();
    filterProjects("all");
    loadMoreButton.addEventListener("click", loadMoreProjects);
    window.addEventListener("resize", handleResize);
    animations();
};

const renderProjects = () => {
    projectsContainer.innerHTML = "";

    displayedProjects.forEach((project) => {
        const projectStructure = getProjectStructure(project);
        projectsContainer.appendChild(projectStructure);
    });

    const displayLoadMoreButton =
        displayedProjects.length < filteredProjects.length;

    loadMoreButton.classList.toggle("active", displayLoadMoreButton);
};

const loadMoreProjects = () => {
    const loadedProjects = filteredProjects.slice(
        currentCount,
        currentCount + projectsToLoad
    );
    displayedProjects = [...displayedProjects, ...loadedProjects];
    currentCount += projectsToLoad;
    renderProjects();
};

const filterProjects = (category) => {
    if (category === "all") {
        filteredProjects = projects;
    } else {
        filteredProjects = projects.filter(
            (project) => project.category === category
        );
    }
    initialProjects = getInitialProjects();
    projectsToLoad = getProjectsToLoad();
    displayedProjects = filteredProjects.slice(0, initialProjects);
    currentCount = initialProjects;
    renderProjects();
};

const setupFilters = () => {
    const uniqueCategories = new Set(
        projects.map((project) => project.category)
    );
    const categories = ["all", ...uniqueCategories];

    categories.forEach((category) => {
        const filterOption = getFilterOptionStructure(category);
        select.appendChild(filterOption);
    });

    select.addEventListener("change", (event) => {
        filterProjects(event.target.value);
    });
};

const handleResize = () => {
    initialProjects = getInitialProjects();
    projectsToLoad = getProjectsToLoad();
};

function getInitialProjects() {
    const screenSize = getScreenSize();

    if (screenSize === "desktop") {
        return 6;
    }

    if (screenSize === "tablet") {
        return 4;
    }

    return 3;
}

function getProjectsToLoad() {
    const screenSize = getScreenSize();

    if (screenSize === "desktop") {
        return 3;
    }

    if (screenSize === "tablet") {
        return 2;
    }

    return 1;
}

const animations = () => {
    scrollReveal.reveal("#projects .header", {
        origin: "top",
        delay: 300,
    });
    scrollReveal.reveal(".projects-container", {
        origin: "bottom",
        delay: 400,
    });
    scrollReveal.reveal("#projects button", {
        origin: "bottom",
        delay: 500,
    });
};
