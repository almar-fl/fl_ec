/*
 * OrgChartBranch.jsx
 * ------------------------------------------------------------------
 * One person AND everyone below them. It calls itself for every child,
 * so the chart can be any depth.
 *
 *   <li>  connector to the parent (not for the top row)
 *         card
 *         vertical line down            (only if there are children)
 *         <ul> children, side by side
 *
 * Each branch has half of the sibling gap as padding on both sides, so
 * the connectors of neighbours meet exactly.
 *
 * Props: node ({ leader, children, order }), isRoot, flat, isFirst, isLast
 *
 * To change spacing between cards or the line height
 *   -> edit ORG_CHART in leaders.config.js.
 * ------------------------------------------------------------------
 */

import OrgChartNode from "./OrgChartNode";
import OrgChartConnector from "./OrgChartConnector";
import { ORG_CHART } from "../config/leaders.config";

const { lineColor, lineWidth, stemHeight, siblingGap } = ORG_CHART;

export default function OrgChartBranch({
    node,
    isRoot = false,
    flat = false,
    isFirst = true,
    isLast = true,
}) {
    const { leader, children, order } = node;

    return (
        <li
            style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: `${isRoot ? 0 : stemHeight}px ${siblingGap / 2}px 0`,
            }}
        >
            {!isRoot && <OrgChartConnector isFirst={isFirst} isLast={isLast} />}

            <OrgChartNode leader={leader} order={order} isRoot={isRoot} flat={flat} />

            {children.length > 0 && (
                <>
                    {/* Line from this card down to the bar of its children */}
                    <span
                        aria-hidden="true"
                        style={{ width: lineWidth, height: stemHeight, background: lineColor }}
                    />
                    <ul
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            margin: 0,
                            padding: 0,
                            listStyle: "none",
                        }}
                    >
                        {children.map((child, index) => (
                            <OrgChartBranch
                                key={child.leader.id}
                                node={child}
                                isFirst={index === 0}
                                isLast={index === children.length - 1}
                            />
                        ))}
                    </ul>
                </>
            )}
        </li>
    );
}