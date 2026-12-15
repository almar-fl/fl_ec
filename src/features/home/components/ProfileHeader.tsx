/**
 * ProfileHeader.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Top part of both popups: avatar, name, job title and a
 * department pill.
 *
 * PROPS
 *  - name, role, pill (text)
 *  - tone   : TONE NAME (avatar color + pill color)
 *  - src    : optional photo (e.g. person.avatarUrl)
 *  - avatar : <ProfileAvatar> settings chosen by the popup, e.g.
 *             { size: "4.375rem", variant: "outline", className: ANIMATION.TILT }.
 *             Anything left out uses the avatar defaults.
 *
 * TO CHANGE X, EDIT Y
 *  - Avatar size / shape / look / animation -> the `avatar` prop (set in the modal)
 *  - Pill size                              -> the `large` option in TonePill.jsx
 * ---------------------------------------------------------------
 */
import { ProfileAvatar } from "@/components";
import TonePill from "./TonePill";
import { getTone } from "../config/tones";

export default function ProfileHeader({ name, role, pill, tone = "brand", src, avatar = {} }: any) {
    return (
        <div className="flex items-center gap-4 pr-10">
            <ProfileAvatar name={name} src={src} color={getTone(tone)} {...avatar} />

            <div className="min-w-0">
                <h2 className="break-words text-xl font-bold leading-tight text-slate-900">{name}</h2>
                <p className="text-slate-500">{role}</p>
                {pill && (
                    <TonePill tone={tone} solid large className="mt-1.5">{pill}</TonePill>
                )}
            </div>
        </div>
    );
}