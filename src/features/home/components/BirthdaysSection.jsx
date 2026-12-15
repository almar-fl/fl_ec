/**
 * BirthdaysSection.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Birthdays column: up to 5 random celebrants for the month.
 * Click one to open a profile popup (no button inside it).
 *
 * PROPS: people (from getBirthdayCelebrants)
 *
 * ANIMATIONS: cards and "View all" -> slide on hover
 * COLORS: avatar follows the DEPARTMENT (config/departments.js)
 *
 * TO CHANGE X, EDIT Y
 *  - How many / which month -> services/birthdays.service.js
 *  - Avatar look            -> props on <ProfileAvatar>
 *  - Photos                 -> "photo" file name in birthdays.data.json
 * ---------------------------------------------------------------
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cake } from "lucide-react";
import { Card, ProfileAvatar, SectionHeader } from "@/components";
import BirthdayModal from "./BirthdayModal";
import { getTone } from "../config/tones";
import { getDepartmentTone } from "../config/departments";
import { currentMonthName } from "@/utils/date";

export default function BirthdaysSection({ people = [] }) {
    const [selected, setSelected] = useState(null); // clicked celebrant (null = popup closed)
    const month = currentMonthName();
    const brand = getTone("brand");

    return (
        <section aria-label="Birthdays" className="flex min-w-0 flex-col gap-5">
            <SectionHeader
                icon={Cake}
                color={brand.main}
                title="Birthdays"
                accessory={<span aria-hidden="true">🎂</span>}
                subtitle={`${month} Celebrants`}
                action={
                    <Link
                        to="/birthdays"
                        className="clickable-slide inline-flex items-center gap-1.5 text-sm font-bold"
                        style={{ color: getTone("emerald").main }}
                    >
                        View all <ArrowRight className="size-4" /> <span aria-hidden="true" className="text-2xl">🐰</span>
                    </Link>
                }
            />

            <div className="flex flex-1 flex-col gap-4">
                {people.length === 0 && (
                    <Card className="text-center text-slate-400">No birthdays this month 🎈</Card>
                )}

                {people.map((p) => (
                    <Card
                        key={p.uid}
                        as="button"
                        type="button"
                        hover="slide"
                        className="w-full flex-1 text-left"
                        onClick={() => setSelected(p)}
                    >
                        <div className="flex items-center gap-3">
                            <ProfileAvatar
                                name={p.name}
                                src={p.avatarUrl}
                                color={getTone(getDepartmentTone(p.department))}
                            />
                            <div className="min-w-0 flex-1">
                                <p className="font-bold text-slate-900">{p.name}</p>
                                <p className="truncate text-sm text-slate-400">
                                    {p.locationLabel} · {month} Celebrant
                                </p>
                            </div>
                            <span aria-hidden="true" className="text-2xl">{p.emoji}</span>
                        </div>
                    </Card>
                ))}
            </div>

            <BirthdayModal person={selected} onClose={() => setSelected(null)} />
        </section>
    );
}