/**
 * PolicyCard.jsx
 * ----------------------------------------------------------------------------
 * One company policy as an expandable card:
 *   always visible -> icon, department badge, UPDATED badge, date · version,
 *                     and the title
 *   when expanded  -> the description (slides open under the title)
 *
 * Built on the shared <Card> (hover="grow" + colored top border) and the
 * shared <Accordion> (only the chevron toggles it).
 * Every color comes from the policy's department (see departments.data.js).
 *
 * PROPS
 *   policy   one object from policies.data.js
 *   index    position in the list (used for the pop-in delay)
 *
 * TO CHANGE X, EDIT Y
 *   - A department's color   -> departments.data.js
 *   - Top border thickness   -> the 5px in `borderTop` below
 *   - Description alignment  -> the pl-16 on the description (icon 48px + gap 16px)
 *   - Open / close speed     -> the `duration` prop of <Accordion>
 *   - Card grow amount       -> `card-grow` in theme.css
 * ----------------------------------------------------------------------------
 */

import { BookOpen } from "lucide-react";
import Accordion from "@/components/layout/Accordion";
import Card from "@/components/layout/Card";
import { getDepartmentColor } from "@/constants/departments";
import { withAlpha } from "@/utils/color";

export default function PolicyCard({ policy, index = 0 }: any) {
    const color = getDepartmentColor(policy.category);

    return (
        <Card
            hover="grow"
            padded={false}
            className="domino-pop"
            style={{ borderTop: `5px solid ${color}`, "--domino-index": index }}
        >
            <div className="p-5">
                <Accordion
                    labels={{ expand: `Expand ${policy.title}`, collapse: `Collapse ${policy.title}` }}
                    chevronStyle={{ background: withAlpha(color, 0.1), color }}
                    /* ---- Always visible: icon, badges, date, title ---- */
                    summary={
                        <div className="flex gap-4 pr-10">
                            {/* Icon */}
                            <span
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                                style={{ background: withAlpha(color, 0.1), color }}
                            >
                                <BookOpen size={20} aria-hidden="true" />
                            </span>

                            <div className="min-w-0 flex-1">
                                {/* Badges + date */}
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className="rounded-full px-3 py-0.5 text-[0.6rem] font-bold text-white"
                                        style={{ background: color }}
                                    >
                                        {policy.category}
                                    </span>
                                    {policy.updated && (
                                        <span
                                            className="rounded-full px-3 py-0.5 text-[0.6rem] font-bold"
                                            style={{ background: "#fef3c7", color: "#d97706" }}
                                        >
                                            UPDATED
                                        </span>
                                    )}
                                    <span className="text-xs" style={{ color: "#9ca3af" }}>
                                        {policy.date} · {policy.version}
                                    </span>
                                </div>

                                <h3 className="mt-1 text-base font-bold" style={{ color: "#111827" }}>
                                    {policy.title}
                                </h3>
                            </div>
                        </div>
                    }
                >
                    {/* ---- Collapsible part: the description ---- */}
                    <p
                        className="pl-16 pr-10 pt-2 text-sm leading-relaxed"
                        style={{ color: "#4b5563" }}
                    >
                        {policy.description}
                    </p>
                </Accordion>
            </div>
        </Card>
    );
}