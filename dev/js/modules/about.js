import { reveal, revealBatch, countUp } from "./reveal.js";

/* ============================================
           About (about.html)
   Hero intro + title blocks live in
   global-animations.js.
============================================ */
export function initAbout() {
    /* ---------- Our story ---------- */
    reveal("#about-content-left > :not([id='title-block'])", {
        trigger: "#about-content-left",
    });
    reveal("#about-content-right", { y: 40, duration: 0.9 });
    countUp("#about-stats h4");

    /* ---------- Core values ---------- */
    revealBatch("#about-values-content > ul > li", { stagger: 0.15 });

    /* ---------- Leadership ---------- */
    revealBatch("#about-expert-content > ul > li");
}
