import { useEffect, useLayoutEffect, useState } from "react";

// Bar height as a share of the target row's height
const BAR_RATIO = 0.45;

/**
 * Measures the position of the menu row marked data-nav-id="<targetId>"
 * so a single bar element can slide to it.
 *
 * @param {React.RefObject} containerRef - the positioned (relative) nav element
 * @param {string | null} targetId - nav item id the bar should point at
 * @param {string} layoutKey - changes when rows move (e.g. a group opens/closes)
 * @returns {{ top: number, height: number, visible: boolean, animate: boolean }}
 *          `animate` stays false for the first paint so the bar doesn't
 *          fly in from the top when the page loads.
 */
export function useSlidingIndicator(containerRef, targetId, layoutKey = "") {
    const [position, setPosition] = useState({ top: 0, height: 0, visible: false });
    const [animate, setAnimate] = useState(false);

    // Measure before the browser paints, so there is no visible jump
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const measure = () => {
            const target = targetId
                ? container.querySelector(`[data-nav-id="${targetId}"]`)
                : null;

            // No target (e.g. unknown URL): fade the bar out but keep its position
            if (!target) {
                setPosition((prev) => ({ ...prev, visible: false }));
                return;
            }

            const height = Math.round(target.offsetHeight * BAR_RATIO);
            const top = target.offsetTop + (target.offsetHeight - height) / 2;
            setPosition({ top, height, visible: true });
        };

        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [containerRef, targetId, layoutKey]);

    // Turn the slide transition on only after the first position is painted
    useEffect(() => {
        if (position.visible && !animate) {
            const frame = requestAnimationFrame(() => setAnimate(true));
            return () => cancelAnimationFrame(frame);
        }
    }, [position.visible, animate]);

    return { ...position, animate };
}