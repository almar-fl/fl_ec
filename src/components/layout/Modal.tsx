/**
 * Modal.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Reusable popup: dimmed + blurred backdrop, white rounded
 * panel, a decorative circle in the top-right corner (pulses), and
 * a close (X) button. Closes on X, Esc, or a click on the backdrop.
 * It pops in when it opens and pops out when it closes.
 *
 * PROPS
 *  - open        : boolean
 *  - onClose     : function
 *  - label       : accessible name of the dialog
 *  - accentColor : color of the top-right circle (any CSS color)
 *  - maxWidth    : visible width of the popup (default "24rem" = 480px)
 *  - layout      : "default" -> padded content; the backdrop scrolls if the popup is tall
 *                  "custom"  -> NO padding. The panel never grows taller than the
 *                               screen and the backdrop does not scroll; put a
 *                               <ModalFrame> inside so the BODY scrolls inside the popup
 *  - showClose   : false hides the built-in X (ModalFrame has its own)  (default true)
 *  - showCircle  : false hides the decorative circle                     (default true)
 *  - children    : the popup content
 *
 * ANIMATION
 *  Open:  backdrop `fade-in` + panel `modal-pop`      (style/theme.css)
 *  Close: backdrop `fade-out` + panel `modal-pop-out` (style/theme.css)
 *  The popup stays mounted until the close animation ends
 *  (see hooks/useExitTransition.js), and ignores clicks meanwhile.
 *
 * HOW SIZE WORKS
 *  It is rendered in a portal (outside the page), so it is NOT inside
 *  PageContainer's zoom. The panel applies the same --content-scale
 *  itself, so it matches the Figma size. Visible width = maxWidth.
 *  In "custom" layout the max height is divided by --content-scale so
 *  the zoomed panel still fits the screen.
 *
 * TO CHANGE X, EDIT Y
 *  - Popup width         -> the `maxWidth` prop
 *  - Pop speed / size    -> `modal-pop` / `modal-pop-out` in style/theme.css
 *                           (if you change the 250ms exit, also change
 *                           EXIT_DURATION_MS in hooks/useExitTransition.js)
 *  - Corner roundness    -> borderRadius on the panel
 *  - Space around popup  -> "p-4" on the centering div (and the 2rem in maxHeight)
 *  - Circle size/place   -> the decorative <span> below
 *  - Circle grow amount  -> "--pulse-scale" on the <span>
 *  - Backdrop darkness   -> background on the root div
 * ---------------------------------------------------------------
 */
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import useExitTransition from "@/hooks/useExitTransition";
import { useRef } from "react";

export default function Modal({
    open,
    onClose,
    label = "Dialog",
    accentColor = "rgba(16, 185, 129, 0.12)",
    maxWidth = "24rem",
    layout = "default",
    showClose = true,
    showCircle = true,
    children,
}) {
    useModalBehavior(open, onClose);
    const { visible, closing } = useExitTransition(open);
    // While closing, keep showing the last content the page gave us. Pages often
    // clear their data (e.g. selectedPerson = null) the moment they close the
    // popup, which would otherwise leave an empty, collapsed panel during the
    // exit animation.
    const lastChildren = useRef(children);
    if (open) lastChildren.current = children;
    const content = open ? children : lastChildren.current;
    if (!visible) return null;

    const isCustom = layout === "custom";

    return createPortal(
        // Backdrop (default layout: scrolls if the popup is taller than the screen)
        <div
            className={`fixed inset-0 z-[100] ${isCustom ? "overflow-hidden" : "overflow-y-auto"} ${closing ? "fade-out" : "fade-in"}`}
            style={{
                background: "rgba(15, 23, 42, 0.45)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                // No clicks while it is closing
                pointerEvents: closing ? "none" : undefined,
            }}
        >
            {/* Click on the empty area around the panel closes the popup */}
            <div
                className="flex min-h-full items-center justify-center p-4"
                onMouseDown={(e) => {
                    if (e.target === e.currentTarget) onClose();
                }}
            >
                {/* The pop animation is on this wrapper, so it never clashes with the panel's zoom */}
                <div
                    className={`w-full ${closing ? "modal-pop-out" : "modal-pop"}`}
                    style={{ maxWidth }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={label}
                        className="relative w-full overflow-hidden bg-white"
                        style={{
                            zoom: "var(--content-scale)",
                            borderRadius: "2rem",
                            boxShadow: "0 20px 60px rgba(15, 23, 42, 0.3)",
                            ...(isCustom
                                ? {
                                    display: "flex",
                                    flexDirection: "column",
                                    maxHeight: "calc((100dvh - 2rem) / var(--content-scale))",
                                }
                                : null),
                        }}
                    >
                        {/* Decorative circle: only the top-right corner shows (about 7.6rem of it).
                        To show more/less, make top/right less/more negative.
                        To change the speed, edit --pulse-duration; to change growth, edit --pulse-scale. */}
                        {showCircle && (
                            <span
                                aria-hidden="true"
                                className="pulse-loop absolute"
                                style={{
                                    top: "-2.4rem",
                                    right: "-2.4rem",
                                    width: "10rem",
                                    height: "10rem",
                                    borderRadius: "50%",
                                    background: accentColor,
                                    transformOrigin: "center",
                                    "--pulse-scale": 1.06,
                                    "--pulse-duration": "3s",
                                }}
                            />
                        )}

                        {/* Close button */}
                        {showClose && (
                            <button
                                type="button"
                                aria-label="Close"
                                onClick={onClose}
                                className="clickable-grow absolute right-6 top-6 z-10 flex size-8 items-center justify-center rounded-full text-slate-700"
                                style={{ background: "rgba(255, 255, 255, 0.75)" }}
                            >
                                <X className="size-4" />
                            </button>
                        )}

                        {/* Content */}
                        <div
                            className={
                                isCustom
                                    ? "relative flex min-h-0 flex-1 flex-col"
                                    : "relative space-y-5 p-9"
                            }
                        >
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}