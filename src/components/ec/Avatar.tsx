import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

const SIZES: Record<AvatarSize, number> = { sm: 32, md: 40, lg: 48, xl: 60 };

export interface ECAvatarProps {
    initials: string;
    size?: AvatarSize;
    color?: string;
    src?: string;
    alt?: string;
    ring?: boolean;
}

export function ECAvatar({ initials, size = "md", color, src, alt, ring }: ECAvatarProps) {
    const px = SIZES[size] ?? SIZES.md;
    return (
        <span
            className={cn(
                "rounded-full inline-flex items-center justify-center overflow-hidden shrink-0 text-white font-extrabold",
                !color && "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-[0_2px_8px_rgba(16,185,129,0.35)]",
                ring && "border-2 border-white"
            )}
            style={{ width: px, height: px, fontSize: px * 0.35, background: color }}
        >
            {src ? <img src={src} alt={alt ?? initials} className="w-full h-full object-cover" /> : initials}
        </span>
    );
}

export interface ECAvatarGroupProps {
    people?: ECAvatarProps[];
    max?: number;
    size?: AvatarSize;
    children?: ReactNode;
}

export function ECAvatarGroup({ people = [], max = 4, size = "md" }: ECAvatarGroupProps) {
    const visible = people.slice(0, max);
    const overflow = people.length - visible.length;
    return (
        <span className="inline-flex -space-x-2">
            {visible.map((person, idx) => (
                <ECAvatar key={idx} {...person} size={size} ring />
            ))}
            {overflow > 0 && <ECAvatar initials={`+${overflow}`} size={size} color="#64748B" ring />}
        </span>
    );
}
