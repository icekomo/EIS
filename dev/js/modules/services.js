import { reveal, revealBatch } from "./reveal.js";

/* ============================================
           Services (services.html)
   Hero intro + green band live in
   global-animations.js.
============================================ */
export function initServices() {
    /* ---------- Offerings grid ---------- */
    revealBatch("#services-offering-container > ul > li");

    /* ---------- Certified excellence ---------- */
    reveal("#services-excellence-content > :not(ul)", {
        trigger: "#services-excellence-content",
    });
    revealBatch("#services-excellence-content > ul > li", { y: 20 });
}
