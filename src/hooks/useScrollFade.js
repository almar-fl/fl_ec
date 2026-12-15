import { useCallback, useEffect, useLayoutEffect, useState } from "react";

/**
 * Tells you whether a scrollable element has more content above / below
 * the visible area, so you can show "scroll for more" hints.
 *
 * @param {React.RefObject} ref - the scrollable element (overflow-y: auto)
 * @param {string} layoutKey - change this when the content height changes
 *        (e.g. a menu group opens/closes) to re-check
 * @returns {{ top: boolean, bottom: boolean }}
 *          top = content hidden above, bottom = content hidden below
 */
export function useScrollFade(ref, layoutKey = "") {
    const [fade, setFade] = useState({ top: false, bottom: false });

    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;

        // 2px tolerance avoids flicker from sub-pixel rounding
        const top = el.scrollTop > 2;
        const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 2;

        // Only re-render when something actually changed
        setFade((prev) =>
            prev.top === top && prev.bottom === bottom ? prev : { top, bottom }
        );
    }, [ref]);

    // Re-check when the content height changes
    useLayoutEffect(() => {
        update();
    }, [update, layoutKey]);

    // Re-check while scrolling and when the window is resized
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        el.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            el.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [ref, update]);

    return fade;
}