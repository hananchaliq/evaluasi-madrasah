import InputError from "@/Components/InputError";
import { evaluationScale } from "@/utils/evaluationScale";

export function EvaluationQuestionList({
    questions = [],
    answers = {},
    errors = {},
    readOnly = false,
    onChange,
}) {
    const sortedScale = [...evaluationScale].sort((a, b) => a.score - b.score);

    return (
        <div className="space-y-4">
            {questions.map((question, index) => {
                const selectedScore = Number(answers[question.id]) || null;
                const selectedItem = sortedScale.find(
                    (s) => s.score === selectedScore,
                );

                return (
                    <div
                        key={question.id}
                        className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors dark:border-zinc-800 dark:bg-[#121215] sm:p-6"
                    >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="num-clean text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                Pertanyaan {index + 1} dari {questions.length}
                            </span>
                            {selectedItem ? (
                                <span className="num-clean text-xs font-semibold text-green-700 dark:text-green-500">
                                    Terpilih: {selectedItem.score} (
                                    {selectedItem.label})
                                </span>
                            ) : (
                                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                                    Belum dipilih
                                </span>
                            )}
                        </div>

                        <p className="font-display mt-2 text-base font-bold leading-snug text-zinc-950 dark:text-white">
                            {question.pertanyaan}
                        </p>

                        {/* 5-Button Tactile Likert Selector (min 52px height, clean open numerals, 10% green selected) */}
                        <div
                            className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5"
                            role="radiogroup"
                            aria-label={question.pertanyaan}
                        >
                            {sortedScale.map((scale) => {
                                const isSelected =
                                    selectedScore === scale.score;
                                const inputId = `q_${question.id}_s_${scale.score}`;

                                return (
                                    <label
                                        htmlFor={inputId}
                                        key={scale.score}
                                        title={scale.description}
                                        className={`motion-press flex min-h-[52px] cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-left select-none sm:flex-col sm:justify-center sm:px-2 sm:text-center ${
                                            isSelected
                                                ? "border-green-700 bg-green-700 text-white dark:border-green-600 dark:bg-green-600"
                                                : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#0A0A0B] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                                        } ${
                                            readOnly
                                                ? "pointer-events-none opacity-65"
                                                : ""
                                        }`}
                                    >
                                        <input
                                            id={inputId}
                                            type="radio"
                                            name={`question_${question.id}`}
                                            value={scale.score}
                                            checked={isSelected}
                                            disabled={readOnly}
                                            onChange={() =>
                                                onChange(
                                                    question.id,
                                                    scale.score,
                                                )
                                            }
                                            className="sr-only"
                                        />
                                        <span className="num-clean text-base font-bold">
                                            {scale.score}
                                        </span>
                                        <span
                                            className={`text-xs font-medium leading-tight sm:mt-0.5 sm:text-[11px] ${
                                                isSelected
                                                    ? "text-white/95"
                                                    : "text-zinc-500 dark:text-zinc-400"
                                            }`}
                                        >
                                            {scale.label}
                                        </span>
                                    </label>
                                );
                            })}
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
        <div className="sticky bottom-4 z-20 flex flex-col items-stretch justify-between gap-3 rounded-xl border border-zinc-200 bg-white/95 p-4 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-[#121215]/95 sm:flex-row sm:items-center">
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
                {allAnswered ? (
                    <span className="font-semibold text-green-700 dark:text-green-500">
                        Semua {totalQuestions} pertanyaan sudah terjawab. Siap
                        dikirim.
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
                    className="motion-press inline-flex h-10 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                    {processing ? "Menyimpan..." : "Simpan Draft"}
                </button>

                <button
                    type="button"
                    onClick={onSubmit}
                    disabled={processing}
                    className="motion-press inline-flex h-10 items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                >
                    {processing ? "Mengirim..." : "Kirim Evaluasi"}
                </button>
            </div>
        </div>
    );
}

export default EvaluationQuestionList;
