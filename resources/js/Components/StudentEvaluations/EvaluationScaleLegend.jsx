import { evaluationScale } from "@/utils/evaluationScale";

export default function EvaluationScaleLegend({ compact = false }) {
    const sorted = [...evaluationScale].sort((a, b) => a.score - b.score);

    return (
        <div
            className={`rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] ${
                compact ? "p-4" : "p-5"
            }`}
        >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                    Keterangan Skala Penilaian (1 – 5)
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Pilih satu angka pada setiap pertanyaan
                </p>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {sorted.map((item) => (
                    <div
                        key={item.score}
                        className="flex items-center gap-2.5 rounded-lg bg-zinc-50 px-3 py-2 dark:bg-[#17171B] sm:flex-col sm:text-center"
                    >
                        <span className="num-clean flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-950 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                            {item.score}
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                                {item.label}
                            </p>
                            {!compact && item.description && (
                                <p className="mt-0.5 hidden text-[11px] leading-snug text-zinc-500 dark:text-zinc-400 sm:block">
                                    {item.description}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
