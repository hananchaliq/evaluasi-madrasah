import {
    LIKERT_SPECTRUM,
    LIKERT_TRACK_GRADIENT,
    LikertMoodIcon,
} from "@/Components/StudentEvaluations/LikertScalePicker";

export default function EvaluationScaleLegend({ compact = false }) {
    return (
        <div
            className={`rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] ${
                compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
            }`}
        >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                    Keterangan Skala Penilaian (1 – 5)
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Ketuk lingkaran ekspresi yang paling sesuai pada tiap pertanyaan
                </p>
            </div>

            <div className="relative mt-4">
                {/* Continuous red -> grey -> bright green spectrum line (exact center of 1 -> center of 5) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-[3px] rounded-full opacity-45 sm:block"
                    style={{ background: LIKERT_TRACK_GRADIENT }}
                />

                <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-5 sm:gap-2">
                    {LIKERT_SPECTRUM.map((item) => (
                        <div
                            key={item.score}
                            className="flex items-center gap-3 rounded-xl bg-zinc-50/90 px-3 py-2 dark:bg-[#17171C] sm:flex-col sm:bg-transparent sm:px-1.5 sm:py-0 sm:text-center dark:sm:bg-transparent"
                        >
                            <span
                                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                                style={{
                                    background: item.gradient,
                                    boxShadow: item.glow,
                                }}
                            >
                                <LikertMoodIcon
                                    score={item.score}
                                    className="h-6 w-6"
                                />
                                <span className="num-clean absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white bg-[#111113] text-[9.5px] font-extrabold text-white dark:border-zinc-900 dark:bg-white dark:text-zinc-950">
                                    {item.score}
                                </span>
                            </span>

                            <div className="min-w-0">
                                <p
                                    className={`text-xs font-bold leading-tight ${item.textClass}`}
                                >
                                    {item.short}
                                </p>
                                <p className="mt-0.5 text-[11px] font-medium leading-tight text-zinc-600 dark:text-zinc-400">
                                    {item.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
