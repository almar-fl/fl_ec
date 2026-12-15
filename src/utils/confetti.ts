/**
 * confetti.js
 * ---------------------------------------------------------------
 * PURPOSE: Pops confetti from the top edge of an element and spreads it
 * over the whole screen, ABOVE everything (including popups), because
 * canvas-confetti draws on its own full-screen canvas.
 *
 * USAGE: burstConfetti(elementRef.current)
 *
 * TO CHANGE X, EDIT Y
 *  - Colors          -> COLORS
 *  - Amount / spread -> particleCount / spread in the three bursts
 *  - How high it flies -> startVelocity
 *  - Layer           -> zIndex (must be higher than the Modal's z-[100])
 * Automatically off for users who enabled "reduce motion".
 * ---------------------------------------------------------------
 */
import confetti from "canvas-confetti";

const COLORS = ["#f472b6", "#facc15", "#60a5fa", "#4ade80", "#a78bfa", "#fb923c"];

export function burstConfetti(element) {
    if (!element) return;

    // Start point: horizontal center, top edge of the element (0..1 of the screen)
    const rect = element.getBoundingClientRect();
    const origin = {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + 4) / window.innerHeight,
    };

    const base = {
        origin,
        colors: COLORS,
        zIndex: 300,
        ticks: 240,
        gravity: 0.9,
        disableForReducedMotion: true,
    };

    confetti({ ...base, particleCount: 60, angle: 90, spread: 70, startVelocity: 48 });
    confetti({ ...base, particleCount: 40, angle: 60, spread: 80, startVelocity: 38 });
    confetti({ ...base, particleCount: 40, angle: 120, spread: 80, startVelocity: 38 });
}