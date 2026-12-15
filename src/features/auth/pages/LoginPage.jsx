
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Logo } from "@/components";
import { ROUTES } from "@/constants/routes";
import { usePageTitle } from "@/hooks/usePageTitle";
import loginBackground from "@/assets/images/login-background.webp";
import alexcyLogo from "@/assets/images/Alexcy Logo.png";
import flLogo from "@/assets/images/fl-mcs.png";
import AuthLoading from "../components/AuthLoading";
import { useAuth } from "../hooks/useAuth";

// Logos displayed at the bottom of the panel.
const COMPANY_LOGOS = [
    { src: alexcyLogo, alt: "Alexcy Corporation" },
    { src: flLogo, alt: "Forest Lake" },
];

const LEGAL_LINKS = [
    { label: "Terms of use", href: "#" },
    { label: "Privacy & cookies", href: "#" },
];

const COPYRIGHT = "Forest Lake Memorial Parks";

function MicrosoftLogo({ size = 13 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 21 21"
            aria-hidden="true"
        >
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
        </svg>
    );
}

export default function LoginPage() {
    usePageTitle("Sign in");

    const { status, signIn, error } = useAuth();
    const [busy, setBusy] = useState(false);

    if (status === "authenticated") {
        return <Navigate to={ROUTES.HOME} replace />;
    }

    if (status === "loading") {
        return <AuthLoading />;
    }

    const handleSignIn = async () => {
        if (busy) return;

        setBusy(true);

        try {
            await signIn();
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="flex min-h-dvh w-full overflow-hidden bg-white">
            {/* Left sign-in panel */}
            <section className="relative flex min-h-dvh w-full shrink-0 flex-col bg-white px-[50px] md:w-[500px] md:min-w-[500px] md:max-w-[500px] md:px-[50px]">
                {/* Employee Connect logo */}
                <header className="hidden shrink-0 pt-[30px] sm:block">
                    <Logo className="h-[86px] w-[284px] max-w-none object-contain object-left" />
                </header>

                {/* Authentication content */}
                <main className="flex flex-1 flex-col justify-center py-[40px]">
                    <div className="mx-auto w-full max-w-[340px]">
                        <h1 className="text-center text-[30px] font-semibold leading-[38px] text-[#202124]">
                            Sign in
                        </h1>

                        <p className="mt-[6px] text-center text-[18px] leading-[24px] text-[#5f6368]">
                            to continue to{" "}
                            <strong className="font-semibold text-[#202124]">
                                EmployeeConnect
                            </strong>
                        </p>

                        {error && (
                            <p
                                role="alert"
                                className="mt-[16px] text-[14px] leading-[20px] text-rose-600"
                            >
                                {error}
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={handleSignIn}
                            disabled={busy}
                            className="mt-[24px] flex h-[44px] w-full items-center justify-center gap-[10px] border border-[#d6d6d6] bg-white px-[12px] text-[14px] text-[#202124] transition-colors hover:bg-[#f8f8f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107c41] disabled:cursor-wait disabled:opacity-60"
                        >
                            <MicrosoftLogo size={16} />
                            <span>
                                {busy ? "Redirecting to Microsoft..." : "Sign in with Microsoft"}
                            </span>
                        </button>

                        <div className="mt-[20px] flex items-center gap-[8px]">
                            <span className="h-px flex-1 bg-[#e6e6e6]" />
                            <span className="whitespace-nowrap text-[12px] text-[#777]">
                                Secured by Microsoft Entra ID
                            </span>
                            <span className="h-px flex-1 bg-[#e6e6e6]" />
                        </div>

                        <p className="mt-[20px] text-[12px] leading-[18px] text-[#777]">
                            Your organization uses Microsoft Entra ID for single sign-on.
                            You will be redirected to authenticate.
                        </p>
                    </div>
                </main>

                {/* Organization logos */}
                <div className="flex shrink-0 flex-wrap items-center justify-center gap-[28px] pb-[24px]">
                    {COMPANY_LOGOS.map((logo) => (
                        <img
                            key={logo.alt}
                            src={logo.src}
                            alt={logo.alt}
                            className="h-[48px] w-auto max-w-[90px] select-none object-contain"
                            draggable={false}
                        />
                    ))}
                </div>

                <footer className="flex shrink-0 items-center justify-center gap-[28px] border-t border-[#e9e9e9] py-[16px] text-[12px] text-[#777]">
                    {LEGAL_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="transition-colors hover:text-[#333] hover:underline"
                        >
                            {link.label}
                        </a>
                    ))}
                </footer>
            </section>

            {/* Right-side hero image */}
            <section
                className="relative hidden min-w-0 flex-1 overflow-hidden bg-[#e8eeeb] md:block"
                aria-label="Employee Connect welcome image"
            >
                <img
                    src={loginBackground}
                    alt=""
                    className="absolute inset-0 h-full w-full select-none object-cover object-center"
                    draggable={false}
                />

                {/* Subtle bottom gradient */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[90px]"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(0,0,0,0.42), transparent)",
                    }}
                />

                <p className="absolute bottom-[20px] right-[26px] text-[9px] text-white/80 md:right-[24px]">
                    © {new Date().getFullYear()} {COPYRIGHT}
                </p>
            </section>
        </div>
    );
}
