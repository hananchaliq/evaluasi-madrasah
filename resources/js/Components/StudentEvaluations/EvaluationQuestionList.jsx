import InputError from "@/Components/InputError";
import LikertScalePicker, {
    LikertMoodIcon,
    getSpectrumItem,
} from "@/Components/StudentEvaluations/LikertScalePicker";
import { HiOutlineCheckCircle, HiOutlinePaperAirplane } from "react-icons/hi2";

export function EvaluationQuestionList({
    questions = [],
    answers = {},
    errors = {},
    readOnly = false,
    onChange,
}) {
    return (
        <div className="space-y-4">
            {questions.map((question, index) => {
                const selectedScore = Number(answers[question.id]) || null;
                const selectedItem = selectedScore
                    ? getSpectrumItem(selectedScore)
                    : null;

                return (
                    <div
                        key={question.id}
                        className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 pl-6 transition-all duration-200 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700 sm:p-6 sm:pl-7"
                    >
                        {/* Live Spectrum Left Accent Rail */}
                        <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-1.5 transition-colors duration-300"
                            style={{
                                backgroundColor: selectedItem
                                    ? selectedItem.solid
                                    : "rgba(161, 161, 170, 0.25)",
                            }}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="num-clean inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                <span
                                    className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white transition-colors duration-300"
                                    style={{
                                        backgroundColor: selectedItem
                                            ? selectedItem.solid
                                            : "#18181B",
                                    }}
                                >
                                    {index + 1}
                                </span>
                                <span>
                                    Pertanyaan {index + 1} dari{" "}
                                    {questions.length}
                                </span>
                            </span>

                            {selectedItem ? (
                                <span
                                    key={`badge-${question.id}-${selectedItem.score}`}
                                    className={`motion-fade inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${selectedItem.pillBgClass}`}
                                >
                                    <LikertMoodIcon
                                        score={selectedItem.score}
                                        className="h-4 w-4"
                                    />
                                    <span className="num-clean">
                                        {selectedItem.score} ·{" "}
                                        {selectedItem.label}
                                    </span>
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-zinc-300 px-2.5 py-1 text-[11.5px] font-medium text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
                                    Belum dipilih
                                </span>
                            )}
                        </div>

                        <p className="font-display mt-3 text-[15.5px] font-bold leading-snug text-zinc-950 dark:text-white sm:text-base">
                            {question.pertanyaan}
                        </p>

                        {/* Circular Animated Mood Likert Picker */}
                        <div className="mt-5">
                            <LikertScalePicker
                                name={`question_${question.id}`}
                                value={selectedScore}
                                readOnly={readOnly}
                                onChange={(score) =>
                                    onChange(question.id, score)
                                }
                                size="md"
                                showFullLabels
                                ariaLabel={question.pertanyaan}
                            />
                        </div>
                    </div>
                );
            })}

            {errors.answers && (
                <InputError
                    message={errors.answers}
                    className="mt-2 text-center text-red-600 dark:text-red-400"
                />
            )}
        </div>
    );
}

export function EvaluationFormActions({
    processing,
    readOnly,
    answeredCount = 0,
    totalQuestions = 0,
    onSaveDraft,
    onSubmit,
}) {
    if (readOnly) {
        return null;
    }

    const allAnswered =
        totalQuestions > 0 && answeredCount >= totalQuestions;

    return (
        <div className="sticky bottom-4 z-20 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-[#121215]/95 sm:flex-row sm:items-center">
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
                {allAnswered ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-green-700 dark:text-green-400">
                        <HiOutlineCheckCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>
                            Semua {totalQuestions} pertanyaan sudah terjawab.
                            Siap dikirim!
                        </span>
                    </span>
                ) : (
                    <span className="num-clean">
                        Terjawab <strong>{answeredCount}</strong> dari{" "}
                        <strong>{totalQuestions}</strong> pertanyaan. Anda dapat
                        menyimpan sebagai draft kapan saja.
                    </span>
                )}
            </div>

            <div className="flex items-center justify-end gap-2.5">
                <button
                    type="button"
                    onClick={onSaveDraft}
                    disabled={processing}
                    className="motion-press inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                    {processing ? "Menyimpan..." : "Simpan Draft"}
                </button>

                <button
                    type="button"
                    onClick={onSubmit}
                    disabled={processing}
                    className="motion-press inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                >
                    <HiOutlinePaperAirplane className="h-4 w-4" />
                    <span>{processing ? "Mengirim..." : "Kirim Evaluasi"}</span>
                </button>
            </div>
        </div>
    );
}

export default EvaluationQuestionList;
