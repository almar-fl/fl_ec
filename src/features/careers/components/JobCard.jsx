/*
 * JobCard.jsx
 * ------------------------------------------------------------------
 * One job opening card. Its theme color comes from the DEPARTMENT
 * (top bar, icon box, department name, "View & Apply").
 *
 * Animations:
 *  - domino-pop  on the OUTER wrapper: pops in left to right when the
 *                filters change (delay comes from `index`).
 *  - clickable-grow on the card button: grows on hover, back on leave.
 *  They are on different elements so the two transforms never fight.
 *
 * Props: job, index (position in its list), onSelect(job)
 *
 * To change what the card shows -> edit the JSX below.
 * To change the domino speed    -> edit domino-pop in theme.css.
 * ------------------------------------------------------------------
 */

import { ChevronRight, Clock, DollarSign, MapPin, Sparkles, Star } from "lucide-react";
import JobTag from "./JobTag";
import { NEUTRAL_ACCENT } from "../config/careers.config";
import { getJobAccents } from "../utils/careers.utils";

/* Cards after this index share the same delay, so long lists stay quick */
const MAX_DOMINO_INDEX = 11;

export default function JobCard({ job, index = 0, onSelect }) {
    const { department, type, level } = getJobAccents(job);

    return (
        <div
            className="domino-pop h-full"
            style={{ "--domino-index": Math.min(index, MAX_DOMINO_INDEX) }}
        >
            <button
                type="button"
                onClick={() => onSelect(job)}
                className="clickable-grow relative flex h-full w-full flex-col overflow-hidden bg-white p-5 text-left outline-offset-2 focus-visible:outline-2"
                style={{
                    borderRadius: "var(--card-radius)",
                    boxShadow: "var(--card-shadow)",
                    outlineColor: department.main,
                }}
            >
                {/* Colored top bar (department) */}
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ background: department.gradient }}
                />

                {/* "Featured" badge */}
                {job.featured && (
                    <span
                        className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.55rem] font-bold leading-none"
                        style={{
                            background: department.soft,
                            color: department.text,
                            border: `1px solid ${department.border}`,
                        }}
                    >
                        <Star className="h-2.5 w-2.5" strokeWidth={2} />
                        Featured
                    </span>
                )}

                {/* Icon + title + department */}
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl"
                        style={{ borderRadius: "16px", background: department.soft }}
                        aria-hidden="true"
                    >
                        {job.emoji}
                    </div>
                    <div className={`min-w-0 ${job.featured ? "pr-16" : ""}`}>
                        <h3 className="text-base font-bold leading-tight text-slate-900">
                            {job.title}
                        </h3>
                        <p className="mt-1 text-xs font-bold" style={{ color: department.text }}>
                            {job.department}
                        </p>
                    </div>
                </div>

                {/* Description (max 3 lines) */}
                <p className="mt-4 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600">
                    {job.description}
                </p>

                {/* Tags: location, type, level */}
                <div className="mt-4 flex flex-wrap gap-2">
                    <JobTag icon={MapPin} label={job.location} accent={NEUTRAL_ACCENT} bold={false} />
                    <JobTag icon={Clock} label={job.type} accent={type} />
                    <JobTag icon={Sparkles} label={job.level} accent={level} />
                </div>

                {/* Salary + call to action */}
                <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                        <DollarSign className="h-3 w-3 text-slate-400" />
                        {job.salary}
                    </span>
                    <span
                        className="inline-flex shrink-0 items-center gap-0.5 text-xs font-bold"
                        style={{ color: department.main }}
                    >
                        View &amp; Apply
                        <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                </div>
            </button>
        </div>
    );
}