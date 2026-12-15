import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Building2, Check, Edit3, LogOut, Mail, User, X } from "lucide-react";
import { PageContainer, ProfileAvatar } from "@/components";
import { APP_CONFIG } from "@/config/app.config";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getNavColor } from "@/style/navColors";

const BRAND_COLOR = "#059669";
const ROLES = ["Employee", "Manager", "HR", "Admin", "Director"];

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const initialName = user?.fullName || user?.name || "Employee";
    const initialRole = user?.role || "Employee";
    const companyName = user?.companyName || user?.company || APP_CONFIG.company;
    const email = user?.email || "—";

    const [isEditing, setIsEditing] = useState(false);
    const [displayName, setDisplayName] = useState(initialName);
    const [role, setRole] = useState(initialRole);
    const [savedToast, setSavedToast] = useState(false);

    if (!user) return null;

    const handleSave = () => {
        setIsEditing(false);
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 2000);
    };

    const handleCancel = () => {
        setDisplayName(initialName);
        setRole(initialRole);
        setIsEditing(false);
    };

    const handleSignOut = async () => {
        if (logout) {
            await logout();
        }
        navigate(ROUTES.LOGIN, { replace: true });
    };

    const details = [
        { label: "Full Name", value: displayName, icon: User },
        { label: "Email", value: email, icon: Mail },
        { label: "Organization", value: companyName, icon: Building2 },
        { label: "Role", value: role, icon: Briefcase },
    ];

    return (
        <PageContainer className="max-w-4xl">
            <div>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="clickable-grow mb-6 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                    <ArrowLeft size={15} />
                    Back
                </button>

                {/* Main profile card */}
                <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                    <div
                        className="relative h-28"
                        style={{ background: `linear-gradient(135deg, ${BRAND_COLOR}cc, ${BRAND_COLOR}55)` }}
                    >
                        <div
                            className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                                backgroundSize: "40px 40px",
                            }}
                        />
                    </div>

                    <div className="px-6 pb-8 sm:px-8">
                        <div className="-mt-9 flex items-end justify-between gap-4">
                            <div className="rounded-2xl border-4 border-white shadow-[0_8px_24px_rgba(5,150,105,0.35)]">
                                <ProfileAvatar
                                    name={displayName}
                                    src={user.avatarUrl}
                                    size={76}
                                    shape="squircle"
                                    variant="gradient"
                                    color={getNavColor("brand")}
                                />
                            </div>

                            <div className="flex items-center gap-2 pb-1">
                                {isEditing ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleSave}
                                            className="clickable-grow inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                                            style={{ background: BRAND_COLOR }}
                                        >
                                            <Check size={14} />
                                            Save
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                            aria-label="Cancel edit"
                                            className="clickable-grow inline-flex items-center rounded-xl bg-gray-100 px-3 py-2 text-sm text-gray-500 hover:bg-gray-200"
                                        >
                                            <X size={14} />
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(true)}
                                        className="clickable-grow inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                                    >
                                        <Edit3 size={14} />
                                        Edit Profile
                                    </button>
                                )}
                            </div>
                        </div>

                        {savedToast && (
                            <div className="fade-in mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                                <Check size={14} />
                                Profile saved!
                            </div>
                        )}

                        <div className="mt-4">
                            {isEditing ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                            Display Name
                                        </label>
                                        <div className="relative">
                                            <User
                                                size={15}
                                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                            />
                                            <input
                                                value={displayName}
                                                onChange={(e) => setDisplayName(e.target.value)}
                                                autoFocus
                                                className="w-full rounded-xl border-[1.5px] border-emerald-600 bg-gray-50 py-2.5 pl-10 pr-4 text-[0.95rem] text-gray-900 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                            Role
                                        </label>
                                        <select
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                            className="w-full appearance-none rounded-xl border-[1.5px] border-emerald-600 bg-gray-50 px-4 py-2.5 text-[0.95rem] text-gray-900 outline-none"
                                        >
                                            {ROLES.map((r) => (
                                                <option key={r} value={r}>
                                                    {r}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                                        {displayName}
                                    </h1>
                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                                            <Briefcase size={12} />
                                            {role}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                                            <Building2 size={12} />
                                            {companyName}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Account details */}
                {!isEditing && (
                    <div className="mt-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                        <h2 className="mb-3 text-base font-bold text-gray-700">Account Details</h2>
                        <div className="divide-y divide-gray-50">
                            {details.map(({ label, value, icon: Icon }) => (
                                <div key={label} className="flex items-center gap-4 py-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                        <Icon size={15} />
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                            {label}
                                        </div>
                                        <div className="mt-0.5 text-[0.95rem] font-medium text-gray-900">{value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Sign out */}
                <div className="mt-5">
                    <button
                        type="button"
                        onClick={handleSignOut}
                        className="clickable-grow flex w-full items-center justify-center gap-2 rounded-2xl border-[1.5px] border-red-300 bg-red-50 py-3.5 text-[0.95rem] font-bold text-red-500 hover:bg-red-100/70"
                    >
                        <LogOut size={17} />
                        Sign Out
                    </button>
                </div>
            </div>
        </PageContainer>
    );
}
