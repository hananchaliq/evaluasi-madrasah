import {
    getGuidesForRole,
    resolveActiveGuide,
} from "@/config/menuGuides";
import { Link } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import {
    HiOutlineBookOpen,
    HiOutlineCheckCircle,
    HiOutlineChevronDown,
    HiOutlineChevronUp,
    HiOutlineLightBulb,
    HiOutlineMagnifyingGlass,
    HiOutlineQuestionMarkCircle,
    HiOutlineSparkles,
    HiOutlineXMark,
} from "react-icons/hi2";

const ROLE_LABELS = {
    admin: "Administrator",
    teacher: "Guru (Asatidz)",
    student: "Siswa",
};

/**
 * Hook sinkronisasi state drawer panduan dan banner ringkas per halaman.
 */
export function useMenuGuide(role) {
    const activeGuide = useMemo(() => resolveActiveGuide(role), [role]);
    const roleGuides = useMemo(() => getGuidesForRole(role), [role]);
    const [drawerOpen, setDrawerOpen] = useState(false);

    return {
        activeGuide,
        roleGuides,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
    };
}

/**
 * Tombol trigger "? Panduan" di header tiap halaman.
 */
export function MenuGuideButton({ onClick, variant = "v2" }) {
    if (variant === "classic") {
        return (
            <button
                type="button"
                onClick={onClick}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:text-sm"
                aria-label="Buka panduan fitur menu ini"
            >
                <HiOutlineQuestionMarkCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="hidden sm:inline">Panduan Menu</span>
                <span className="sm:hidden">Panduan</span>
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            className="motion-press inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800 sm:text-sm"
            aria-label="Buka panduan fitur menu ini"
        >
            <HiOutlineQuestionMarkCircle className="h-4 w-4 shrink-0 text-green-700 dark:text-green-500" />
            <span>Panduan</span>
        </button>
    );
}

/**
 * Banner panduan ringkas (bisa dilipat/dibuka) di atas konten setiap halaman
 * agar pengguna awam langsung memahami fungsi & langkah pada menu yang sedang dibuka.
 */
export function MenuGuideBanner({ guide, onOpenFull, variant = "v2" }) {
    const storageKey = `makn-guide-collapsed:${guide.key}`;
    const [collapsed, setCollapsed] = useState(() => {
        if (typeof window === "undefined") return false;
        try {
            return window.localStorage.getItem(storageKey) === "1";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            setCollapsed(window.localStorage.getItem(storageKey) === "1");
        } catch {
            setCollapsed(false);
        }
    }, [storageKey]);

    const toggleCollapse = () => {
        const next = !collapsed;
        setCollapsed(next);
        try {
            window.localStorage.setItem(storageKey, next ? "1" : "0");
        } catch {
            // Ignore storage restrictions
        }
    };

    if (variant === "classic") {
        return (
            <div className="mb-5 rounded-xl border border-slate-200 bg-white shadow-sm print:hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                            <HiOutlineBookOpen className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800 sm:text-sm">
                                Panduan Cepat: {guide.title}
                            </p>
                            {collapsed && (
                                <p className="truncate text-xs text-slate-500">
                                    {guide.shortSummary}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onOpenFull}
                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                        >
                            Lihat Semua Fitur
                        </button>
                        <button
                            type="button"
                            onClick={toggleCollapse}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                            aria-expanded={!collapsed}
                        >
                            {collapsed ? (
                                <>
                                    <span>Tampilkan</span>
                                    <HiOutlineChevronDown className="h-3.5 w-3.5" />
                                </>
                            ) : (
                                <>
                                    <span>Ringkas</span>
                                    <HiOutlineChevronUp className="h-3.5 w-3.5" />
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {!collapsed && (
                    <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3.5 text-xs text-slate-600 sm:text-sm">
                        <p className="leading-relaxed text-slate-700">
                            {guide.shortSummary}
                        </p>
                        {guide.steps?.length > 0 && (
                            <ol className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                                {guide.steps.map((step, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-2 text-xs text-slate-600"
                                    >
                                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-white">
                                            {idx + 1}
                                        </span>
                                        <span className="leading-snug">
                                            {step}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        )}
                    </div>
                )}
            </div>
        );
    }

    // Variant v2: 60% White · 30% Black/Charcoal · 10% Green (Light & Dark)
    return (
        <div className="motion-enter mb-5 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950">
                        <HiOutlineBookOpen className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                        <p className="font-display text-xs font-bold text-zinc-950 dark:text-zinc-50 sm:text-sm">
                            Panduan Menu: {guide.title}
                        </p>
                        {collapsed && (
                            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                {guide.shortSummary}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onOpenFull}
                        className="motion-press rounded-lg bg-green-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                    >
                        Panduan Lengkap
                    </button>
                    <button
                        type="button"
                        onClick={toggleCollapse}
                        className="motion-press inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        aria-expanded={!collapsed}
                    >
                        {collapsed ? (
                            <>
                                <span>Buka</span>
                                <HiOutlineChevronDown className="h-3.5 w-3.5" />
                            </>
                        ) : (
                            <>
                                <span>Ringkas</span>
                                <HiOutlineChevronUp className="h-3.5 w-3.5" />
                            </>
                        )}
                    </button>
                </div>
            </div>

            {!collapsed && (
                <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3.5 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#17171B] dark:text-zinc-300 sm:text-sm">
                    <p className="leading-relaxed">{guide.shortSummary}</p>
                    {guide.steps?.length > 0 && (
                        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                            {guide.steps.map((step, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400"
                                >
                                    <span className="num-clean mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                                        {idx + 1}
                                    </span>
                                    <span className="leading-snug">{step}</span>
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            )}
        </div>
    );
}

/**
 * Slide-over Drawer Panduan Lengkap:
 * - Tab 1: Panduan mendalam untuk menu yang sedang dibuka (langkah, fitur, tips).
 * - Tab 2: Daftar panduan seluruh menu pada peran pengguna (bisa dicari & langsung diklik).
 */
export function MenuGuideDrawer({
    isOpen,
    onClose,
    activeGuide,
    roleGuides,
    role,
    variant = "v2",
}) {
    const [tab, setTab] = useState("current");
    const [selectedGuide, setSelectedGuide] = useState(activeGuide);
    const [search, setSearch] = useState("");

    useEffect(() => {
        setSelectedGuide(activeGuide);
        setTab("current");
    }, [activeGuide, isOpen]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const filteredGuides = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return roleGuides;
        return roleGuides.filter(
            (g) =>
                g.title.toLowerCase().includes(q) ||
                g.shortSummary.toLowerCase().includes(q) ||
                g.category.toLowerCase().includes(q) ||
                g.features.some(
                    (f) =>
                        f.name.toLowerCase().includes(q) ||
                        f.detail.toLowerCase().includes(q),
                ),
        );
    }, [roleGuides, search]);

    if (!isOpen) {
        return null;
    }

    const isV2 = variant === "v2";
    const guide = selectedGuide || activeGuide;

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end print:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Panduan Fitur dan Menu"
        >
            {/* Backdrop */}
            <div
                className="motion-fade fixed inset-0 bg-black/50 backdrop-blur-[2px]"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer Panel */}
            <div
                className={`motion-drawer relative z-10 flex h-full w-full max-w-lg flex-col shadow-2xl ${
                    isV2
                        ? "border-l border-zinc-200 bg-white text-zinc-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-50"
                        : "border-l border-slate-200 bg-white text-slate-900"
                }`}
            >
                {/* Header */}
                <div
                    className={`flex items-start justify-between gap-4 border-b px-5 py-4 ${
                        isV2
                            ? "border-zinc-200 bg-[#111113] text-white dark:border-zinc-800 dark:bg-[#0A0A0B]"
                            : "border-slate-200 bg-slate-900 text-white"
                    }`}
                >
                    <div>
                        <p className="text-xs font-semibold text-green-400">
                            Panduan Pengguna · {ROLE_LABELS[role] || "Pengguna"}
                        </p>
                        <h2 className="font-display mt-0.5 text-lg font-bold tracking-tight text-white">
                            {tab === "current"
                                ? guide.title
                                : `Semua Menu ${ROLE_LABELS[role] || ""}`}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        aria-label="Tutup panduan"
                    >
                        <HiOutlineXMark className="h-5 w-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div
                    className={`flex border-b px-5 ${
                        isV2
                            ? "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#17171B]"
                            : "border-slate-200 bg-slate-50"
                    }`}
                >
                    <button
                        type="button"
                        onClick={() => setTab("current")}
                        className={`relative px-3 py-3 text-xs font-semibold transition sm:text-sm ${
                            tab === "current"
                                ? isV2
                                    ? "text-zinc-950 dark:text-white"
                                    : "text-emerald-700"
                                : isV2
                                  ? "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                                  : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        Panduan Menu Ini
                        {tab === "current" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-600" />
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => setTab("all")}
                        className={`relative px-3 py-3 text-xs font-semibold transition sm:text-sm ${
                            tab === "all"
                                ? isV2
                                    ? "text-zinc-950 dark:text-white"
                                    : "text-emerald-700"
                                : isV2
                                  ? "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                                  : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        Semua Menu ({roleGuides.length})
                        {tab === "all" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-600" />
                        )}
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-5 py-5">
                    {tab === "current" ? (
                        <div className="space-y-6">
                            {/* Summary */}
                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <span
                                        className={`text-xs font-semibold ${
                                            isV2
                                                ? "text-green-700 dark:text-green-500"
                                                : "text-emerald-700"
                                        }`}
                                    >
                                        {guide.category}
                                    </span>
                                    {guide.key !== activeGuide.key && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedGuide(activeGuide)
                                            }
                                            className="text-xs font-semibold underline underline-offset-2 opacity-75 hover:opacity-100"
                                        >
                                            Kembali ke menu aktif
                                        </button>
                                    )}
                                </div>
                                <p
                                    className={`mt-1.5 text-sm leading-relaxed ${
                                        isV2
                                            ? "text-zinc-700 dark:text-zinc-300"
                                            : "text-slate-700"
                                    }`}
                                >
                                    {guide.shortSummary}
                                </p>
                            </div>

                            {/* Steps */}
                            {guide.steps?.length > 0 && (
                                <div>
                                    <h3 className="font-display mb-3 text-sm font-bold">
                                        Langkah Penggunaan
                                    </h3>
                                    <ol className="space-y-2.5">
                                        {guide.steps.map((step, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3 text-sm"
                                            >
                                                <span
                                                    className={`num-clean mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                                        isV2
                                                            ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                                                            : "bg-slate-800 text-white"
                                                    }`}
                                                >
                                                    {idx + 1}
                                                </span>
                                                <span
                                                    className={`leading-relaxed ${
                                                        isV2
                                                            ? "text-zinc-700 dark:text-zinc-300"
                                                            : "text-slate-700"
                                                    }`}
                                                >
                                                    {step}
                                                </span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            )}

                            {/* Features */}
                            {guide.features?.length > 0 && (
                                <div>
                                    <h3 className="font-display mb-3 text-sm font-bold">
                                        Penjelasan Fitur pada Menu Ini
                                    </h3>
                                    <div
                                        className={`divide-y rounded-xl border ${
                                            isV2
                                                ? "divide-zinc-200 border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800"
                                                : "divide-slate-200 border-slate-200"
                                        }`}
                                    >
                                        {guide.features.map((feat, idx) => (
                                            <div key={idx} className="p-3.5">
                                                <div className="flex items-center gap-2 text-sm font-semibold">
                                                    <HiOutlineCheckCircle className="h-4 w-4 shrink-0 text-green-600 dark:text-green-500" />
                                                    <span>{feat.name}</span>
                                                </div>
                                                <p
                                                    className={`mt-1 pl-6 text-xs leading-relaxed ${
                                                        isV2
                                                            ? "text-zinc-600 dark:text-zinc-400"
                                                            : "text-slate-600"
                                                    }`}
                                                >
                                                    {feat.detail}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Tips */}
                            {guide.tips?.length > 0 && (
                                <div
                                    className={`rounded-xl border p-4 ${
                                        isV2
                                            ? "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#17171B]"
                                            : "border-emerald-200 bg-emerald-50/70"
                                    }`}
                                >
                                    <div className="flex items-center gap-2 text-xs font-bold">
                                        <HiOutlineLightBulb className="h-4 w-4 text-green-700 dark:text-green-500" />
                                        <span>Catatan Penting</span>
                                    </div>
                                    <ul
                                        className={`mt-2 space-y-1.5 text-xs leading-relaxed ${
                                            isV2
                                                ? "text-zinc-700 dark:text-zinc-300"
                                                : "text-emerald-900"
                                        }`}
                                    >
                                        {guide.tips.map((tip, idx) => (
                                            <li key={idx}>• {tip}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Direct jump if inspecting another menu */}
                            {guide.key !== activeGuide.key &&
                                guide.routeName &&
                                route().has(guide.routeName) &&
                                guide.routeName !== "admin.imports.show" && (
                                    <div className="pt-1">
                                        <Link
                                            href={route(guide.routeName)}
                                            onClick={onClose}
                                            className="motion-press inline-flex w-full items-center justify-center rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                        >
                                            Buka Menu {guide.title}
                                        </Link>
                                    </div>
                                )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="relative">
                                <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari menu atau fitur..."
                                    className={`h-10 w-full rounded-lg border pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-600 ${
                                        isV2
                                            ? "border-zinc-200 bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 dark:border-zinc-800 dark:bg-[#17171B] dark:text-white"
                                            : "border-slate-300 bg-white text-slate-900"
                                    }`}
                                />
                            </div>

                            <div className="space-y-2">
                                {filteredGuides.map((item) => {
                                    const isCurrent =
                                        item.key === activeGuide.key;
                                    return (
                                        <button
                                            key={item.key}
                                            type="button"
                                            onClick={() => {
                                                setSelectedGuide(item);
                                                setTab("current");
                                            }}
                                            className={`w-full rounded-xl border p-3.5 text-left transition ${
                                                isCurrent
                                                    ? isV2
                                                        ? "border-green-700 bg-green-700/5 dark:border-green-500 dark:bg-green-500/10"
                                                        : "border-emerald-500 bg-emerald-50/60"
                                                    : isV2
                                                      ? "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-[#17171B]"
                                                      : "border-slate-200 hover:bg-slate-50"
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-display text-sm font-bold">
                                                    {item.title}
                                                </span>
                                                <span
                                                    className={`text-[11px] font-semibold ${
                                                        isCurrent
                                                            ? "text-green-700 dark:text-green-400"
                                                            : "text-zinc-400"
                                                    }`}
                                                >
                                                    {isCurrent
                                                        ? "Sedang dibuka"
                                                        : item.category}
                                                </span>
                                            </div>
                                            <p
                                                className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                                                    isV2
                                                        ? "text-zinc-600 dark:text-zinc-400"
                                                        : "text-slate-600"
                                                }`}
                                            >
                                                {item.shortSummary}
                                            </p>
                                        </button>
                                    );
                                })}

                                {filteredGuides.length === 0 && (
                                    <div className="py-10 text-center text-sm text-zinc-500">
                                        <HiOutlineSparkles className="mx-auto mb-2 h-6 w-6 opacity-50" />
                                        Tidak ada panduan yang cocok dengan kata
                                        kunci tersebut.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
