import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components";
import { getNavColor } from "@/style/navColors";

const BRAND = getNavColor("brand");

// Size of the spinner and thickness of its ring, in px
// (px values ignore the 20px root font size).
const RING_SIZE = 84;
const RING_WIDTH = 6;

/**
 * Full-screen "signing you in" state, shown while the automatic Microsoft
 * login is running. Outside MainLayout, so it sets its own background
 * (the same --page-background from style/theme.css).
 *
 * Parts, top to bottom: logo, gradient ring with a shield icon, title with
 * animated dots, a sliding progress bar, and a short hint.
 * The animations (auth-spin, auth-bar, auth-dot) are in style/theme.css.
 *
 * To change the wording, edit the texts below.
 * To change the colors, edit BRAND (a key from style/navColors.js).
 */
export default function AuthLoading() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="fade-in flex min-h-dvh flex-col items-center justify-center gap-[28px] p-4 text-center"
            style={{ background: "var(--page-background)" }}
        >
            {/* Logo */}
            <Logo className="max-w-[200px]" />

            {/* Spinner: soft track + rotating gradient arc + shield in the middle */}
            <div
                className="relative flex items-center justify-center"
                style={{ width: RING_SIZE, height: RING_SIZE }}
            >
                {/* Track (the faint full circle) */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        border: `${RING_WIDTH}px solid ${BRAND.alpha(0.15)}`,
                    }}
                />

                {/* Rotating arc: a conic gradient with the middle cut out (mask) */}
                <div
                    className="auth-spin absolute inset-0 rounded-full"
                    style={{
                        background: `conic-gradient(from 0deg, ${BRAND.alpha(0)} 0%, ${BRAND.alpha(0.2)} 40%, ${BRAND.main} 100%)`,
                        WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${RING_WIDTH}px), #000 calc(100% - ${RING_WIDTH - 1}px))`,
                        mask: `radial-gradient(farthest-side, transparent calc(100% - ${RING_WIDTH}px), #000 calc(100% - ${RING_WIDTH - 1}px))`,
                    }}
                />

                {/* Shield icon in a white disc */}
                <div
                    className="flex items-center justify-center rounded-full bg-white"
                    style={{
                        width: RING_SIZE - RING_WIDTH * 4,
                        height: RING_SIZE - RING_WIDTH * 4,
                        boxShadow: `0 6px 16px ${BRAND.alpha(0.25)}`,
                        color: BRAND.main,
                    }}
                >
                    <ShieldCheck size={28} />
                </div>
            </div>

            {/* Text */}
            <div>
                <p className="text-[22px] font-semibold text-slate-900">
                    Signing you in
                    <span aria-hidden="true">
                        {[0, 0.2, 0.4].map((delay) => (
                            <span
                                key={delay}
                                className="auth-dot"
                                style={{ "--dot-delay": `${delay}s` }}
                            >
                                .
                            </span>
                        ))}
                    </span>
                </p>
                <p className="mt-[6px] text-[15px] text-slate-500">
                    Securely connecting with your Microsoft account
                </p>
            </div>

            {/* Indeterminate progress bar */}
            <div
                className="overflow-hidden rounded-full"
                style={{ width: 160, height: 4, backgroundColor: BRAND.alpha(0.15) }}
            >
                <div
                    className="auth-bar h-full rounded-full"
                    style={{ width: "40%", backgroundColor: BRAND.main }}
                />
            </div>
        </div>
    );
}