/**
 * ScrollArea.jsx
 * ----------------------------------------------------------------------------
 * A scrollable block that shows when it can scroll:
 *   - a thin scrollbar inside it (scrollbar-thin, theme.css)
 *   - a fade at the top when content is hidden above, one at the bottom when
 *     content is hidden below
 *   - a small arrow at the bottom (click = scroll down) while more is below
 * Everything updates by itself when the content size changes.
 *
 * It fills the height its parent gives it, so the parent must be a flex column
 * with a limited height (ModalFrame does this).
 *
 * PROPS
 *   className         classes on the outer block (e.g. "flex-1")
 *   contentClassName  classes on the inner content (padding goes here)
 *   showFades         top/bottom fades            (default true)
 *   showHint          the bottom arrow             (default true)
 *   fadeColor         must match the background behind it (default white)
 *   fadeSize          fade height in px            (default 40)
 *
 * TO CHANGE X, EDIT Y
 *   - Scrollbar look        -> `scrollbar-thin` in style/theme.css
 *   - Arrow look / position -> the hint <button> at the bottom
 *   - Edge sensitivity      -> EDGE_TOLERANCE below
 * ----------------------------------------------------------------------------
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

// Pixels of slack when deciding "reached the top / bottom"
const EDGE_TOLERANCE = 4;

export default function ScrollArea({
    children,
    className = "",
    contentClassName = "",
    showFades = true,
    showHint = true,
    fadeColor = "#ffffff",
    fadeSize = 40,
}) {
    const scrollerRef = useRef(null);
    const contentRef = useRef(null);
    const [edges, setEdges] = useState({ top: false, bottom: false });

    const update = useCallback(() => {
        const el = scrollerRef.current;
        if (!el) return;
        setEdges({
            top: el.scrollTop > EDGE_TOLERANCE,
            bottom: el.scrollTop + el.clientHeight < el.scrollHeight - EDGE_TOLERANCE,
        });
    }, []);

    // Re-check whenever the box or its content changes size
    useEffect(() => {
        update();
        const observer = new ResizeObserver(update);
        if (scrollerRef.current) observer.observe(scrollerRef.current);
        if (contentRef.current) observer.observe(contentRef.current);
        return () => observer.disconnect();
    }, [update]);

    const scrollDown = () =>
        scrollerRef.current?.scrollBy({
            top: scrollerRef.current.clientHeight * 0.8,
            behavior: "smooth",
        });

    const fadeBase = "pointer-events-none absolute transition-opacity duration-200";

    return (
        <div className={`relative flex min-h-0 flex-col ${className}`}>
            <div
                ref={scrollerRef}
                onScroll={update}
                className="scrollbar-thin min-h-0 flex-1 overflow-y-auto"
            >
                <div ref={contentRef} className={contentClassName}>
                    {children}
                </div>
            </div>

            {/* ---- Fades (right: 10px keeps the scrollbar uncovered) ---- */}
            {showFades && (
                <>
                    <div
                        aria-hidden="true"
                        className={fadeBase}
                        style={{
                            top: 0,
                            left: 0,
                            right: 10,
                            height: fadeSize,
                            opacity: edges.top ? 1 : 0,
                            background: `linear-gradient(to bottom, ${fadeColor}, transparent)`,
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className={fadeBase}
                        style={{
                            bottom: 0,
                            left: 0,
                            right: 10,
                            height: fadeSize,
                            opacity: edges.bottom ? 1 : 0,
                            background: `linear-gradient(to top, ${fadeColor}, transparent)`,
                        }}
                    />
                </>
            )}

            {/* ---- "More below" arrow ---- */}
            {showHint && (
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center transition-opacity duration-200"
                    style={{ opacity: edges.bottom ? 1 : 0 }}
                >
                    <button
                        type="button"
                        onClick={scrollDown}
                        tabIndex={edges.bottom ? 0 : -1}
                        aria-label="Scroll down"
                        className="pulse-loop pointer-events-auto flex size-8 cursor-pointer items-center justify-center rounded-full bg-white"
                        style={{
                            color: "#6b7280",
                            boxShadow: "0 2px 10px rgba(15, 23, 42, 0.18)",
                            "--pulse-scale": 1.12,
                            "--pulse-duration": "1.6s",
                            pointerEvents: edges.bottom ? "auto" : "none",
                        }}
                    >
                        <ChevronDown size={16} aria-hidden="true" />
                    </button>
                </div>
            )}
        </div>
    );
}