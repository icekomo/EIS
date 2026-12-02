import { reveal, revealBatch } from "./reveal.js";

/* ============================================
           Contact page (contact.html)
   Named contact-page.js because contact.js is
   the old overlay module.
============================================ */
export function initContactPage() {
    revealBatch("#contact-left .contact-content", { stagger: 0.12 });
    reveal("#contact-right", { y: 40, delay: 0.15 });
}
