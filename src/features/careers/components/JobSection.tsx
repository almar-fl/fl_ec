/*
 * JobSection.jsx
 * ------------------------------------------------------------------
 * A titled group of cards: icon + title + fading line + "N positions",
 * then a responsive grid (1 column phone, 2 tablet, 3 desktop).
 *
 * Used three times by the page: "Featured Openings", "More Openings"
 * and "All Openings" (when filtering).
 *
 * Props: icon, iconColor, title, jobs, onSelect
 * To change the number of columns -> edit the grid classes below.
 * ------------------------------------------------------------------
 */

import JobCard from "./JobCard";
import { pluralize } from "../utils/careers.utils";

export default function JobSection({ icon: Icon, iconColor, title, jobs, onSelect }) {
    return (
        <section className="flex flex-col gap-4">
            {/* Section header */}
            <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0" style={{ color: iconColor }} strokeWidth={2} />
                <h2 className="text-sm font-bold text-slate-800">{title}</h2>
                <span
                    aria-hidden="true"
                    className="h-px flex-1"
                    style={{
                        background:
                            "linear-gradient(90deg, rgba(100, 116, 139, 0.2), transparent)",
                    }}
                />
                <span className="text-xs text-slate-500">{pluralize(jobs.length, "position")}</span>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job, index) => (
                    <JobCard key={job.id} job={job} index={index} onSelect={onSelect} />
                ))}
            </div>
        </section>
    );
}