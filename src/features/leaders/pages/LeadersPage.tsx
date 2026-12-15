/*
 * LeadersPage.jsx
 * ------------------------------------------------------------------
 * The Our Leaders page. Renders inside MainLayout's <Outlet />, so it
 * has no sidebar / background / footer of its own.
 *
 * Layout, top to bottom:
 *   PageHeader -> OrgChart
 *
 * DATA: src/data/leaders.data.json (JSON has no comments, so the guide
 * is here). Each leader:
 *   id          unique, lowercase, hyphens (used by reportsTo)
 *   name, title text shown on the card
 *   department  key in DEPARTMENTS (leaders.config.js); drives the colors
 *   tier        "c-suite" shows the crown circle on the card
 *   reportsTo   id of the manager, or null for someone on the top row.
 *               If nobody reports to anybody, the chart shows the flat
 *               row; as soon as someone has a manager, it becomes the
 *               full org chart with connector lines.
 *   emoji       small badge on the photo
 *   photo       file name of the picture in src/assets/features/leaders/
 *               (e.g. "margaret-chen.jpg"), or null for the initials
 * Siblings appear left to right in the order listed in the JSON.
 *
 * To add someone below a leader -> copy an object in the JSON, give it a
 *   new id and set "reportsTo" to the manager's id.
 * To change the header icon / color / animation -> edit HEADER below.
 * To change the chart look -> edit ORG_CHART in leaders.config.js.
 * To use an API later: replace the JSON import with a service in
 * features/leaders/services/ that returns the same shape.
 * ------------------------------------------------------------------
 */

import { Crown } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import LEADERS from "@/data/leaders.data.json";
import OrgChart from "../components/OrgChart";
import EmployeeListSection from "../components/EmployeeListSection";
import { LEADERS_ACCENT } from "../config/leaders.config";
import { useLeadersTree } from "../hooks/useLeadersTree";
import { pluralize } from "../utils/leaders.utils";

/* ---------- Settings ---------- */

/* How the page header looks (passed to PageHeader) */
const HEADER = {
    icon: Crown,
    color: LEADERS_ACCENT.hex, // the Our Leaders orange (6-digit hex)
    animation: "float-loop", // goes up and down; "tilt-loop" or "" are other options
    boxSize: 70, // px
    iconSize: 28, // px
};

export default function LeadersPage() {
    const roots = useLeadersTree(LEADERS);

    return (
        <div
            className="mx-auto flex w-full flex-col gap-6"
            style={{ maxWidth: "var(--content-max-width)" }}
        >
            <PageHeader
                title="Our Leaders"
                subtitle={`${pluralize(LEADERS.length, "leader")} shaping our company's future`}
                icon={HEADER.icon}
                color={HEADER.color}
                animation={HEADER.animation}
                boxSize={HEADER.boxSize}
                iconSize={HEADER.iconSize}
            />

            <OrgChart roots={roots} />

            <EmployeeListSection />
        </div>
    );
}