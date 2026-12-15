/**
 * useLastValue.js
 * ----------------------------------------------------------------------------
 * Returns the latest value that was NOT null/undefined. Use it for popups
 * whose data is cleared the moment they close (selectedPerson = null), so the
 * content stays visible during the exit animation.
 *
 * Usage:
 *   const shownPerson = useLastValue(person);   // keeps the last real person
 *   <Modal open={Boolean(person)}> ...uses shownPerson... </Modal>
 * ----------------------------------------------------------------------------
 */

import { useRef } from "react";

export default function useLastValue(value) {
    const last = useRef(value);
    if (value !== null && value !== undefined) last.current = value;
    return last.current;
}