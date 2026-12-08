import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { formatPercent, formatScore } from "@/utils/formatters";
import {
    HiOutlineArrowLeft,
    HiOutlineStar,
    HiOutlineClipboardDocumentList,
    HiOutlineChartPie,
    HiOutlineChartBar,
    HiOutlineUser, // Tambah ikon untuk kesamaan visual header
} from "react-icons/hi2";

import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
);

export default function TeacherDetail({ teacher, stats }) {
    // PROTEKSI UTAMA: Jika objek teacher atau stats belum siap/undefined, render loading state agar tidak crash membaca property
    if (!teacher || !stats) {
        return (
            <AdminLayout title="Memuat Detail Evaluasi...">
                <div className="flex items-center justify-center min-h-[400px]">
                    <p className="text-sm text-slate-500 animate-pulse">
                        Memuat data evaluasi, mohon tunggu...
                    </p>
                </div>
            </AdminLayout>
        );
    }

    const totalRespondenGuru = stats?.total_responses || 1;

    return (
        <AdminLayout title={`Detail Evaluasi: ${teacher?.nama ?? ""}`}>
            <Head title={`Detail Evaluasi: ${teacher?.nama ?? ""}`} />

            <div className="space-y-6">
                {/* Header Section (Mengikuti CSS Exact Analytics Detail) */}
                <div className="flex items-center gap-4">
                    <Link
                        href={route("admin.evaluation-monitoring.index")}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm transition-colors"
                    >
                        <HiOutlineArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                            <HiOutlineUser className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                {teacher?.nama ?? "Nama Tidak Ditemukan"}
                            </h2>
                            <p className="text-sm text-slate-500">
                                Dimensi Guru &bull; NIP / Kode Guru:{" "}
                                {teacher?.nip || "—"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Score Cards Grid (Mengikuti CSS Exact Analytics Detail) */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Skor Rata-rata */}
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600">
                                <HiOutlineStar className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-600">
                                    Skor Rata-rata
                                </p>
                                <p className="text-2xl font-bold text-slate-800">
                                    {formatScore(stats?.average_score ?? 0)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Total Respons */}
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                                <HiOutlineClipboardDocumentList className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-600">
                                    Total Respons
                                </p>
                                <p className="text-2xl font-bold text-slate-800">
                                    {stats?.total_responses ?? 0}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Tingkat Respons */}
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                                <HiOutlineChartPie className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-600">
                                    Tingkat Respons
                                </p>
                                <p className="text-2xl font-bold text-slate-800">
                                    {formatPercent(stats?.response_rate ?? 0)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Analisis Kuesioner (Mengikuti CSS Exact Analytics Detail) */}
                <div className="space-y-5">
                    {stats?.questions && stats.questions.length > 0 ? (
                        <div className="grid gap-5 md:grid-cols-2">
                            {stats.questions.map((q, index) => {
                                const questionResponseRate = (
                                    ((q?.total || 0) / totalRespondenGuru) *
                                    100
                                ).toFixed(1);

                                const distributionData = [
                                    q?.skor_1 || 0,
                                    q?.skor_2 || 0,
                                    q?.skor_3 || 0,
                                    q?.skor_4 || 0,
                                    q?.skor_5 || 0,
                                ];

                                let badgeColor =
                                    "bg-emerald-50 text-emerald-700 border-emerald-100";
                                if (q?.avg_score < 3) {
                                    badgeColor =
                                        "bg-rose-50 text-rose-700 border-rose-100";
                                } else if (q?.avg_score < 4) {
                                    badgeColor =
                                        "bg-amber-50 text-amber-700 border-amber-100";
                                }

                                const localChartData = {
                                    labels: ["STS", "TS", "N", "S", "SS"],
                                    datasets: [
                                        {
                                            data: distributionData,
                                            backgroundColor: [
                                                "#f1f5f9", // STS
                                                "#cbd5e1", // TS
                                                "#94a3b8", // N
                                                "#64748b", // S
                                                "#334155", // SS
                                            ],
                                            hoverBackgroundColor: [
                                                "#e2e8f0",
                                                "#b4f4d2",
                                                "#b4f4d2",
                                                "#475569",
                                                "#1e293b",
                                            ],
                                            borderWidth: 0,
                                            borderRadius: 6,
                                            barPercentage: 0.65,
                                            categoryPercentage: 0.8,
                                        },
                                    ],
                                };

                                const localChartOptions = {
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: { display: false },
                                        tooltip: {
                                            backgroundColor: "#0f172a",
                                            titleFont: {
                                                size: 11,
                                                weight: "600",
                                                family: "Inter",
                                            },
                                            bodyFont: {
                                                size: 11,
                                                family: "Inter",
                                            },
                                            padding: 12,
                                            cornerRadius: 8,
                                            displayColors: false,
                                            callbacks: {
                                                title: (context) =>
                                                    `Skala Opsi: ${context[0].label}`,
                                                label: (context) => {
                                                    const val =
                                                        context.parsed.y;
                                                    const pct =
                                                        q?.total > 0
                                                            ? (
                                                                  (val /
                                                                      q.total) *
                                                                  100
                                                              ).toFixed(1)
                                                            : 0;
                                                    return [
                                                        `Respon: ${val} Responden`,
                                                        `Persentase: ${pct}%`,
                                                    ];
                                                },
                                            },
                                        },
                                    },
                                    scales: {
                                        y: {
                                            beginAtZero: true,
                                            ticks: {
                                                precision: 0,
                                                color: "#94a3b8",
                                                font: {
                                                    size: 10,
                                                    family: "JetBrains Mono, monospace",
                                                },
                                            },
                                            grid: {
                                                color: "#f8fafc",
                                                drawBorder: false,
                                            },
                                        },
                                        x: {
                                            ticks: {
                                                color: "#64748b",
                                                font: {
                                                    size: 10,
                                                    weight: "600",
                                                },
                                            },
                                            grid: { display: false },
                                        },
                                    },
                                };

                                return (
                                    <div
                                        key={q?.id || index}
                                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-slate-300"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between gap-4 mb-3">
                                                <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-50 text-[10px] font-mono font-bold text-slate-500 border border-slate-200/60">
                                                    Pertanyaan Ke-
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </span>
                                                <div
                                                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${badgeColor}`}
                                                >
                                                    RATA-RATA :{" "}
                                                    {formatScore(
                                                        q?.avg_score ?? 0,
                                                    )}
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-slate-700 leading-relaxed mb-6 min-h-[40px]">
                                                {q?.pertanyaan ??
                                                    "Pertanyaan tidak tersedia"}
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-slate-100/80">
                                            <div className="h-36 w-full">
                                                <Bar
                                                    data={localChartData}
                                                    options={localChartOptions}
                                                />
                                            </div>
                                            <div className="mt-4 flex justify-between items-center text-[11px] font-medium text-slate-400 bg-slate-50/60 px-3 py-2 rounded-xl border border-slate-100">
                                                <span>
                                                    Total Responden:{" "}
                                                    <strong className="text-slate-600 font-semibold">
                                                        {q?.total ?? 0} Data
                                                    </strong>
                                                </span>
                                                <span>
                                                    Rasio Pengisian:{" "}
                                                    <strong className="text-slate-600 font-semibold">
                                                        {questionResponseRate}%
                                                    </strong>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center">
                            <p className="text-xs text-slate-400">
                                Belum tersedia rekapitulasi data pada sirkulasi
                                ini.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
