import { formatNumber, formatScore } from "@/utils/formatters";
import { Link } from "@inertiajs/react";

const rows = [
    {
        key: "highest_rated_teacher",
        label: "Skor Tertinggi",
        labelClass: "text-green-700 dark:text-green-500",
        valueClass: "text-green-700 dark:text-green-500",
        formatMetric: (teacher) => formatScore(teacher.value),
        formatSub: (teacher) =>
            teacher.total_evaluations !== undefined
                ? `${formatNumber(teacher.total_evaluations)} respons terkirim`
                : "Skor rata-rata tertinggi",
    },
    {
        key: "lowest_rated_teacher",
        label: "Perlu Pembinaan",
        labelClass: "text-amber-700 dark:text-amber-400",
        valueClass: "text-amber-700 dark:text-amber-400",
        formatMetric: (teacher) => formatScore(teacher.value),
        formatSub: (teacher) =>
            teacher.total_evaluations !== undefined
                ? `${formatNumber(teacher.total_evaluations)} respons terkirim`
                : "Skor rata-rata terendah",
    },
    {
        key: "most_evaluated_teacher",
        label: "Responden Terbanyak",
        labelClass: "text-zinc-500 dark:text-zinc-400",
        valueClass: "text-zinc-950 dark:text-white",
        formatMetric: (teacher) => formatNumber(teacher.value),
        formatSub: (teacher) =>
            teacher.average_score !== undefined
                ? `Rerata skor ${formatScore(teacher.average_score)} / 5,00`
                : "Total respons evaluasi",
    },
];

export default function TeacherHighlights({ insights }) {
    return (
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]">
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                <div>
                    <h3 className="font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white">
                        Sorotan Kinerja Guru
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        Ringkasan capaian evaluasi pada filter berjalan
                    </p>
                </div>
                <Link
                    href={route("admin.teacher-rankings.index")}
                    className="shrink-0 text-xs font-semibold text-green-700 hover:underline dark:text-green-500"
                >
                    Peringkat →
                </Link>
            </div>

            <div className="flex-1 divide-y divide-zinc-200 dark:divide-zinc-800">
                {rows.map((row) => {
                    const teacher = insights?.[row.key];

                    return (
                        <div
                            key={row.key}
                            className="flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                        >
                            <div className="min-w-0">
                                <p
                                    className={`text-xs font-semibold ${row.labelClass}`}
                                >
                                    {row.label}
                                </p>
                                <p className="font-display mt-1 truncate text-[15px] font-bold text-zinc-950 dark:text-white">
                                    {teacher?.nama ?? "Belum ada data"}
                                </p>
                                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    {teacher
                                        ? row.formatSub(teacher)
                                        : "Akan tampil setelah evaluasi dikirim"}
                                </p>
                            </div>

                            <div className="shrink-0 text-right">
                                <div
                                    className={`num-clean text-[22px] font-bold leading-none tracking-tight ${
                                        teacher
                                            ? row.valueClass
                                            : "text-zinc-300 dark:text-zinc-700"
                                    }`}
                                >
                                    {teacher ? row.formatMetric(teacher) : "—"}
                                </div>
                                {teacher && (
                                    <div className="mt-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                                        {row.key === "most_evaluated_teacher"
                                            ? "respons"
                                            : "dari 5,00"}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
