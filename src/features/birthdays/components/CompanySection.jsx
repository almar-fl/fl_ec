/**
 * CompanySection.jsx
 * ---------------------------------------------------------------
 * PURPOSE: One collapsible block, e.g. "FLDI · Head Office" or
 * "FLDI · Site" (header + grid of celebrant cards).
 *
 * PROPS
 *  - section  : { id, companyId, title, count, celebrants } (from useBirthdays)
 *  - isOpen   : whether the body is expanded
 *  - onToggle : called when the header is clicked
 *
 * HOW THE COLLAPSE ANIMATION WORKS
 *  The body is a CSS grid whose row goes 0fr <-> 1fr. This animates to the
 *  content's REAL height (no fixed max-height needed), while the content
 *  also fades. The arrow rotates.
 *
 * TO CHANGE X, EDIT Y
 *  - Speed of expand/collapse -> SLIDE_MS / the cubic-bezier below
 *  - Cards per row            -> the grid classes on the cards container
 *  - Section color            -> features/birthdays/config/companyColors.js
 * ---------------------------------------------------------------
 */
import { Cake } from "lucide-react";
import { getCompanyColor } from "@/features/birthdays/config/companyColors";
import CelebrantCard from "./CelebrantCard";

const SLIDE_MS = 350;

export default function CompanySection({ section, isOpen, onToggle }) {
    const color = getCompanyColor(section.companyId);
    const panelId = `birthday-panel-${section.id}`;

    return (
        <section
            style={{
                borderRadius: 28,
                overflow: "hidden",
                background: color.alpha(0.04),
                border: `1px solid ${color.alpha(0.15)}`,
                boxShadow: "var(--card-shadow)",
            }}
        >
            {/* ===== Header (click to expand / collapse) ===== */}
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center gap-4 p-5 text-left"
                style={{
                    background: `linear-gradient(90deg, ${color.alpha(0.14)}, ${color.alpha(0.05)})`,
                }}
            >
                <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-white"
                    style={{
                        borderRadius: 14,
                        background: color.main,
                        boxShadow: `0 6px 14px ${color.alpha(0.35)}`,
                    }}
                >
                    <Cake size={18} />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="break-words text-[0.85rem] font-bold leading-tight text-black">
                        {section.title}
                    </p>
                    <p className="text-[0.65rem] font-semibold" style={{ color: color.main }}>
                        {section.count} {section.count === 1 ? "celebrant" : "celebrants"} this month
                    </p>
                </div>

                {/* Solid triangle: points right when closed, down when open */}
                <svg
                    width="14"
                    height="12"
                    viewBox="0 0 14 12"
                    aria-hidden="true"
                    style={{
                        flexShrink: 0,
                        transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)",
                        transition: `transform ${SLIDE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                    }}
                >
                    <polygon points="0,0 14,0 7,12" fill={color.main} />
                </svg>
            </button>

            {/* ===== Collapsible body ===== */}
            <div
                id={panelId}
                aria-hidden={!isOpen}
                style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: `grid-template-rows ${SLIDE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                }}
            >
                <div style={{ minHeight: 0, overflow: "hidden" }}>
                    <div
                        className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                        style={{
                            background: color.alpha(0.06),
                            opacity: isOpen ? 1 : 0,
                            transition: `opacity ${SLIDE_MS - 100}ms ease-out`,
                        }}
                    >
                        {section.celebrants.map((celebrant) => (
                            <CelebrantCard key={celebrant.id} celebrant={celebrant} color={color} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}