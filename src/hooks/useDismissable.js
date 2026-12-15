import { useEffect } from "react";

/**
 * Closes a popup (dropdown, panel) when the user clicks outside of it or
 * presses Escape. Same idea as the Escape handling in useMobileSidebar.
 *
 * @param {Object} options
 * @param {React.RefObject} options.ref - wrapper that contains BOTH the
 *        trigger button and the popup (clicks inside it don't close it)
 * @param {boolean} options.isOpen - listeners are only active while open
 * @param {() => void} options.onClose - called to close the popup
 */
export function useDismissable({ ref, isOpen, onClose }) {
    useEffect(() => {
        if (!isOpen) return;

        const onPointerDown = (e) => {
            if (ref.current && !ref.current.contains(e.target)) onClose();
        };
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [ref, isOpen, onClose]);
}