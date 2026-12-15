/**
 * useExitTransition.js
 * ----------------------------------------------------------------------------
 * Keeps an element mounted for a short time after `open` turns false, so an
 * exit animation can play before it is removed.
 *
 * Usage:
 *   const { visible, closing } = useExitTransition(open);
 *   if (!visible) return null;
 *   <div className={closing ? "modal-pop-out" : "modal-pop"}>
 *
 * Returns
 *   visible   true while open AND during the exit animation
 *   closing   true only during the exit animation
 *
 * TO CHANGE X, EDIT Y
 *   - Exit speed -> EXIT_DURATION_MS below. It must match the 250ms of
 *     `modal-pop-out` and `fade-out` in style/theme.css.
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";

export const EXIT_DURATION_MS = 250;

export default function useExitTransition(open, duration = EXIT_DURATION_MS) {
    const [mounted, setMounted] = useState(open);

    useEffect(() => {
        if (open) {
            setMounted(true);
            return undefined;
        }
        const timer = setTimeout(() => setMounted(false), duration);
        return () => clearTimeout(timer);
    }, [open, duration]);

    return { visible: open || mounted, closing: !open && mounted };
}