/*
 * JobModal.jsx
 * ------------------------------------------------------------------
 * Pop-up with the full job details. Pops out when a card is clicked
 * (`modal-pop`), the dark backdrop fades in (`fade-in`). Its header,
 * bullets and "Apply Now" button use the DEPARTMENT color.
 *
 * Closes by: Close button, X button, clicking the backdrop, or Esc
 * (Esc + scroll lock live in hooks/useJobModal.js).
 *
 * It is rendered in a portal on <body>, so transformed parents can
 * never break its position.
 *
 * Props: job (null = closed), onClose()
 *
 * To change the pop-up width     -> edit max-w-lg below (640px).
 * To make the backdrop also cover the sidebar -> raise MODAL_Z_INDEX
 *   (e.g. 100). At 45 it sits above the top bar but below the sidebar,
 *   like in your design.
 * To connect "Apply Now"         -> edit handleApply() below.
 * ------------------------------------------------------------------
 */

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Clock, DollarSign, ExternalLink, MapPin, Sparkles, Star, X } from "lucide-react";
import JobTag from "./JobTag";
import { NEUTRAL_ACCENT } from "../config/careers.config";
import { DOT_PATTERN, getJobAccents } from "../utils/careers.utils";

const MODAL_Z_INDEX = 45;

export default function JobModal({ job, isClosing = false, onClose }) {
    const closeButtonRef = useRef(null);

    /* Put keyboard focus inside the pop-up when it opens */
    useEffect(() => {
        if (job) closeButtonRef.current?.focus();
    }, [job]);

    if (!job) return null;

    const { department, type, level } = getJobAccents(job);

    /* TODO: connect to your real application form / link.
       Example: window.open(job.applyUrl, "_blank", "noopener,noreferrer") */
    const handleApply = () => {
        if (job.applyUrl) window.open(job.applyUrl, "_blank", "noopener,noreferrer");
    };

    return createPortal(
        /* Backdrop (click outside = close) */
        <div
            className={`${isClosing ? "fade-out pointer-events-none" : "fade-in"} fixed inset-0 flex items-center justify-center p-4`}
            style={{
                zIndex: MODAL_Z_INDEX,
                background: "rgba(15, 23, 42, 0.5)",
                backdropFilter: "blur(2px)",
            }}
            onClick={onClose}
        >
            {/* Pop-up panel */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="job-modal-title"
                className={`${isClosing ? "modal-pop-out" : "modal-pop"} flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col overflow-y-auto bg-white`}
                style={{
                    borderRadius: "28px",
                    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.35)",
                }}
                onClick={(event) => event.stopPropagation()}
            >
                {/* ---------- Colored header ---------- */}
                <div
                    className="relative h-32 shrink-0 sm:h-36"
                    style={{ background: department.headerGradient }}
                >
                    <div className="pointer-events-none absolute inset-0" style={DOT_PATTERN} />

                    {/* Icon box */}
                    <div
                        className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center text-3xl"
                        style={{ borderRadius: "18px", background: "rgba(255, 255, 255, 0.28)" }}
                        aria-hidden="true"
                    >
                        {job.emoji}
                    </div>

                    {/* Featured badge + close (X) */}
                    <div className="absolute right-4 top-4 flex items-center gap-2">
                        {job.featured && (
                            <span
                                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[0.55rem] font-bold leading-none text-white"
                                style={{ background: "rgba(255, 255, 255, 0.25)" }}
                            >
                                <Star className="h-2.5 w-2.5" strokeWidth={2} />
                                Featured
                            </span>
                        )}
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="clickable-grow flex h-8 w-8 items-center justify-center rounded-full text-white"
                            style={{ background: "rgba(255, 255, 255, 0.25)" }}
                        >
                            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                    </div>
                </div>

                {/* ---------- Body ---------- */}
                <div className="p-5 sm:p-6">
                    <h2 id="job-modal-title" className="text-lg font-bold leading-tight text-slate-900">
                        {job.title}
                    </h2>
                    <p className="mt-1 text-xs font-bold" style={{ color: department.text }}>
                        {job.department}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                        <JobTag icon={MapPin} label={job.location} accent={NEUTRAL_ACCENT} bold={false} />
                        <JobTag icon={Clock} label={job.type} accent={type} />
                        <JobTag icon={Sparkles} label={job.level} accent={level} />
                        <JobTag icon={DollarSign} label={job.salary} accent={NEUTRAL_ACCENT} bold={false} />
                    </div>

                    <p className="mt-3 text-[0.6rem] text-slate-400">Posted {job.postedAgo}</p>

                    <h3 className="mt-5 text-xs font-bold text-slate-900">About the Role</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{job.description}</p>

                    <h3 className="mt-5 text-xs font-bold text-slate-900">What We're Looking For</h3>
                    <ul className="mt-3 flex flex-col gap-2.5">
                        {job.requirements.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-xs text-slate-700">
                                <span
                                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                                    style={{ background: department.soft }}
                                    aria-hidden="true"
                                >
                                    <span
                                        className="h-1.5 w-1.5 rounded-full"
                                        style={{ background: department.main }}
                                    />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>

                    {/* Buttons */}
                    <div className="mt-6 flex gap-3">
                        <button
                            type="button"
                            onClick={handleApply}
                            className="clickable-grow flex h-12 flex-1 items-center justify-center gap-2 text-xs font-bold text-white"
                            style={{
                                borderRadius: "16px",
                                background: department.main,
                                boxShadow: `0 8px 20px ${department.alpha(0.35)}`,
                            }}
                        >
                            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                            Apply Now
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="clickable-grow h-12 px-6 text-xs font-bold text-slate-600"
                            style={{ borderRadius: "16px", background: "rgb(241, 245, 249)" }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body,
    );
}