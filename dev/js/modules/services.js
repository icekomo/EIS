import { reveal, revealBatch } from "./reveal.js";

/* ============================================
           Services (services.html)
   Hero intro + green band live in
   global-animations.js.
============================================ */
export function initServices() {
    /* ---------- Section titles (coatings + covers) ---------- */
    document.querySelectorAll(".services-section-title").forEach((title) => {
        reveal(title.children, { trigger: title });
    });

    /* ---------- Industrial coatings grid ---------- */
    revealBatch("#industrial-coatings .services-offerings-grid > li");

    /* ---------- Insulation covers ---------- */
    reveal(".covers-feature > *", { trigger: ".covers-feature" });
    revealBatch(".covers-benefits > li", { y: 20 });

    /* ---------- Certified excellence ---------- */
    reveal("#services-excellence-content > :not(ul)", {
        trigger: "#services-excellence-content",
    });
    revealBatch("#services-excellence-content > ul > li", { y: 20 });
}
