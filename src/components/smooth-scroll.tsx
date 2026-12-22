"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Défilement fluide à la souris sur ordinateur. Désactivé sur écran tactile
// et quand le système demande de réduire les animations.
export default function SmoothScroll() {
    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
        if (reduceMotion || coarsePointer) return;

        const lenis = new Lenis({
            autoRaf: true,
            duration: 1.1,
            anchors: { offset: -88 },
        });
        return () => lenis.destroy();
    }, []);

    return null;
}
