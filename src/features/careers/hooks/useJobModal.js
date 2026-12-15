/*
 * useJobModal.js
 * ------------------------------------------------------------------
 * Controls the job pop-up: which job is open, closing with Esc,
 * locking the page scroll while it is open, and keeping the pop-up
 * mounted while its closing animation plays.
 *
 * Returns { job, isOpen, isClosing, open(job), close() }.
 *  - close() does NOT remove the job right away: it sets isClosing
 *    to true (the modal plays its exit animation), then clears the
 *    job after MODAL_CLOSE_DURATION_MS.
 *
 * To change the closing speed -> edit MODAL_CLOSE_DURATION_MS here
 * AND the 250ms in `modal-pop-out` / `fade-out` in theme.css.
 * ------------------------------------------------------------------
 */

import { useCallback, useEffect, useRef, useState } from "react";

/* Must match the duration of modal-pop-out / fade-out in theme.css */
export const MODAL_CLOSE_DURATION_MS = 250;

export function useJobModal() {
    const [job, setJob] = useState(null);
    const [isClosing, setIsClosing] = useState(false);

    const closeTimerRef = useRef(null);
    const isClosingRef = useRef(false); // guards against double close (Esc + click)

    const open = useCallback((selectedJob) => {
        clearTimeout(closeTimerRef.current);
        isClosingRef.current = false;
        setIsClosing(false);
        setJob(selectedJob);
    }, []);

    const close = useCallback(() => {
        if (isClosingRef.current) return;
        isClosingRef.current = true;
        setIsClosing(true);

        /* Remove the job only after the exit animation has finished */
        closeTimerRef.current = setTimeout(() => {
            setJob(null);
            setIsClosing(false);
            isClosingRef.current = false;
        }, MODAL_CLOSE_DURATION_MS);
    }, []);

    /* Clear a pending timer if the page unmounts */
    useEffect(() => () => clearTimeout(closeTimerRef.current), []);

    useEffect(() => {
        if (!job) return undefined;

        /* Close on Esc */
        const handleKeyDown = (event) => {
            if (event.key === "Escape") close();
        };
        window.addEventListener("keydown", handleKeyDown);

        /* Lock page scroll while open (it unlocks after the exit animation) */
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [job, close]);

    return { job, isOpen: job !== null, isClosing, open, close };
}