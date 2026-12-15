/*
 * OrgChartConnector.jsx
 * ------------------------------------------------------------------
 * The line that joins ONE card to the horizontal bar above it. It is
 * drawn at the top of the card's branch (the <li> in OrgChartBranch,
 * which is `position: relative`). Neighbouring branches touch each
 * other, so their pieces join into one continuous bar:
 *
 *   only child   -> straight vertical line
 *   first child  -> rounded elbow going right
 *   last child   -> rounded elbow going left
 *   middle child -> full-width bar + vertical line
 *
 * Props: isFirst, isLast
 *
 * To change colors, thickness, height or elbow roundness
 *   -> edit ORG_CHART in leaders.config.js.
 * ------------------------------------------------------------------
 */

import { ORG_CHART } from "../config/leaders.config";

const { lineColor, lineWidth, stemHeight, cornerRadius } = ORG_CHART;

const LINE = `${lineWidth}px solid ${lineColor}`;
const CENTER = `calc(50% - ${lineWidth / 2}px)`; // centers a line on the card

const BASE: any = {
    position: "absolute",
    top: 0,
    boxSizing: "border-box",
    pointerEvents: "none",
};

export default function OrgChartConnector({ isFirst, isLast }) {
    /* Only child: one vertical line */
    if (isFirst && isLast) {
        return (
            <span
                aria-hidden="true"
                style={{ ...BASE, left: CENTER, width: lineWidth, height: stemHeight, background: lineColor }}
            />
        );
    }

    /* First child: elbow from the center to the right */
    if (isFirst) {
        return (
            <span
                aria-hidden="true"
                style={{
                    ...BASE,
                    left: CENTER,
                    right: 0,
                    height: stemHeight,
                    borderTop: LINE,
                    borderLeft: LINE,
                    borderTopLeftRadius: cornerRadius,
                }}
            />
        );
    }

    /* Last child: elbow from the left to the center */
    if (isLast) {
        return (
            <span
                aria-hidden="true"
                style={{
                    ...BASE,
                    left: 0,
                    right: CENTER,
                    height: stemHeight,
                    borderTop: LINE,
                    borderRight: LINE,
                    borderTopRightRadius: cornerRadius,
                }}
            />
        );
    }

    /* Middle child: full bar + vertical line */
    return (
        <>
            <span
                aria-hidden="true"
                style={{ ...BASE, left: 0, right: 0, height: lineWidth, background: lineColor }}
            />
            <span
                aria-hidden="true"
                style={{ ...BASE, left: CENTER, width: lineWidth, height: stemHeight, background: lineColor }}
            />
        </>
    );
}