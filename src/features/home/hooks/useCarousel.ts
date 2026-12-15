/**
 * useCarousel.js
 * ---------------------------------------------------------------
 * PURPOSE: Slide index + next/prev/goTo + auto-play for any carousel.
 *
 * USAGE
 *   const { index, next, prev, goTo, pause, resume } = useCarousel(3);
 *
 * OPTIONS
 *  - interval : ms between auto slides (default 6000)
 *  - autoPlay : false to disable auto-play
 *
 * Auto-play stops while paused (call pause() on mouse enter, resume() on leave).
 * ---------------------------------------------------------------
 */
import { useCallback, useEffect, useState } from "react";

export function useCarousel(length, { interval = 6000, autoPlay = true } = {}) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    const next = useCallback(() => setIndex((i) => (i + 1) % length), [length]);
    const prev = useCallback(() => setIndex((i) => (i - 1 + length) % length), [length]);
    const goTo = useCallback((i) => setIndex(i), []);
    const pause = useCallback(() => setPaused(true), []);
    const resume = useCallback(() => setPaused(false), []);

    useEffect(() => {
        if (!autoPlay || paused || length < 2) return undefined;
        const timer = setInterval(next, interval);
        return () => clearInterval(timer); // cleanup on unmount / change
    }, [autoPlay, paused, length, interval, next]);

    return { index, next, prev, goTo, pause, resume };
}