import { gsap, ScrollTrigger } from "../gsap-setup.js";

/* ============================================
           Reveal helpers
   Shared by every page module so the motion
   stays consistent: small offsets, short
   durations, power2.out, and each animation
   plays once.

   Nothing animates when the visitor has
   prefers-reduced-motion turned on.

   Links and buttons have a CSS `transition: 0.25s`
   on everything, which would fight GSAP, so it is
   switched off while an element animates and the
   inline styles are cleared when it finishes.
============================================ */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const CLEAR = "transition,transform,opacity";

export function motionOK() {
    return !reduceMotion.matches;
}

function getEls(targets) {
    return gsap.utils.toArray(targets);
}

/* ============================================
    intro — plays on page load (heroes)
============================================ */
export function intro(targets, vars = {}) {
    if (!motionOK()) return;
    const els = getEls(targets);
    if (!els.length) return;

    gsap.set(els, { transition: "none" });

    return gsap.from(els, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: CLEAR,
        ...vars,
    });
}

/* ============================================
    reveal — a group that fades up together
    when its trigger scrolls into view
============================================ */
export function reveal(targets, vars = {}) {
    if (!motionOK()) return;
    const els = getEls(targets);
    if (!els.length) return;

    const { trigger = els[0], start = "top 85%", ...tween } = vars;

    gsap.set(els, { transition: "none" });

    return gsap.from(els, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: CLEAR,
        ...tween,
        scrollTrigger: {
            trigger,
            start,
            once: true,
            // markers: true,
        },
    });
}

/* ============================================
    revealBatch — for grids and lists. Items
    that enter the viewport together stagger
    in together (row by row on a grid).
============================================ */
export function revealBatch(targets, vars = {}) {
    if (!motionOK()) return;
    const els = getEls(targets);
    if (!els.length) return;

    const { start = "top 88%", y = 30, ...tween } = vars;

    gsap.set(els, { transition: "none", opacity: 0, y });

    ScrollTrigger.batch(els, {
        start,
        once: true,
        onEnter: (batch) =>
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: "power2.out",
                overwrite: true,
                clearProps: CLEAR,
                ...tween,
            }),
    });
}

/* ============================================
    countUp — counts a stat like "500+" or
    "100%" up from 0 when it scrolls into view.
    Screen readers get the final value.
============================================ */
export function countUp(targets, vars = {}) {
    if (!motionOK()) return;

    getEls(targets).forEach((el) => {
        const match = el.textContent.trim().match(/^(\D*)(\d+)(.*)$/);
        if (!match) return;

        const [finalText, prefix, number, suffix] = match;
        const counter = { value: 0 };

        el.setAttribute("aria-label", finalText);
        el.textContent = prefix + "0" + suffix;

        gsap.to(counter, {
            value: parseInt(number, 10),
            duration: 1.4,
            ease: "power1.out",
            ...vars,
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
            },
            onUpdate: () => {
                el.textContent = prefix + Math.round(counter.value) + suffix;
            },
            onComplete: () => {
                el.textContent = finalText;
            },
        });
    });
}
