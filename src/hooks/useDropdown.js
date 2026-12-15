/**
 * useDropdown.js
 * ----------------------------------------------------------------------------
 * Open/closed state for a dropdown that closes when you click outside of it.
 *
 * Usage:
 *   const { open, setOpen, ref } = useDropdown();
 *   <div ref={ref}> ... </div>      // the element that contains input + list
 *
 * (Esc and arrow keys are handled by the component itself, see Autocomplete.)
 * ----------------------------------------------------------------------------
 */

import { useEffect, useRef, useState } from "react";

export default function useDropdown() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const handlePointerDown = (event) => {
            if (ref.current && !ref.current.contains(event.target)) setOpen(false);
        };
        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [open]);

    return { open, setOpen, ref };
}