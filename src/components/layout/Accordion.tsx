/**
 * Accordion.jsx
 * ----------------------------------------------------------------------------
 * Reusable expand/collapse block. It has NO card look of its own (no
 * background, border or padding), so you can put it inside any card or section.
 *
 * It renders three things:
 *   1. `summary`  - always visible (title, badges, preview text...)
 *   2. `children` - the collapsible part; slides open and closed
 *   3. a chevron button - the ONLY thing that toggles it (rotates when open)
 *
 * PROPS
 *   summary       node, or ({ isExpanded, toggle, open, close }) => node
 *   children      node, or ({ isExpanded, toggle, open, close }) => node
 *                 (use the function form for a "Dismiss" button -> close())
 *   defaultExpanded  start open? (uncontrolled, default false)
 *   expanded         controlled value; use together with onExpandedChange
 *   onExpandedChange (nextExpanded: boolean) => void   (fires in both modes)
 *   duration         slide speed in ms (default 250)
 *   showChevron      false hides the chevron (control it yourself via `expanded`)
 *   chevronClassName position/size classes of the chevron
 *                    (default "right-0 top-0", relative to this component)
 *   chevronStyle     inline style of the chevron (colors)
 *   labels           { expand, collapse } accessible names of the chevron
 *   className / style  extra classes / styles on the wrapper
 *
 * EXAMPLES
 *   Simple:
 *     <Accordion summary={<h3>Question</h3>}>Answer text</Accordion>
 *   With state (as in AnnouncementCard):
 *     <Accordion summary={({ isExpanded }) => ...} onExpandedChange={...}>
 *       {({ close }) => <Button onClick={close}>Dismiss</Button>}
 *     </Accordion>
 *
 * To change the chevron look   -> edit chevronStyle / CHEVRON_CLASSES below.
 * To change the rotate speed   -> edit CHEVRON_DURATION below.
 * ----------------------------------------------------------------------------
 */

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const CHEVRON_DURATION = 200;
const CHEVRON_CLASSES = "absolute flex h-7 w-7 items-center justify-center rounded-full";
const DEFAULT_CHEVRON_STYLE = { background: "#f3f4f6", color: "#6b7280" };

export default function Accordion({
    summary,
    children,
    defaultExpanded = false,
    expanded,
    onExpandedChange,
    duration = 250,
    showChevron = true,
    chevronClassName = "right-0 top-0",
    chevronStyle,
    labels = { expand: "Expand", collapse: "Collapse" },
    className = "",
    style,
}: any) {
    // ---- State: uncontrolled by default, controlled if `expanded` is given ------
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const isControlled = expanded !== undefined;
    const isExpanded = isControlled ? expanded : internalExpanded;
    const panelId = useId();

    const setExpanded = (next) => {
        if (!isControlled) setInternalExpanded(next);
        onExpandedChange?.(next);
    };

    // Everything a render function can use.
    const api = {
        isExpanded,
        toggle: () => setExpanded(!isExpanded),
        open: () => setExpanded(true),
        close: () => setExpanded(false),
    };
    const render = (slot) => (typeof slot === "function" ? slot(api) : slot);

    // ---- Panel styles: slides via grid rows (0fr -> 1fr) ------------------------
    // `visibility` keeps hidden content out of keyboard focus once closed.
    const panelStyle = {
        display: "grid",
        gridTemplateRows: isExpanded ? "1fr" : "0fr",
        transition: `grid-template-rows ${duration}ms ease-out`,
    };
    const panelInnerStyle: any = {
        minHeight: 0,
        overflow: "hidden",
        visibility: isExpanded ? "visible" : "hidden",
        transition: `visibility 0s linear ${isExpanded ? 0 : duration}ms`,
    };

    return (
        <div className={`relative ${className}`} style={style}>
            {/* 1. Always visible */}
            {render(summary)}

            {/* 2. Collapsible part */}
            <div id={panelId} style={panelStyle}>
                <div style={panelInnerStyle}>{render(children)}</div>
            </div>

            {/* 3. Chevron (the only toggle) */}
            {showChevron && (
                <button
                    type="button"
                    onClick={api.toggle}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    aria-label={isExpanded ? labels.collapse : labels.expand}
                    className={`${CHEVRON_CLASSES} ${chevronClassName}`}
                    style={{ ...DEFAULT_CHEVRON_STYLE, ...chevronStyle }}
                >
                    <ChevronDown
                        size={16}
                        style={{
                            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                            transition: `transform ${CHEVRON_DURATION}ms ease-out`,
                        }}
                    />
                </button>
            )}
        </div>
    );
}