import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Open/closed state of the sidebar drawer (small screens only).
 *
 * Handles the details for you:
 *  - closes when the user navigates to another page
 *  - closes on the Escape key
 *  - locks the page scroll behind the drawer while it's open
 *  - closes if the window is resized up to desktop width
 *
 * @returns {{ isOpen: boolean, open: () => void, close: () => void }}
 */
export function useMobileSidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    // Close after navigating (tapping a menu item changes the URL)
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // While open: Escape closes it, and the page behind it can't scroll
    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    // Reset when the screen becomes desktop-sized (must match theme.css)
    useEffect(() => {
        const query = window.matchMedia("(min-width: 1024px)");
        const onChange = (e) => {
            if (e.matches) setIsOpen(false);
        };
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, []);

    return { isOpen, open, close };
}