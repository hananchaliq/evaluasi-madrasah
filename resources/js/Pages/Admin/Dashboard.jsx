import DashboardAlerts from "@/Components/Dashboard/DashboardAlerts";
import DashboardFilters from "@/Components/Dashboard/DashboardFilters";
import TeacherHighlights from "@/Components/Dashboard/TeacherHighlights";
import AdminLayout from "@/Layouts/AdminLayout";
import { formatNumber, formatPercent, formatScore } from "@/utils/formatters";
import { Head, Link } from "@inertiajs/react";

function getScorePredicate(score) {
    if (score === null || score === undefined || Number(score) <= 0) {
        return {
            label: "Belum ada data",
            className: "text-zinc-500 dark:text-zinc-400",
        };
    }

    const numeric = Number(score);
    if (numeric >= 4.25) {
        return {
            label: "Sangat Baik",
            className: "text-green-700 dark:text-green-500",
        };
    }
    if (numeric >= 3.5) {
        return {
            label: "Baik",
            className: "text-green-700 dark:text-green-500",
        };
    }
    if (numeric >= 2.75) {
        return {
            label: "Cukup",
            className: "text-amber-700 dark:text-amber-400",
        };
    }

    return {
        label: "Perlu Pembinaan",
        className: "text-red-700 dark:text-red-400",
    };
}

