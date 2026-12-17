/*
 * OrgChartNode.jsx
 * ------------------------------------------------------------------
 * One person in the org chart: white rounded card with a crown circle
 * on the top edge (C-Suite only), the photo with its emoji badge, name,
 * title and (optionally) the department tag. The card is NOT clickable.
 *
 * Colors come from the DEPARTMENT. The top card (isRoot) is bigger and
 * has a solid border; the others have a light tinted border.
 *
 * Animations:
 *  - domino-pop  on the OUTER wrapper: cards pop in one after another
 *                (delay from `order`).
 *  - hover-lift  on the card: moves up a little on hover (theme.css).
 *
 * Props: leader, order, isRoot, flat
 *   flat = everyone is on one row: equal card heights, content centered
 *
 * To change card / photo sizes   -> edit ORG_CHART in leaders.config.js.
 * To change text sizes           -> edit TEXT below.
 * To show the department tag     -> set showDepartmentTag in ORG_CHART.
 * To change which cards get a crown -> edit the `showCrown` line.
 * ------------------------------------------------------------------
 */

import { Crown } from "lucide-react";
import { ProfileAvatar } from "@/components";
import LeaderEmojiBadge from "./LeaderEmojiBadge";
import LeaderTag from "./LeaderTag";
import { LEADERS_ACCENT, ORG_CHART } from "../config/leaders.config";
import { getLeaderAccent, getLeaderPhoto } from "../utils/leaders.utils";

/* ---------- Settings ---------- */
const MAX_DOMINO_INDEX = 11;
const CROWN_SIZE = 34; // px
const TEXT = { name: 15, rootName: 17, title: 12 }; // px

export default function OrgChartNode({
    leader,
    order = 0,
    isRoot = false,
    flat = false,
}) {
    const accent = getLeaderAccent(leader);
    const showCrown = leader.tier === "c-suite";
    const avatarSize = isRoot ? ORG_CHART.rootAvatarSize : ORG_CHART.avatarSize;

    return (
        <div
            className="domino-pop"
            style={{ "--domino-index": Math.min(order, MAX_DOMINO_INDEX) }}
        >
            <div
                className="hover-lift"
                style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: flat ? "center" : "flex-start",
                    width: isRoot ? ORG_CHART.rootWidth : ORG_CHART.nodeWidth,
                    minHeight: flat ? ORG_CHART.flatNodeHeight : undefined,
                    padding: "22px 12px 14px",
                    background: "#ffffff",
                    border: `2px solid ${isRoot ? accent.main : accent.alpha(0.3)}`,
                    borderRadius: 22,
                    boxShadow: "0 6px 18px rgba(16, 185, 129, 0.14)",
                    textAlign: "center",
                }}
            >
                {/* Crown circle on the top edge (C-Suite only) */}
                {showCrown && (
                    <span
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            top: -CROWN_SIZE / 2,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: CROWN_SIZE,
                            height: CROWN_SIZE,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "50%",
                            background: "#fde68a",
                            border: "1px solid #fcd34d",
                            color: LEADERS_ACCENT.main,
                        }}
                    >
                        <Crown size={15} strokeWidth={2} />
                    </span>
                )}

                {/* Photo + emoji badge (the wrapper is `relative` for the badge) */}
                <div style={{ position: "relative", width: avatarSize, height: avatarSize }}>
                    <ProfileAvatar
                        name={leader.name}
                        src={getLeaderPhoto(leader.photo)}
                        color={accent.main}
                        size={avatarSize}
                        shape="squircle"
                        variant="outline"
                        borderWidth={2}
                        style={{ border: `2px solid ${accent.main}` }}
                    />
                    <LeaderEmojiBadge emoji={leader.emoji} avatarSize={avatarSize} />
                </div>

                {/* Name, title, department */}
                <span
                    style={{
                        marginTop: 10,
                        fontSize: isRoot ? TEXT.rootName : TEXT.name,
                        fontWeight: 700,
                        lineHeight: 1.2,
                        color: "#0f172a",
                    }}
                >
                    {leader.name}
                </span>
                {leader.title && (
                    <span
                        style={{
                            marginTop: 4,
                            fontSize: TEXT.title,
                            fontWeight: 700,
                            lineHeight: 1.25,
                            color: accent.text,
                        }}
                    >
                        {leader.title}
                    </span>
                )}
                {ORG_CHART.showDepartmentTag && (
                    <span style={{ marginTop: 10 }}>
                        <LeaderTag label={leader.department} accent={accent} />
                    </span>
                )}
            </div>
        </div>
    );
}