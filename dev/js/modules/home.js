import { reveal, revealBatch, countUp } from "./reveal.js";

/* ============================================
           Home (index.html)
   Hero intro + title blocks live in
   global-animations.js.
============================================ */
export function initHome() {
    /* ---------- Stats ---------- */
    revealBatch("#stats .stat-card");
    countUp("#stats .stat-card h2");

    /* ---------- Services cards ---------- */
    revealBatch("#services-cards .services-card", { stagger: 0.15 });

    /* ---------- Why choose EIS ---------- */
    reveal("#partner-content-right", { y: 40, duration: 0.9 });
    reveal("#partner-info");
    revealBatch(".partner-list-item", { y: 20 });

    /* ---------- Featured projects ---------- */
    revealBatch("#index-projects-galley > li", { stagger: 0.15 });

    /* ---------- Process ---------- */
    revealBatch("#process-container > ul > li");

    /* ---------- Quote ---------- */
    reveal("#quote-container .quote");
}