export default function Dashboard({
    filters,
    academicYears,
    semesters,
    activeEvaluationPeriod,
    insights,
    classProgress = [],
    overview,
    alerts,
}) {
    const responseRate = Math.min(
        100,
        Math.max(0, Number(insights?.response_rate ?? 0)),
    );
    const completionPct = Math.min(
        100,
        Math.max(0, Number(insights?.completion_percentage ?? 0)),
    );
    const scorePredicate = getScorePredicate(
        insights?.average_institution_score,
    );

    const periodSubtitle = activeEvaluationPeriod
        ? `Periode Aktif: ${activeEvaluationPeriod.nama}${
              activeEvaluationPeriod.is_locked ? " · Terkunci" : ""
          }`
        : "Belum ada periode evaluasi aktif pada filter ini";

    const masterStrip = [
        {
            label: "Tingkatan",
            value: formatNumber(overview.total_tingkatans),
            href: route("admin.tingkatans.index"),
        },
        {
            label: "Kelas",
            value: formatNumber(overview.total_kelas),
            href: route("admin.kelas.index"),
        },
        {
            label: "Guru",
            value: formatNumber(overview.total_teachers),
            href: route("admin.teachers.index"),
        },
        {
            label: "Siswa",
            value: formatNumber(overview.total_students),
            href: route("admin.students.index"),
        },
        {
            label: "Draft Tertunda",
            value: formatNumber(overview.pending_evaluations),
            href: route("admin.evaluation-monitoring.index", {
                status: "draft",
            }),
            highlight: overview.pending_evaluations > 0 ? "amber" : null,
        },
        {
            label: "Total Terkirim",
            value: formatNumber(overview.submitted_evaluations),
            href: route("admin.evaluation-monitoring.index"),
            highlight: "green",
        },
    ];

    const displayedClasses = classProgress.slice(0, 6);

    return (
        <AdminLayout title="Beranda" subtitle={periodSubtitle}>
            <Head title="Beranda Admin" />

            <div className="space-y-6">
                {/* ACTION & FILTER STRIP */}
                <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            <span>Panel Administrator MAKN Ende</span>
                            {activeEvaluationPeriod && (
                                <>
                                    <span>·</span>
                                    <span>
                                        {activeEvaluationPeriod.academic_year}{" "}
                                        {activeEvaluationPeriod.semester}
                                    </span>
                                    <span>·</span>
                                    <span
                                        className={
                                            activeEvaluationPeriod.is_locked
                                                ? "text-amber-700 dark:text-amber-400"
                                                : "text-green-700 dark:text-green-500"
                                        }
                                    >
                                        {activeEvaluationPeriod.is_locked
                                            ? "Periode Terkunci"
                                            : "Periode Dibuka"}
                                    </span>
                                </>
                            )}
                        </div>
                        <h2 className="font-display mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                            Ringkasan Evaluasi Pembelajaran
                        </h2>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                            Capaian respons siswa, skor institusi, dan progres
                            partisipasi per kelas pada periode berjalan.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 xl:flex-nowrap">
                        <DashboardFilters
                            academicYears={academicYears}
                            semesters={semesters}
                            filters={filters}
                            compact
                        />
                        <Link
                            href={route("admin.exports.index")}
                            className="motion-press inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-zinc-300 bg-white px-3.5 text-[13px] font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:bg-zinc-800"
                        >
                            Ekspor Data
                        </Link>
                        <Link
                            href={route("admin.evaluation-monitoring.index")}
                            className="motion-press inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-green-700 px-4 text-[13px] font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                        >
                            Buka Monitoring
                        </Link>
                    </div>
                </div>

                {/* PRIMARY KPI BAND: 30% SOLID BLACK/INVERTED ANCHOR + 60% HAIRLINE-DIVIDED METRICS */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:grid-cols-12">
                    {/* Solid Black (Light) / Inverted White (Dark) Lead Anchor */}
                    <div className="flex flex-col justify-between gap-4 bg-[#111113] p-6 text-white dark:bg-zinc-50 dark:text-zinc-950 lg:col-span-4">
                        <div>
                            <p className="text-xs font-medium opacity-75">
                                Tingkat Respons Periode
                            </p>
                            <p className="num-clean mt-2 text-4xl font-extrabold leading-none tracking-tight">
                                {formatPercent(insights.response_rate)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs opacity-75">
                                {insights.total_expected > 0
                                    ? `${formatNumber(insights.total_responses)} dari ${formatNumber(insights.total_expected)} evaluasi terkirim`
                                    : "Belum ada penugasan mengajar pada filter ini"}
                            </p>
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                <div
                                    className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                    style={{ width: `${responseRate}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* 3 Hairline-Divided Secondary Metrics */}
                    <div className="grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
                        <div className="flex flex-col justify-between gap-3 p-6">
                            <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                                Rata-rata Skor Institusi
                            </p>
                            <div>
                                <p className="num-clean text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                                    {formatScore(
                                        insights.average_institution_score,
                                    )}
                                    <span className="ml-1 text-sm font-medium text-zinc-400 dark:text-zinc-500">
                                        / 5,00
                                    </span>
                                </p>
                                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                                    Predikat{" "}
                                    <strong className={scorePredicate.className}>
                                        {scorePredicate.label}
                                    </strong>
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between gap-3 p-6">
                            <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                                Penyelesaian Evaluasi
                            </p>
                            <div>
                                <p className="num-clean text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                                    {formatPercent(
                                        insights.completion_percentage,
                                    )}
                                </p>
                                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                    <div
                                        className="motion-bar h-full rounded-full bg-green-600 dark:bg-green-500"
                                        style={{ width: `${completionPct}%` }}
                                    />
                                </div>
                                <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    Siswa tuntas seluruh guru
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between gap-3 p-6">
                            <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                                Draft Belum Dikirim
                            </p>
                            <div>
                                <p className="num-clean text-3xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                                    {formatNumber(overview.pending_evaluations)}
                                </p>
                                <p
                                    className={`mt-2 text-xs font-medium ${
                                        overview.pending_evaluations > 0
                                            ? "text-amber-700 dark:text-amber-400"
                                            : "text-green-700 dark:text-green-500"
                                    }`}
                                >
                                    {overview.pending_evaluations > 0
                                        ? "Menunggu penyelesaian siswa"
                                        : "Semua draft sudah terkirim"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2-COLUMN DATA AREA: CLASS PROGRESS + TEACHER HIGHLIGHTS */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Per-Class Participation Table */}
                    <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:col-span-7">
                        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                            <div>
                                <h3 className="font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white">
                                    Progres Partisipasi per Kelas
                                </h3>
                                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    Perbandingan evaluasi terkirim terhadap
                                    target penugasan guru
                                </p>
                            </div>
                            <span className="shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                {formatNumber(classProgress.length)} Rombel
                            </span>
                        </div>

                        {displayedClasses.length > 0 ? (
                            <div className="flex-1 overflow-x-auto">
                                <table className="w-full border-collapse text-left text-[13.5px]">
                                    <thead>
                                        <tr className="border-b border-zinc-200 bg-[#F7F7F7] text-[11.5px] font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-[#0E0E10] dark:text-zinc-400">
                                            <th className="px-5 py-2.5">
                                                Kelas
                                            </th>
                                            <th className="px-5 py-2.5">
                                                Terkirim / Target
                                            </th>
                                            <th className="px-5 py-2.5 text-right">
                                                Progres
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                        {displayedClasses.map((cls) => {
                                            const pct = Math.min(
                                                100,
                                                Math.max(
                                                    0,
                                                    Number(cls.percentage ?? 0),
                                                ),
                                            );
                                            const isLow =
                                                cls.expected > 0 && pct < 70;

                                            return (
                                                <tr
                                                    key={cls.id}
                                                    className="transition-colors duration-100 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                                                >
                                                    <td className="px-5 py-3.5">
                                                        <span className="font-semibold text-zinc-950 dark:text-white">
                                                            {cls.nama}
                                                        </span>
                                                        <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-500">
                                                            {cls.tingkatan}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 tabular-nums text-zinc-600 dark:text-zinc-400">
                                                        {formatNumber(
                                                            cls.submitted,
                                                        )}{" "}
                                                        /{" "}
                                                        {formatNumber(
                                                            cls.expected,
                                                        )}
                                                    </td>
                                                    <td className="px-5 py-3.5 text-right">
                                                        <div className="inline-flex items-center justify-end gap-2.5">
                                                            <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800 sm:block">
                                                                <div
                                                                    className={`motion-bar h-full rounded-full ${
                                                                        isLow
                                                                            ? "bg-zinc-900 dark:bg-zinc-300"
                                                                            : "bg-green-600 dark:bg-green-500"
                                                                    }`}
                                                                    style={{
                                                                        width: `${pct}%`,
                                                                    }}
                                                                />
                                                            </div>
                                                            <span
                                                                className={`min-w-[46px] tabular-nums font-bold ${
                                                                    isLow
                                                                        ? "text-amber-700 dark:text-amber-400"
                                                                        : "text-zinc-950 dark:text-white"
                                                                }`}
                                                            >
                                                                {formatPercent(
                                                                    pct,
                                                                )}
                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
                                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                    Belum ada data kelas terdaftar.
                                </p>
                                <Link
                                    href={route("admin.kelas.index")}
                                    className="mt-2 text-xs font-semibold text-green-700 hover:underline dark:text-green-500"
                                >
                                    Kelola Data Kelas →
                                </Link>
                            </div>
                        )}

                        {classProgress.length > 0 && (
                            <div className="flex items-center justify-between border-t border-zinc-200 px-5 py-3 text-xs dark:border-zinc-800">
                                <span className="text-zinc-500 dark:text-zinc-400">
                                    {classProgress.length >
                                    displayedClasses.length
                                        ? `Menampilkan ${displayedClasses.length} dari ${classProgress.length} kelas`
                                        : "Seluruh kelas pada filter aktif"}
                                </span>
                                <Link
                                    href={route(
                                        "admin.evaluation-monitoring.index",
                                    )}
                                    className="font-semibold text-green-700 hover:underline dark:text-green-500"
                                >
                                    Lihat Pemantauan Lengkap →
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Teacher Highlights */}
                    <div className="lg:col-span-5">
                        <TeacherHighlights insights={insights} />
                    </div>
                </div>

                {/* COMPACT 6-COLUMN MASTER DATA STRIP */}
                <div className="grid grid-cols-2 divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#121215] sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
                    {masterStrip.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="group block px-5 py-4 transition-colors duration-150 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                        >
                            <p className="text-xs font-medium text-zinc-500 group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200">
                                {item.label}
                            </p>
                            <p
                                className={`num-clean mt-1.5 text-[22px] font-bold leading-none tracking-tight ${
                                    item.highlight === "green"
                                        ? "text-green-700 dark:text-green-500"
                                        : item.highlight === "amber"
                                          ? "text-amber-700 dark:text-amber-400"
                                          : "text-zinc-950 dark:text-white"
                                }`}
                            >
                                {item.value}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* SYSTEM & PERIOD ALERTS */}
                <DashboardAlerts alerts={alerts} />
            </div>
        </AdminLayout>
    );
}
