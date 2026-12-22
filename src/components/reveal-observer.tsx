"use client";

import { useEffect } from "react";

// Active les apparitions au défilement. Ce qui est déjà à l'écran reste affiché ;
// le reste est masqué puis révélé à son arrivée. Sans JavaScript, ou si le système
// demande moins d'animations, rien n'est jamais masqué.
export default function RevealObserver() {
    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion || !("IntersectionObserver" in window)) return;

        const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        const viewportHeight = window.innerHeight;
        for (const block of blocks) {
            const box = block.getBoundingClientRect();
            if (box.top < viewportHeight && box.bottom > 0) block.dataset.shown = "";
        }
        document.documentElement.classList.add("motion-ok");

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    (entry.target as HTMLElement).dataset.shown = "";
                    observer.unobserve(entry.target);
                }
            },
            { rootMargin: "0px 0px -8% 0px" },
        );
        for (const block of blocks) {
            if (!("shown" in block.dataset)) observer.observe(block);
        }

        return () => {
            observer.disconnect();
            document.documentElement.classList.remove("motion-ok");
        };
    }, []);

    return null;
}
