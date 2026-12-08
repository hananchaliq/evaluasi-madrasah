import AdminLayout from "@/Layouts/AdminLayout";
import { formatNumber, formatScore } from "@/utils/formatters";
import { Head, router } from "@inertiajs/react";
import {
    HiOutlineDocumentText,
    HiOutlineShieldCheck,
    HiOutlineUserGroup,
} from "react-icons/hi2";

function getScorePredicate(score) {
    const numeric = Number(score ?? 0);
    if (numeric <= 0) {
        return { label: "Belum ada data", tone: "opacity-75" };
    }
    if (numeric >= 4.25) {
        return {
            label: "Sangat Baik",
            tone: "text-green-400 dark:text-green-700",
        };
    }
    if (numeric >= 3.5) {
        return { label: "Baik", tone: "text-green-400 dark:text-green-700" };
    }
    if (numeric >= 2.75) {
        return { label: "Cukup", tone: "text-amber-400 dark:text-amber-700" };
    }

    return {
        label: "Perlu Evaluasi",
        tone: "text-red-400 dark:text-red-700",
    };
}

export default function Index({ filters, academicYears, semesters, stats }) {
    const handleFilterChange = (key, value) => {
        const nextFilters = {
            ...filters,
            [key]: value,
        };

        if (key === "academic_year_id") {
            nextFilters.semester_id = undefined;
        }

        router.get(route("teacher.evaluation-results.index"), nextFilters, {
            preserveState: true,
        });
    };

    const avgScore = Number(stats?.average_score ?? 0);
    const totalResponses = Number(stats?.total_responses ?? 0);
    const scorePct = Math.min(100, Math.max(0, (avgScore / 5) * 100));
    const predicate = getScorePredicate(avgScore);
    const questions = stats?.questions ?? [];

    return (
        <AdminLayout
            title="Hasil Evaluasi"
            subtitle="Rekap skor pembelajaran Anda berdasarkan penilaian anonim siswa"
        >
            <Head title="Hasil Evaluasi" />

            <div className="space-y-6">
                {/* ACTION & FILTER STRIP */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                            Rincian Skor Evaluasi Saya
                        </h2>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                            Pilih tahun akademik dan semester untuk meninjau
                            capaian per unsur penilaian.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            aria-label="Filter Tahun Akademik"
                            value={filters.academic_year_id ?? ""}
                            onChange={(e) =>
                                handleFilterChange(
                                    "academic_year_id",
                                    e.target.value,
                                )
                            }
                            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 pe-8 text-[13px] font-medium text-zinc-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/15 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100 dark:focus:border-green-500"
                        >
                            {academicYears.map((year) => (
                                <option key={year.id} value={year.id}>
                                    {year.nama}
                                    {year.is_active ? " (Aktif)" : ""}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Filter Semester"
                            value={filters.semester_id ?? ""}
                            onChange={(e) =>
                                handleFilterChange(
                                    "semester_id",
                                    e.target.value,
                                )
                            }
                            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 pe-8 text-[13px] font-medium text-zinc-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/15 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100 dark:focus:border-green-500"
                        >
                            {semesters.map((sem) => (
                                <option key={sem.id} value={sem.id}>
                                    {sem.nama}
                                    {sem.is_active ? " (Aktif)" : ""}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* SPLIT SUMMARY BAND: 30% SOLID BLACK/INVERTED ANCHOR + 60% WHITE/CARBON INFO */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:grid-cols-12">
                    <div className="flex flex-col justify-between gap-5 bg-[#111113] p-6 text-white dark:bg-zinc-50 dark:text-zinc-950 lg:col-span-5 sm:p-7">
                        <div>
                            <p className="text-xs font-medium opacity-75">
                                Rata-rata Skor Keseluruhan
                            </p>
                            <p className="num-clean mt-2 text-4xl font-extrabold leading-none tracking-tight">
                                {avgScore > 0 ? formatScore(avgScore) : "0,00"}
                                <span className="ml-1.5 text-base font-medium opacity-60">
                                    / 5,00
                                </span>
                            </p>
                        </div>

                        <div>
                            <div className="flex items-center justify-between text-xs">
                                <span className={`font-semibold ${predicate.tone}`}>
                                    {predicate.label}
                                </span>
                                <span className="inline-flex items-center gap-1.5 opacity-80">
                                    <HiOutlineUserGroup className="h-3.5 w-3.5" />
                                    {formatNumber(totalResponses)} Responden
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

                    <div className="flex flex-col justify-between gap-4 p-6 lg:col-span-7 sm:p-7">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold text-green-700 dark:text-green-500">
                                <HiOutlineShieldCheck className="h-4 w-4 shrink-0" />
                                <span>Kerahasiaan Responden Terjaga</span>
                            </div>
                            <h3 className="font-display mt-2 text-base font-bold text-zinc-950 dark:text-white">
                                Informasi Evaluasi Pembelajaran
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                Hasil evaluasi ini dihimpun secara agregat dari
                                masukan anonim siswa yang Anda ajar pada periode
                                terpilih. Skala penilaian berkisar dari 1 (Sangat
                                Tidak Setuju) hingga 5 (Sangat Setuju).
                            </p>
                        </div>

                        <div className="flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-[#F7F7F7] px-3.5 py-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[#1A1A1F] dark:text-zinc-400">
                            <HiOutlineDocumentText className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />
                            <span>
                                <strong className="font-semibold text-zinc-900 dark:text-zinc-200">
                                    Catatan:
                                </strong>{" "}
                                Hanya evaluasi berstatus terkirim final
                                (Submitted) yang dihitung ke dalam rata-rata
                                skor.
                            </span>
                        </div>
                    </div>
                </div>

                {/* PER QUESTION TABLE */}
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]">
                    <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                        <div>
                            <h3 className="font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white">
                                Skor per Unsur Penilaian
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                Nilai rata-rata pada setiap indikator instrumen
                                evaluasi
                            </p>
                        </div>
                        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            {formatNumber(questions.length)} Indikator
                        </span>
                    </div>

                    {questions.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="border-b border-zinc-200 bg-[#F7F7F7] text-[11.5px] font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-[#0E0E10] dark:text-zinc-400">
                                        <th className="w-14 px-5 py-3">No</th>
                                        <th className="px-5 py-3">
                                            Pertanyaan / Unsur Penilaian
                                        </th>
                                        <th className="px-5 py-3 text-center">
                                            Skor Rerata
                                        </th>
                                        <th className="px-5 py-3">
                                            Visualisasi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                    {questions.map((q, index) => {
                                        const score = Number(q.avg_score ?? 0);
                                        const pct = Math.min(
                                            100,
                                            Math.max(0, (score / 5) * 100),
                                        );
                                        const barTone =
                                            score >= 4
                                                ? "bg-green-600 dark:bg-green-500"
                                                : score >= 3
                                                  ? "bg-zinc-900 dark:bg-zinc-300"
                                                  : "bg-amber-600 dark:bg-amber-400";
                                        const scoreTone =
                                            score >= 4
                                                ? "text-green-700 dark:text-green-500"
                                                : score >= 3
                                                  ? "text-zinc-950 dark:text-white"
                                                  : "text-amber-700 dark:text-amber-400";

                                        return (
                                            <tr
                                                key={q.id}
                                                className="transition-colors duration-100 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                                            >
                                                <td className="px-5 py-4 tabular-nums text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </td>
                                                <td className="px-5 py-4 font-medium text-zinc-800 dark:text-zinc-200">
                                                    {q.pertanyaan}
                                                </td>
                                                <td
                                                    className={`px-5 py-4 text-center tabular-nums font-bold ${scoreTone}`}
                                                >
                                                    {formatScore(score)}
                                                </td>
                                                <td className="min-w-[200px] px-5 py-4">
                                                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                                        <div
                                                            className={`motion-bar h-full rounded-full ${barTone}`}
                                                            style={{
                                                                width: `${pct}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="px-6 py-12 text-center">
                            <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                                Belum ada data evaluasi pada periode ini
                            </p>
                            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                Skor per unsur penilaian akan tampil setelah
                                siswa mengirimkan evaluasi pada tahun akademik
                                dan semester yang dipilih.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
