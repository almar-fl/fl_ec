/**
 * ProfileAvatar.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Reusable avatar. Shows the photo when `src` exists (and
 * loads), otherwise the initials. It has no animation logic and no
 * hard-coded look: the PAGE that uses it decides everything. Any prop
 * left out (or null) falls back to AVATAR_DEFAULTS.
 *
 * PROPS (all optional except name)
 *  - name          : full name, used for initials + accessible label
 *  - initials      : manual initials (overrides the computed ones)
 *  - src           : photo URL (e.g. user.avatarUrl). Empty/broken -> initials
 *  - color         : CSS color string OR tone object ({ main })
 *  - variant       : "outline" | "solid" | "gradient" (keys of AVATAR_VARIANTS)
 *  - shape         : "squircle" | "circle" | "square" (keys of AVATAR_SHAPES)
 *  - size          : "xs" | "sm" | "md" | "lg" | "xl" | "2xl", a number (px),
 *                    or any CSS length ("70px", "4.375rem")
 *  - borderWidth   : outline / photo ring thickness
 *  - initialsRatio : initials font size as a fraction of the avatar size
 *  - animation     : a CSS class (ANIMATION from constants/animations.js,
 *                    or any class of your own)
 *  - className / style : extras
 *
 * EXAMPLES
 *  <ProfileAvatar name={user.name} src={user.avatarUrl} />                    // all defaults
 *  <ProfileAvatar name="Sarah Khan" size="xl" shape="circle" />
 *  <ProfileAvatar name="Sarah Khan" size={70} variant="gradient"
 *                 color="#06b6d4" animation={ANIMATION.TILT} />
 *
 * TO CHANGE X, EDIT Y
 *  - Fallback values / sizes / shapes / looks -> config/avatar.config.js
 *  - Initials rule                            -> utils/string.js
 *  - Animations                               -> constants/animations.js + style/theme.css
 * ---------------------------------------------------------------
 */
import { cn } from "@/utils/cn";
import { getInitialsFromName } from "@/utils/string";
import { resolveColor } from "@/utils/color";
import {
    AVATAR_DEFAULTS,
    AVATAR_SHAPES,
    AVATAR_VARIANTS,
    resolveAvatarSize,
} from "@/config/avatar.config";
import { useImageFallback } from "@/hooks/useImageFallback";

export default function ProfileAvatar({
    name = "",
    initials,
    src,
    color,
    variant,
    shape,
    size,
    borderWidth,
    initialsRatio,
    animation,
    className,
    style,
}: any) {
    const { showImage, onError } = useImageFallback(src);

    // Page value wins; missing / null / unknown values use the default.
    const resolvedColor = resolveColor(color, AVATAR_DEFAULTS.color);
    const buildLook = AVATAR_VARIANTS[variant] ?? AVATAR_VARIANTS[AVATAR_DEFAULTS.variant];
    const radius = AVATAR_SHAPES[shape] ?? AVATAR_SHAPES[AVATAR_DEFAULTS.shape];
    const resolvedSize = resolveAvatarSize(size);
    const ratio = initialsRatio ?? AVATAR_DEFAULTS.initialsRatio;

    const look = buildLook({
        color: resolvedColor,
        borderWidth: borderWidth ?? AVATAR_DEFAULTS.borderWidth,
    });

    return (
        <div
            role="img"
            aria-label={name || "Profile"}
            className={cn(
                "flex shrink-0 select-none items-center justify-center overflow-hidden font-bold",
                animation,
                className
            )}
            style={{
                width: resolvedSize,
                height: resolvedSize,
                borderRadius: radius,
                fontSize: `calc(${resolvedSize} * ${ratio})`,
                ...(showImage ? look.photo : look.initials),
                ...style,
            }}
        >
            {showImage ? (
                <img src={src} alt="" className="h-full w-full object-cover" onError={onError} />
            ) : (
                initials ?? getInitialsFromName(name)
            )}
        </div>
    );
}