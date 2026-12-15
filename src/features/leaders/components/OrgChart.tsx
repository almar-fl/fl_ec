/*
 * OrgChart.jsx
 * ------------------------------------------------------------------
 * The dashed panel that holds the whole org chart.
 *
 * TWO LAYOUTS (chosen automatically):
 *  - FLAT: nobody has anyone below them -> cards are spread evenly on one
 *          row, equal height, and wrap onto more rows on small screens.
 *  - TREE: someone has people below them -> the full org chart with
 *          connector lines. It keeps its real size and scrolls sideways
 *          inside the panel when the screen is narrower than the chart.
 *
 * Props: roots (from useLeadersTree)
 *
 * To change the panel border / roundness / padding -> edit PANEL below.
 * To change the spacing of the flat row            -> edit FLAT_ROW below.
 * ------------------------------------------------------------------
 */

import OrgChartBranch from "./OrgChartBranch";

/* ---------- Settings ---------- */
const PANEL = {
    border: "1px dashed rgba(16, 185, 129, 0.4)",
    borderRadius: 28,
    background: "rgba(255, 255, 255, 0.35)", // the page background comes from MainLayout
    padding: "40px 24px 32px", // top is larger so the crown circle is never cut off
};

const FLAT_ROW = {
    justifyContent: "space-around", // even space around every card
    rowGap: 28, // px between rows when the cards wrap on small screens
};

export default function OrgChart({ roots }) {
    const isFlat = roots.every((node) => node.children.length === 0);

    /* Flat: full width + wrap. Tree: real size, centered, scrolls if too wide. */
    const listStyle: any = isFlat
        ? { display: "flex", flexWrap: "wrap", width: "100%", ...FLAT_ROW }
        : { display: "flex", justifyContent: "center", width: "max-content", margin: "0 auto" };

    return (
        <section
            aria-label="Leadership chart"
            style={{
                overflowX: "auto",
                border: PANEL.border,
                borderRadius: PANEL.borderRadius,
                background: PANEL.background,
                padding: PANEL.padding,
            }}
        >
            <ul style={{ ...listStyle, padding: 0, listStyle: "none" }}>
                {roots.map((node) => (
                    <OrgChartBranch key={node.leader.id} node={node} isRoot flat={isFlat} />
                ))}
            </ul>
        </section>
    );
}