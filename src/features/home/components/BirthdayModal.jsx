/**
 * BirthdayModal.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Profile popup for a clicked celebrant. Color follows the
 * person's DEPARTMENT. There is no action button.
 *
 * SHOWS
 *  - Under the name : "Company · Head Office" or "Company · Site name"
 *  - Celebrant box  : "<Month> Celebrant" only (no extra text)
 *  - Details        : the location only (Head Office or the site name)
 *
 * PROPS: person (null = closed), onClose
 *
 * ANIMATIONS
 *  - avatar tilt     -> AVATAR.className
 *  - celebrant box   -> pulse-loop
 *  - corner circle   -> pulse-loop (inside Modal)
 *  - confetti        -> pops when the popup opens, from the anchor at the bottom
 *
 * NOTE: sections with no data (fun fact, interests) are hidden.
 *
 * TO CHANGE X, EDIT Y
 *  - Avatar size / look / animation -> AVATAR below
 *  - Line under the name            -> the `role` prop on <ProfileHeader>
 *  - Where the confetti starts      -> move the <div ref={confettiOriginRef} />
 * ---------------------------------------------------------------
 */
import { useEffect, useRef } from "react";
import { MapPin, Sparkles } from "lucide-react";
import { Modal } from "@/components";
import ProfileHeader from "./ProfileHeader";
import InfoRow from "./InfoRow";
import { getTone } from "../config/tones";
import { getDepartmentTone } from "../config/departments";
import { ANIMATION } from "@/constants/animations";
import { burstConfetti } from "@/utils/confetti";
import { currentMonthName } from "@/utils/date";

// 4.375rem = 70px on screen (4.375rem x 20px root x 0.8 zoom).
const AVATAR = { size: "4.375rem", variant: "outline", className: ANIMATION.TILT };

export default function BirthdayModal({ person, onClose }) {
    const confettiOriginRef = useRef(null);

    // Confetti as soon as the popup opens.
    useEffect(() => {
        if (!person) return;
        burstConfetti(confettiOriginRef.current);
    }, [person]);

    const toneName = getDepartmentTone(person?.department);
    const tone = getTone(toneName);

    // "Forest Lake Development Inc. · Head Office" / "... · San Jacinto Memorial Park"
    const subtitle = [person?.company, person?.locationLabel].filter(Boolean).join(" · ");

    return (
        <Modal
            open={Boolean(person)}
            onClose={onClose}
            label={person ? `${person.name} profile` : "Profile"}
            accentColor={tone.soft}
        >
            {person && (
                <>
                    <ProfileHeader
                        name={person.name}
                        role={subtitle}
                        // pill={person.department}
                        tone={toneName}
                        src={person.avatarUrl}
                        avatar={AVATAR}
                    />

                    {/* Celebrant box: title only */}
                    <div
                        className="pulse-loop flex items-center gap-4 rounded-2xl p-5"
                        style={{ background: tone.tint, "--pulse-scale": 1.03, "--pulse-duration": "3s" }}
                    >
                        <span aria-hidden="true" className="text-4xl">🎂</span>
                        <p className="text-lg font-bold" style={{ color: tone.deep }}>
                            {currentMonthName()} Celebrant 🎉
                        </p>
                    </div>

                    {/* Details: only the location (Head Office or the site name) */}
                    {person.locationLabel && (
                        <div className="space-y-2">
                            <InfoRow icon={MapPin} color={tone.main}>{person.locationLabel}</InfoRow>
                        </div>
                    )}

                    {person.funFact && (
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <p className="mb-1 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-wide text-slate-400">
                                <Sparkles className="size-3" aria-hidden="true" /> Fun fact
                            </p>
                            <p className="text-slate-700">✨ {person.funFact}</p>
                        </div>
                    )}

                    {person.interests?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {person.interests.map((interest) => (
                                <span
                                    key={interest}
                                    className="rounded-full px-3 py-1 text-sm font-bold"
                                    style={{ background: tone.soft, color: tone.main }}
                                >
                                    {interest}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Confetti starts from this (invisible) anchor at the bottom */}
                    <div ref={confettiOriginRef} aria-hidden="true" />
                </>
            )}
        </Modal>
    );
}