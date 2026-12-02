import { intro, reveal, revealBatch } from "./reveal.js";

/* ============================================
           Global animations
   Pieces that repeat across pages: the page
   hero intro, section title blocks, the green
   "Get Started" band and the footer.
============================================ */
export function initGlobalAnimations() {
    /* ---------- Page hero intro ---------- */
    // Only one of these exists on any given page
    intro([
        "#hero-content > *",            // home
        "#about-content > *",           // about
        "#services-content > *",        // services
        "#contact-hero-content > *",    // contact + projects
        "#p-header > *",                // privacy
        "#t-header > *",                // terms
    ].join(", "));

    /* ---------- Section title blocks ---------- */
    // #title-block is reused on several sections, so select by attribute
    document.querySelectorAll('[id="title-block"]').forEach((block) => {
        reveal(block.children, { trigger: block });
    });

    /* ---------- Green "Get Started" band ---------- */
    const start = document.getElementById("start-container");
    if (start) reveal(start.children, { trigger: start });

    /* ---------- Footer ---------- */
    revealBatch("#footer-top > *", { y: 20, start: "top 95%" });
}
