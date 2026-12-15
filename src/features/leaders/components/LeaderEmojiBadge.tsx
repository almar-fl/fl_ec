/*
 * LeaderEmojiBadge.jsx
 * ------------------------------------------------------------------
 * Small white circle with an emoji, placed on the bottom-right corner
 * of a leader's photo (the department / role emoji from the data).
 *
 * It positions itself with `absolute`, so its PARENT must be
 * `position: relative` and as big as the photo (see LeaderCard.jsx and
 * LeaderModal.jsx, where it sits next to <ProfileAvatar>).
 *
 * Props:
 *  emoji         the emoji to show (leader.emoji)
 *  avatarSize    size of the photo in px; the badge scales with it
 *
 * To make the badge bigger / smaller -> edit BADGE_RATIO below.
 * To move it closer to / further from the corner -> edit OFFSET_RATIO.
 * ------------------------------------------------------------------
 */

/* ---------- Settings ---------- */
const BADGE_RATIO = 0.42; // badge size = photo size x 0.42
const OFFSET_RATIO = 0.2; // how far the badge sticks out of the corner

export default function LeaderEmojiBadge({ emoji, avatarSize = 70 }) {
    const badgeSize = Math.round(avatarSize * BADGE_RATIO);

    return (
        <span
            aria-hidden="true"
            className="absolute flex items-center justify-center rounded-full bg-white"
            style={{
                width: badgeSize,
                height: badgeSize,
                right: -badgeSize * OFFSET_RATIO,
                bottom: -badgeSize * OFFSET_RATIO,
                fontSize: badgeSize * 0.5,
                boxShadow: "0 2px 6px rgba(15, 23, 42, 0.2)",
            }}
        >
            {emoji}
        </span>
    );
}