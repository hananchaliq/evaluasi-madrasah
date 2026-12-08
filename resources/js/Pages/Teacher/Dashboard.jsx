import AdminLayout from "@/Layouts/AdminLayout";
import { formatNumber, formatScore } from "@/utils/formatters";
import { Head, Link } from "@inertiajs/react";
import {
    HiOutlineArrowRight,
    HiOutlineLockClosed,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

function getScorePredicate(score) {
    const numeric = Number(score ?? 0);
    if (numeric <= 0) {
        return {
            label: "Belum ada penilaian",
            tone: "opacity-75",
        };
    }
    if (numeric >= 4.25) {
        return {
            label: "Sangat Baik",
            tone: "text-green-400 dark:text-green-700",
        };
    }
    if (numeric >= 3.5) {
        return {
            label: "Baik",
            tone: "text-green-400 dark:text-green-700",
        };
    }
    if (numeric >= 2.75) {
        return {
            label: "Cukup",
            tone: "text-amber-400 dark:text-amber-700",
        };
    }

    return {
        label: "Perlu Evaluasi",
        tone: "text-red-400 dark:text-red-700",
    };
}

export default function Dashboard({
    teacher,
    activePeriod,
    stats,
    teachingSummary = {
        classes: [],
        subjects: [],
        total_assignments: 0,
        total_classes: 0,
        total_subjects: 0,
    },
}) {
    const avgScore = Number(stats?.average_score ?? 0);
    const totalEvaluations = Number(stats?.total_evaluations ?? 0);
    const scorePct = Math.min(100, Math.max(0, (avgScore / 5) * 100));
    const predicate = getScorePredicate(avgScore);

    const periodSubtitle = activePeriod
        ? `Periode Aktif: ${activePeriod.nama}${
              activePeriod.is_anonymous ? " · Evaluasi Anonim" : ""
          }`
        : "Belum ada periode evaluasi aktif";

    return (
        <AdminLayout title="Beranda Guru" subtitle={periodSubtitle}>
            <Head title="Dashboard Guru" />

            <div className="space-y-6">
                {/* HERO BAND: IDENTICAL SPLIT ARCHITECTURE TO STUDENT DASHBOARD */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:grid-cols-12">
                    <div className="p-6 lg:col-span-7 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            <span>NIP {teacher.nip || "—"}</span>
                            {activePeriod?.academic_year?.nama && (
                                <>
                                    <span>·</span>
                                    <span>
                                        {activePeriod.academic_year.nama}
                                    </span>
                                </>
                            )}
                            {activePeriod?.semester?.nama && (
                                <>
                                    <span>·</span>
                                    <span>
                                        Semester {activePeriod.semester.nama}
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
                            Assalamu&apos;alaikum, {teacher.nama}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            Pantau ringkasan hasil evaluasi pembelajaran dari
                            siswa Anda pada periode berjalan. Seluruh masukan
                            ditampilkan secara agregat dan anonim untuk
                            pengembangan mutu pembelajaran.
                        </p>
                    </div>

                    {/* 30% Solid High-Contrast Score Anchor */}
                    <div className="flex flex-col justify-between gap-4 bg-[#111113] p-6 text-white dark:bg-zinc-50 dark:text-zinc-950 lg:col-span-5 sm:p-7">
                        <div className="flex items-baseline justify-between gap-3">
                            <span className="text-xs font-medium opacity-75">
                                Rerata Skor Periode
                            </span>
                            <span className="num-clean text-3xl font-extrabold tracking-tight">
                                {avgScore > 0 ? formatScore(avgScore) : "0,00"}
                                <span className="ml-1 text-sm font-medium opacity-60">
                                    / 5,00
                                </span>
                            </span>
                        </div>

                        <div>
                            <div className="flex items-center justify-between text-xs">
                                <span className={`font-semibold ${predicate.tone}`}>
                                    {predicate.label}
                                </span>
                                <span className="opacity-75">
                                    {formatNumber(totalEvaluations)} responden
                                    terkirim
                                </span>
                            </div>
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                <div
                                    className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                    style={{ width: `${scorePct}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* LOCKED / NO PERIOD NOTICE */}
                {!activePeriod && (
                    <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                        Saat ini belum ada periode evaluasi yang aktif. Anda
                        tetap dapat melihat riwayat evaluasi periode sebelumnya
                        di menu Hasil Evaluasi.
                    </div>
                )}

                {activePeriod?.is_locked && (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-white p-4 text-sm text-zinc-900 dark:border-amber-500/35 dark:bg-[#121215] dark:text-zinc-100">
                        <HiOutlineLockClosed className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                            <p className="font-semibold">
                                Periode Evaluasi Telah Dikunci
                            </p>
                            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                                Pengisian siswa pada periode {activePeriod.nama}{" "}
                                telah selesai dan rekap nilai bersifat final.
                            </p>
                        </div>
                    </div>
                )}

                {/* COMPACT 3-CELL HAIRLINE-DIVIDED SUMMARY BAND */}
                <div className="grid grid-cols-1 divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#121215] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="p-5 sm:p-6">
                        <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                            Total Evaluasi Terkirim
                        </p>
                        <p className="num-clean mt-2 text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                            {formatNumber(totalEvaluations)}
                        </p>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Periode: {activePeriod?.nama || "—"}
                        </p>
                    </div>

                    <div className="p-5 sm:p-6">
                        <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                            Kelas Diampu
                        </p>
                        <p className="num-clean mt-2 text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                            {formatNumber(teachingSummary.total_classes)}
                        </p>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Rombongan belajar periode aktif
                        </p>
                    </div>

                    <div className="p-5 sm:p-6">
                        <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                            Mata Pelajaran Diampu
                        </p>
                        <p className="num-clean mt-2 text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                            {formatNumber(teachingSummary.total_subjects)}
                        </p>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Penugasan mengajar terdaftar
                        </p>
                    </div>
                </div>

                {/* 2-COLUMN DETAIL AREA */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Left: Classes & Subjects */}
                    <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:col-span-7">
                        <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                            <h3 className="font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white">
                                Ringkasan Penugasan Mengajar
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                Daftar kelas dan mata pelajaran Anda pada
                                periode berjalan
                            </p>
                        </div>

                        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                            <div className="px-5 py-4">
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                    Mata Pelajaran
                                </p>
                                {teachingSummary.subjects.length > 0 ? (
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {teachingSummary.subjects.map((sub) => (
                                            <span
                                                key={sub}
                                                className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-[#1A1A1F] dark:text-zinc-200"
                                            >
                                                {sub}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                                        Belum ada penugasan mata pelajaran pada
                                        periode ini.
                                    </p>
                                )}
                            </div>

                            <div className="px-5 py-4">
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                    Kelas Diampu
                                </p>
                                {teachingSummary.classes.length > 0 ? (
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {teachingSummary.classes.map((cls) => (
                                            <span
                                                key={cls}
                                                className="inline-flex items-center rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                                            >
                                                {cls}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                                        Belum ada kelas diampu pada periode ini.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: CTA & Privacy Assurance */}
                    <div className="flex flex-col justify-between gap-5 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#121215] lg:col-span-5">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold text-green-700 dark:text-green-500">
                                <HiOutlineShieldCheck className="h-4 w-4 shrink-0" />
                                <span>Privasi & Transparansi Data</span>
                            </div>
                            <h3 className="font-display mt-2 text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                                Analisis Rincian per Unsur Penilaian
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                Lihat skor rata-rata untuk setiap indikator
                                pertanyaan dan bandingkan capaian antar tahun
                                akademik maupun semester.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            <Link
                                href={route("teacher.evaluation-results.index")}
                                className="motion-press inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                            >
                                <span>Lihat Detail Hasil Evaluasi</span>
                                <HiOutlineArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href={route("profile.edit")}
                                className="motion-press inline-flex h-10 w-full items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#1A1A1F] dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                Kelola Profil & Kata Sandi
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
