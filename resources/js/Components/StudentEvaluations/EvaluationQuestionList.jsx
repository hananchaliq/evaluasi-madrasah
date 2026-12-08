import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";
import { evaluationScale } from "@/utils/evaluationScale";

export function EvaluationQuestionList({
    questions = [],
    answers = {},
    errors = {},
    readOnly = false,
    onChange,
}) {
    // Mengatur visual bulatan berurutan dari 1 (Kiri) ke 5 (Kanan)
    // 1 & 2 = Ungu (Tidak Setuju), 3 = Netral, 4 & 5 = Hijau (Setuju)
    const getCircleStyles = (score, isSelected) => {
        switch (score) {
            case 1: // Paling Kiri - Sangat Tidak Setuju (Besar)
                return {
                    size: "h-12 w-12 sm:h-14 sm:w-14",
                    color: isSelected
                        ? "border-purple-600/80 bg-purple-600/80 text-white ring-4 ring-purple-100"
                        : "border-purple-400/70 text-purple-500/80 hover:bg-purple-50/50",
                };
            case 2: // Kiri Tengah - Tidak Setuju (Sedang)
                return {
                    size: "h-9 w-9 sm:h-11 sm:w-11",
                    color: isSelected
                        ? "border-purple-500/70 bg-purple-500/70 text-white ring-4 ring-purple-50/50"
                        : "border-purple-300/70 text-purple-400/80 hover:bg-purple-50/30",
                };
            case 3: // Tengah - Netral (Kecil)
                return {
                    size: "h-7 w-7 sm:h-8 sm:w-8",
                    color: isSelected
                        ? "border-slate-500 bg-slate-500 text-white ring-4 ring-slate-100"
                        : "border-slate-300 text-slate-400 hover:bg-slate-100",
                };
            case 4: // Kanan Tengah - Setuju (Sedang)
                return {
                    size: "h-9 w-9 sm:h-11 sm:w-11",
                    color: isSelected
                        ? "border-emerald-500/70 bg-emerald-500/70 text-white ring-4 ring-emerald-50/50"
                        : "border-emerald-300/70 text-emerald-400/80 hover:bg-emerald-50/30",
                };
            case 5: // Paling Kanan - Sangat Setuju (Besar)
                return {
                    size: "h-12 w-12 sm:h-14 sm:w-14",
                    color: isSelected
                        ? "border-emerald-600/80 bg-emerald-600/80 text-white ring-4 ring-emerald-100"
                        : "border-emerald-400/70 text-emerald-500/80 hover:bg-emerald-50/50",
                };
            default:
                return { size: "h-10 w-10", color: "border-slate-300" };
        }
    };

    return (
        <div className="space-y-12">
            {questions.map((question, index) => (
                <div
                    key={question.id}
                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10"
                >
                    <div className="space-y-8">
                        {/* Judul Pertanyaan */}
                        <div className="text-center">
                            <p className="text-base font-semibold text-slate-800 sm:text-lg max-w-2xl mx-auto leading-relaxed">
                                {question.pertanyaan}
                            </p>
                        </div>

                        {/* Tempat Memilih Skor */}
                        <div className="mt-8">
                            <InputLabel
                                value="Pilih Skor"
                                className="sr-only"
                            />

                            <div className="flex flex-row items-center justify-center gap-4 sm:gap-8 py-4 select-none">
                                {/* Label Kiri: Tidak Setuju */}
                                <span className="text-sm font-semibold text-purple-600/90 mr-2 sm:mr-4">
                                    Tidak Sesuai
                                </span>

                                {/* Mengurutkan skala naik dari kecil ke besar (1 ke 5) */}
                                {[...evaluationScale]
                                    .sort((a, b) => a.score - b.score)
                                    .map((scale) => {
                                        const isSelected =
                                            Number(answers[question.id]) ===
                                            scale.score;
                                        const inputId = `q_${question.id}_s_${scale.score}`;
                                        const styles = getCircleStyles(
                                            scale.score,
                                            isSelected,
                                        );

                                        return (
                                            <label
                                                htmlFor={inputId}
                                                key={scale.score}
                                                title={scale.description}
                                                className={`
                                                    flex cursor-pointer items-center justify-center rounded-full border-2 
                                                    transition-all duration-200 ease-in-out font-bold
                                                    ${styles.size} ${styles.color}
                                                    ${readOnly ? "cursor-default opacity-40 pointer-events-none" : ""}
                                                `}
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
                                                {/* Indikator angka di dalam lingkaran saat aktif */}
                                                <span
                                                    className={
                                                        isSelected
                                                            ? "text-white text-xs"
                                                            : "opacity-0 text-[10px]"
                                                    }
                                                >
                                                    {scale.score}
                                                </span>
                                            </label>
                                        );
                                    })}

                                {/* Label Kanan: Setuju */}
                                <span className="text-sm font-semibold text-emerald-600/90 ml-2 sm:ml-4">
                                    Sesuai
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {errors.answers && (
                <InputError
                    message={errors.answers}
                    className="mt-2 text-center"
                />
            )}
        </div>
    );
}

export function EvaluationFormActions({
    processing,
    readOnly,
    onSaveDraft,
    onSubmit,
}) {
    if (readOnly) {
        return null;
    }

    return (
        <div className="flex items-center justify-end gap-3 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 mt-6">
            <SecondaryButton
                type="button"
                onClick={onSaveDraft}
                disabled={processing}
                className="rounded-xl px-6 py-2.5"
            >
                {processing ? "Menyimpan..." : "Simpan Draft"}
            </SecondaryButton>

            <PrimaryButton
                type="button"
                onClick={onSubmit}
                disabled={processing}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 focus:bg-emerald-700 px-8 py-2.5 text-white shadow-sm"
            >
                {processing ? "Mengirim..." : "Kirim Evaluasi"}
            </PrimaryButton>
        </div>
    );
}

export default EvaluationQuestionList;

