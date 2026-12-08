import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { useMemo, useState } from "react";
import {
    HiOutlineAcademicCap,
    HiOutlineLockClosed,
    HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

export default function Dashboard({
    student,
    activePeriod,
    teachers = [],
    stats,
}) {
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const counts = useMemo(() => {
        const draft = teachers.filter((t) => t.status === "draft").length;
        const submitted = teachers.filter(
            (t) => t.status === "submitted",
        ).length;
        const pending = teachers.filter(
            (t) => t.status !== "submitted" && t.status !== "draft",
        ).length;

        return {
            all: teachers.length,
            pending,
            draft,
            submitted,
        };
    }, [teachers]);

    const filteredTeachers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return teachers.filter((item) => {
            if (statusFilter === "submitted" && item.status !== "submitted") {
                return false;
            }
            if (statusFilter === "draft" && item.status !== "draft") {
                return false;
            }
            if (
                statusFilter === "pending" &&
                (item.status === "submitted" || item.status === "draft")
            ) {
                return false;
            }

            if (!q) return true;

            const nameMatch = item.teacher?.nama?.toLowerCase().includes(q);
            const subjectMatch = (item.subjects || []).some((sub) =>
                String(sub).toLowerCase().includes(q),
            );
            return nameMatch || subjectMatch;
        });
    }, [teachers, statusFilter, searchQuery]);

    const totalTeachers = stats?.total_teachers ?? teachers.length;
    const completedCount = stats?.completed ?? counts.submitted;
    const completionPct =
        totalTeachers > 0
            ? Math.round((completedCount / totalTeachers) * 100)
            : 0;

    const filterTabs = [
        { key: "all", label: "Semua", count: counts.all },
        { key: "pending", label: "Belum Mulai", count: counts.pending },
        { key: "draft", label: "Draft", count: counts.draft },
        { key: "submitted", label: "Selesai", count: counts.submitted },
    ];

    const periodSubtitle = activePeriod
        ? `${activePeriod.nama}${activePeriod.is_anonymous ? " · Identitas Dirahasiakan" : ""}`
        : "Belum ada periode evaluasi aktif";

    return (
        <AuthenticatedLayout
            header="Evaluasi Pembelajaran"
            subtitle={periodSubtitle}
        >
            <Head title="Dashboard Siswa" />

            <div className="space-y-6">
                {/* HERO PROGRESS BAND: 60% WHITE/CARBON + 30% SOLID BLACK/WHITE ANCHOR + 10% GREEN BAR */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:grid-cols-12">
                    <div className="p-6 lg:col-span-7 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            <span>{student.kelas?.nama || "Kelas"}</span>
                            {student.kelas?.tingkatan?.nama && (
                                <>
                                    <span>·</span>
                                    <span>
                                        Tingkatan {student.kelas.tingkatan.nama}
                                    </span>
                                </>
                            )}
                            {activePeriod?.is_anonymous && (
                                <>
                                    <span>·</span>
                                    <span className="text-green-700 dark:text-green-500">
                                        Mode Anonim Aktif
                                    </span>
                                </>
                            )}
                        </div>

                        <h2 className="font-display mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                            Assalamu&apos;alaikum, {student.nama}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            Berikan penilaian yang objektif untuk seluruh guru
                            pengajar di kelas Anda.{" "}
                            {activePeriod?.is_anonymous
                                ? "Identitas Anda dirahasiakan secara otomatis pada seluruh laporan."
                                : "Masukan Anda membantu meningkatkan kualitas pembelajaran madrasah."}
                        </p>
                    </div>

                    {/* 30% Solid High-Contrast Progress Block */}
                    <div className="flex flex-col justify-between gap-4 bg-[#111113] p-6 text-white dark:bg-zinc-50 dark:text-zinc-950 lg:col-span-5 sm:p-7">
                        <div className="flex items-baseline justify-between gap-3">
                            <span className="text-xs font-medium opacity-75">
                                Progres Pengisian
                            </span>
                            <span className="num-clean text-2xl font-extrabold tracking-tight sm:text-[28px]">
                                {completedCount} / {totalTeachers} Guru
                            </span>
                        </div>

                        <div>
                            <div className="flex items-center justify-between text-xs opacity-75">
                                <span className="num-clean">
                                    {completionPct}% selesai dievaluasi
                                </span>
                                <span className="num-clean">
                                    Sisa {Math.max(0, totalTeachers - completedCount)} guru
                                </span>
                            </div>
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                <div
                                    className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                    style={{ width: `${completionPct}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* LOCKED / NO ACTIVE PERIOD NOTICE */}
                {!activePeriod && (
                    <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                        Saat ini belum ada periode evaluasi yang dibuka oleh
                        administrator madrasah. Silakan periksa kembali nanti.
                    </div>
                )}

                {activePeriod?.is_locked && (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-300">
                        <HiOutlineLockClosed className="mt-0.5 h-5 w-5 shrink-0" />
                        <div>
                            <p className="font-semibold">
                                Periode Evaluasi Sedang Terkunci
                            </p>
                            <p className="mt-0.5 text-xs opacity-90">
                                Pengisian baru dan perubahan draft sementara
                                ditutup pada periode {activePeriod.nama}.
                            </p>
                        </div>
                    </div>
                )}

                {/* FILTER TABS + SEARCH */}
                {teachers.length > 0 && (
                    <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-0 dark:border-zinc-800 sm:flex-row sm:items-center">
                        <div
                            className="flex flex-wrap items-center gap-1"
                            role="tablist"
                            aria-label="Filter status evaluasi"
                        >
                            {filterTabs.map((tab) => {
                                const isActive = statusFilter === tab.key;
                                return (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setStatusFilter(tab.key)}
                                        className={`relative px-3.5 py-2.5 text-[13.5px] font-semibold transition ${
                                            isActive
                                                ? "text-zinc-950 dark:text-white"
                                                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                                        }`}
                                    >
                                        <span>{tab.label}</span>
                                        <span className="num-clean ml-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                                            {tab.count}
                                        </span>
                                        {isActive && (
                                            <span className="absolute inset-x-0 -bottom-px h-0.5 bg-green-600 dark:bg-green-500" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="relative pb-3 sm:w-64 sm:pb-2">
                            <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 sm:top-[calc(50%-4px)]" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari guru atau mapel..."
                                className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/15 dark:border-zinc-800 dark:bg-[#121215] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-green-500"
                            />
                        </div>
                    </div>
                )}

                {/* TEACHER CARDS */}
                {filteredTeachers.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredTeachers.map((item) => {
                            const isSubmitted = item.status === "submitted";
                            const isDraft = item.status === "draft";
                            const lockedNew =
                                activePeriod?.is_locked && !isSubmitted;

                            return (
                                <div
                                    key={item.teacher.id}
                                    className="flex flex-col justify-between gap-5 rounded-xl border border-zinc-200 bg-white p-5 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700"
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3">
                                            <p className="line-clamp-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                                {(item.subjects || []).join(
                                                    " · ",
                                                ) || "Mata Pelajaran"}
                                            </p>
                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold ${
                                                    isSubmitted
                                                        ? "text-green-700 dark:text-green-500"
                                                        : isDraft
                                                          ? "text-amber-700 dark:text-amber-400"
                                                          : "text-zinc-500 dark:text-zinc-400"
                                                }`}
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full ${
                                                        isSubmitted
                                                            ? "bg-green-600 dark:bg-green-500"
                                                            : isDraft
                                                              ? "bg-amber-600 dark:bg-amber-400"
                                                              : "bg-zinc-400"
                                                    }`}
                                                />
                                                {isSubmitted
                                                    ? "Terkirim"
                                                    : isDraft
                                                      ? "Draft"
                                                      : "Belum"}
                                            </span>
                                        </div>

                                        <h3 className="font-display mt-2 text-base font-bold text-zinc-950 dark:text-white">
                                            {item.teacher.nama}
                                        </h3>
                                    </div>

                                    <div>
                                        {isSubmitted ? (
                                            <Link
                                                href={route(
                                                    "student.evaluations.create",
                                                    item.teacher.id,
                                                )}
                                                className="motion-press inline-flex h-10 w-full items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-sm font-semibold text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                                            >
                                                Sudah Dievaluasi (Lihat)
                                            </Link>
                                        ) : lockedNew ? (
                                            <button
                                                type="button"
                                                disabled
                                                className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-sm font-semibold text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500"
                                            >
                                                Periode Terkunci
                                            </button>
                                        ) : isDraft ? (
                                            <Link
                                                href={route(
                                                    "student.evaluations.create",
                                                    item.teacher.id,
                                                )}
                                                className="motion-press inline-flex h-10 w-full items-center justify-center rounded-lg border border-zinc-900 bg-white text-sm font-semibold text-zinc-950 hover:bg-zinc-100 dark:border-zinc-200 dark:bg-transparent dark:text-white dark:hover:bg-zinc-800"
                                            >
                                                Lanjutkan Draft
                                            </Link>
                                        ) : (
                                            <Link
                                                href={route(
                                                    "student.evaluations.create",
                                                    item.teacher.id,
                                                )}
                                                className="motion-press inline-flex h-10 w-full items-center justify-center rounded-lg bg-green-700 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                            >
                                                Isi Evaluasi
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* EMPTY FILTER STATE */}
                {teachers.length > 0 && filteredTeachers.length === 0 && (
                    <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-800 dark:bg-[#121215]">
                        <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            Tidak ada guru yang cocok dengan filter ini
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setStatusFilter("all");
                                setSearchQuery("");
                            }}
                            className="mt-3 text-xs font-semibold text-green-700 underline underline-offset-4 dark:text-green-500"
                        >
                            Tampilkan semua guru
                        </button>
                    </div>
                )}

                {/* EMPTY ASSIGNMENT STATE */}
                {teachers.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-[#121215]">
                        <HiOutlineAcademicCap className="h-12 w-12 text-zinc-300 dark:text-zinc-700" />
                        <h3 className="font-display mt-3 text-base font-bold text-zinc-900 dark:text-white">
                            Belum ada penugasan guru
                        </h3>
                        <p className="mt-1.5 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                            Daftar guru pengajar untuk kelas Anda pada periode
                            ini belum tersedia. Silakan hubungi admin madrasah.
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
