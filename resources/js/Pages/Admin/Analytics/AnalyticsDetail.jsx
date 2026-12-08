import AdminLayout from "@/Layouts/AdminLayout";
import { useTheme } from "@/hooks/useTheme";
import { Head, Link } from "@inertiajs/react";
import { formatPercent, formatScore } from "@/utils/formatters";
import {
    HiOutlineArrowLeft,
    HiOutlineStar,
    HiOutlineUser,
    HiOutlineAcademicCap,
    HiOutlineBookOpen,
    HiOutlineFolder,
    HiOutlineCalendar,
    HiOutlineClipboardDocumentList,
    HiOutlineChartBar,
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

const groupByLabels = {
    teacher: {
        label: "Guru",
        icon: HiOutlineUser,
        subField: "NIP / Kode Guru",
    },
    class: {
        label: "Kelas",
        icon: HiOutlineAcademicCap,
        subField: "Tingkatan Kelas",
    },
    subject: {
        label: "Mata Pelajaran",
        icon: HiOutlineBookOpen,
        subField: "Kode Mapel",
    },
    category: {
        label: "Kategori Mapel",
        icon: HiOutlineFolder,
        subField: "Rumpun Pelajaran",
    },
    academic_year: {
        label: "Tahun Akademik",
        icon: HiOutlineCalendar,
        subField: "Status Periode",
    },
    semester: {
        label: "Semester",
        icon: HiOutlineCalendar,
        subField: "Jenis Semester",
    },
};

export default function AnalyticsDetail({ entity, groupBy, stats }) {
    const { isDark } = useTheme();
    if (!entity || !stats) {
        return (
            <AdminLayout title="Detail Analitik Tidak Ditemukan">
                <Head title="Detail Analitik Tidak Ditemukan" />
                <div className="flex flex-col items-center justify-center gap-4 min-h-[400px] rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <p className="text-sm font-medium text-slate-600">
                        Data analitik untuk entitas ini tidak ditemukan.
                    </p>
                    <Link
                        href={route("admin.analytics.index")}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                        <HiOutlineArrowLeft className="h-4 w-4" />
                        Kembali ke Analitik
                    </Link>
                </div>
            </AdminLayout>
        );
    }

    const config = groupByLabels[groupBy] || {
        label: "Entitas",
        icon: HiOutlineUser,
        subField: "Detail",
    };
    const EntityIcon = config.icon;
    const totalResponsesGlobal = stats?.total_responses || 1;

    return (
        <AdminLayout title={`Detail Analitik ${config.label}: ${entity.name}`}>
            <Head title={`Detail Analitik ${config.label}: ${entity.name}`} />

            <div className="space-y-6 ">
                {/* Header Section */}
                <div className="flex items-center gap-4">
                    <Link
                        href={route("admin.analytics.index")}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm transition-colors"
                    >
                        <HiOutlineArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                            <EntityIcon className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                {entity.name}
                            </h2>
                            <p className="text-sm text-slate-500">
                                Dimensi {config.label} &bull; {config.subField}:{" "}
                                {entity.sub_info || "—"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Score Cards Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                                    {formatScore(stats.average_score)}
                                </p>
                            </div>
                        </div>
                    </div>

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
                                    {stats.total_responses}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                                <HiOutlineChartBar className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-600">
                                    Tingkat Respons
                                </p>
                                <p className="text-2xl font-bold text-slate-800">
                                    {formatPercent(stats.response_rate)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section Analisis Kuesioner Berbasis Grafik (Menggantikan Element Table) */}
                <div className="space-y-4">
                    <div>
                        <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                            <HiOutlineChartBar className="h-4 w-4 text-slate-500" />
                            Metrik Sebaran Jawaban per Komponen ({config.label})
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                            Akumulasi sebaran opsi pilihan instrumen dari
                            rentang Sangat Tidak Setuju (STS) hingga Sangat
                            Setuju (SS).
                        </p>
                    </div>

                    {stats.questions && stats.questions.length > 0 ? (
                        <div className="grid gap-5 md:grid-cols-2">
                            {stats.questions.map((q, index) => {
                                const questionResponseRate = (
                                    ((q?.total || 0) / totalResponsesGlobal) *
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
                                            backgroundColor: isDark
                                                ? [
                                                      "#27272a",
                                                      "#3f3f46",
                                                      "#71717a",
                                                      "#16a34a",
                                                      "#22c55e",
                                                  ]
                                                : [
                                                      "#e4e4e7",
                                                      "#a1a1aa",
                                                      "#52525b",
                                                      "#16a34a",
                                                      "#15803d",
                                                  ],
                                            hoverBackgroundColor: isDark
                                                ? [
                                                      "#3f3f46",
                                                      "#52525b",
                                                      "#a1a1aa",
                                                      "#22c55e",
                                                      "#4ade80",
                                                  ]
                                                : [
                                                      "#d4d4d8",
                                                      "#71717a",
                                                      "#27272a",
                                                      "#15803d",
                                                      "#166534",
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
                                            backgroundColor: isDark
                                                ? "#fafafa"
                                                : "#111113",
                                            titleColor: isDark
                                                ? "#09090b"
                                                : "#fafafa",
                                            bodyColor: isDark
                                                ? "#27272a"
                                                : "#d4d4d8",
                                            titleFont: {
                                                size: 11,
                                                weight: "600",
                                                family: "Onest, sans-serif",
                                            },
                                            bodyFont: {
                                                size: 11,
                                                family: "Onest, sans-serif",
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
                                                        `Respon: ${val} Data`,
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
                                                color: isDark
                                                    ? "#a1a1aa"
                                                    : "#71717a",
                                                font: {
                                                    size: 10,
                                                    family: "Onest, sans-serif",
                                                },
                                            },
                                            grid: {
                                                color: isDark
                                                    ? "#242429"
                                                    : "#f4f4f5",
                                                drawBorder: false,
                                            },
                                        },
                                        x: {
                                            ticks: {
                                                color: isDark
                                                    ? "#d4d4d8"
                                                    : "#52525b",
                                                font: {
                                                    size: 10,
                                                    weight: "600",
                                                    family: "Onest, sans-serif",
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
                                                <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-50 text-[10px] tabular-nums font-bold text-slate-500 border border-slate-200/60">
                                                    Pertanyaan Ke-
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </span>
                                                <div
                                                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${badgeColor}`}
                                                >
                                                    RATA :{" "}
                                                    {formatScore(
                                                        q?.avg_score ?? 0,
                                                    )}
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-slate-700 leading-relaxed mb-6 min-h-[40px]">
                                                {q?.pertanyaan}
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
                                                    Sampel Data:{" "}
                                                    <strong className="text-slate-600 font-semibold">
                                                        {q?.total ?? 0} Respon
                                                    </strong>
                                                </span>
                                                <span>
                                                    Rasio Isi:{" "}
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
                                Belum ada data respons kuesioner yang terekam
                                pada dimensi ini.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
