export const ecTypeScale = {
    display: {
        cls: "text-[2.5rem] font-black tracking-[-0.04em] leading-tight text-slate-900",
        tag: "h1",
        spec: "2.5rem / 900 / -0.04em",
    },
    h1: {
        cls: "text-2xl font-extrabold tracking-[-0.03em] leading-snug text-slate-900",
        tag: "h1",
        spec: "1.5rem / 800 / -0.03em",
    },
    h2: {
        cls: "text-xl font-extrabold tracking-[-0.02em] leading-snug text-slate-900",
        tag: "h2",
        spec: "1.25rem / 800 / -0.02em",
    },
    h3: {
        cls: "text-base font-extrabold tracking-[-0.01em] leading-snug text-slate-900",
        tag: "h3",
        spec: "1rem / 800 / -0.01em",
    },
    bodyLg: {
        cls: "text-[0.95rem] text-slate-700 leading-relaxed",
        tag: "p",
        spec: "0.95rem / 400",
    },
    body: {
        cls: "text-sm text-slate-700 leading-relaxed",
        tag: "p",
        spec: "0.875rem / 400",
    },
    caption: {
        cls: "text-[0.78rem] font-medium text-gray-500",
        tag: "p",
        spec: "0.78rem / 500",
    },
    overline: {
        cls: "text-[0.68rem] font-bold tracking-[0.1em] uppercase text-gray-400",
        tag: "p",
        spec: "0.68rem / 700 / 0.1em",
    },
};

export const ecElevation = {
    0: "border border-gray-100",
    1: "shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100/80",
    2: "shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100",
    3: "shadow-[0_16px_48px_rgba(15,23,42,0.16)] border border-gray-100",
};

export const BOOKING_STATUSES = ["approved", "checkedIn", "pending", "rejected", "expired"];
export const CONTENT_STATUSES = ["live", "upcoming", "published", "recurring", "draft"];
