import { initBurger } from "./modules/burger.js";
import { initHeader } from "./modules/header.js";
import { initProjectsList } from "./modules/projects-list.js";
import { initProjectDetail } from "./modules/project-detail.js";
import { ScrollTrigger } from "./gsap-setup.js";
import { initGlobalAnimations } from "./modules/global-animations.js";
import { initHome } from "./modules/home.js";
import { initAbout } from "./modules/about.js";
import { initServices } from "./modules/services.js";
import { initContactPage } from "./modules/contact-page.js";
// import { initCardflip } from "./modules/card-flip.js";
// import { initContact } from "./modules/contact.js";
// import { initSlideshow } from "./modules/slideshow.js";
// import { initBioModal } from "./modules/bio-modal.js";
// import { initGetStarted } from "./modules/get-started.js";
// import { initScrollTrigger } from "./modules/scrollTrigger.js";
// import { initHomeTitles } from "./modules/home-titles.js";

document.addEventListener("DOMContentLoaded", () => {
    initBurger();
    initHeader();
    initGlobalAnimations();

    // Page guards — only run on the page that has the matching markup,
    // same as this file conditionally wiring up any other page module.
    if (document.getElementById("project-container")) {
        initProjectsList();
    }

    if (document.getElementById("project-detail-hero")) {
        initProjectDetail();
    }

    if (document.getElementById("index-hero")) {
        initHome();
    }

    if (document.getElementById("about-hero")) {
        initAbout();
    }

    if (document.getElementById("services-hero")) {
        initServices();
    }

    if (document.getElementById("contact-container")) {
        initContactPage();
    }
});

/* ============================================
    Recalculate trigger positions once fonts
    and images have settled
============================================ */
window.addEventListener("load", () => {
    ScrollTrigger.refresh();

    /* ScrollTrigger's refresh cancels the browser's jump to a
       #hash (e.g. services.html#insulation-covers from the home
       page cards), so scroll to the target once layout settles. */
    if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
    }
});
