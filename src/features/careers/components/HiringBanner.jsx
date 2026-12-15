/*
 * HiringBanner.jsx
 * ------------------------------------------------------------------
 * Blue "We're Hiring!" banner with two stat boxes on the right
 * (they drop below the text on phones and tablets).
 *
 * To change the banner text    -> edit the <h2> / <p> below.
 * To change the stat numbers   -> edit HIRING_STATS in careers.config.js.
 * To change the banner colors  -> edit BANNER_BACKGROUND below.
 * ------------------------------------------------------------------
 */

import { Building2, Users } from "lucide-react";
import { HIRING_STATS } from "../config/careers.config";
import { DOT_PATTERN } from "../utils/careers.utils";

const BANNER_BACKGROUND =
    "linear-gradient(110deg, rgb(37, 99, 235) 0%, rgb(59, 130, 246) 60%, rgb(96, 165, 250) 100%)";

/* One small stat box (icon on top, label below) */
function StatBox({ icon: Icon, label }) {
    return (
        <div
            className="flex min-w-28 flex-col items-center gap-1 px-4 py-4 text-center text-white"
            style={{
                borderRadius: "18px",
                background: "rgba(255, 255, 255, 0.18)",
            }}
        >
            <Icon className="h-4 w-4" strokeWidth={1.8} />
            <span className="text-[0.6rem] font-bold">{label}</span>
        </div>
    );
}

export default function HiringBanner() {
    return (
        <section
            className="relative overflow-hidden"
            style={{
                borderRadius: "var(--card-radius)",
                background: BANNER_BACKGROUND,
                boxShadow: "0 12px 30px rgba(59, 130, 246, 0.28)",
            }}
        >
            {/* Dotted pattern overlay */}
            <div className="pointer-events-none absolute inset-0" style={DOT_PATTERN} />

            <div className="relative flex flex-col gap-5 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 text-white">
                    <h2 className="flex items-center gap-2 text-xl font-bold">
                        <span aria-hidden="true">🌟</span> We're Hiring!
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90">
                        Join a team that's building the future of employee experience. We
                        offer competitive pay, flexible work, and a culture that puts
                        people first.
                    </p>
                </div>

                <div className="flex shrink-0 gap-3">
                    <StatBox icon={Building2} label={HIRING_STATS.departments} />
                    <StatBox icon={Users} label={HIRING_STATS.employees} />
                </div>
            </div>
        </section>
    );
}