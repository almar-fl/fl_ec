/**
 * useModalBehavior.js
 * ---------------------------------------------------------------
 * PURPOSE: Behaviour every popup needs while it is open:
 *  - Esc closes it
 *  - the page behind cannot scroll
 *
 * USAGE: useModalBehavior(isOpen, onClose)
 * ---------------------------------------------------------------
 */
import { useEffect } from "react";

export function useModalBehavior(open, onClose) {
    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden"; // lock page scroll

        // Cleanup: restore everything when the popup closes
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose]);
}