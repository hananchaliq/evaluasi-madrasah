import {
    EvaluationFormActions,
    EvaluationQuestionList,
} from "@/Components/StudentEvaluations/EvaluationQuestionList";
import EvaluationScaleLegend from "@/Components/StudentEvaluations/EvaluationScaleLegend";
import {
    LIKERT_TRACK_GRADIENT,
    LikertMoodIcon,
    getSpectrumItem,
} from "@/Components/StudentEvaluations/LikertScalePicker";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { useMemo, useState } from "react";
import { HiCheckCircle, HiOutlineArrowLeft } from "react-icons/hi2";

export default function EvaluationForm({
    teacher,
    subjects = [],
    activePeriod,
    evaluation,
    questions = [],
    answers: initialAnswers = {},
    isReadOnly,
}) {
    const [toast, setToast] = useState({ show: false, message: "", type: "" });

    const defaultAnswers = useMemo(() => {
        const mapped = {};
        questions.forEach((question) => {
            mapped[question.id] = initialAnswers[question.id] ?? null;
        });
        return mapped;
    }, [initialAnswers, questions]);

    const form = useForm({
        answers: questions.map((question) => ({
            question_id: question.id,
            score: defaultAnswers[question.id],
        })),
    });

    const { data, setData, processing, errors } = form;

    const answerMap = useMemo(() => {
        return data.answers.reduce((carry, answer) => {
            carry[answer.question_id] = answer.score;
            return carry;
        }, {});
    }, [data.answers]);

    const answeredCount = useMemo(
        () =>
            data.answers.filter(
                (a) => a.score !== null && a.score !== undefined && a.score !== "",
            ).length,
        [data.answers],
    );

    const totalQuestions = questions.length;
    const answerProgress =
        totalQuestions > 0
            ? Math.round((answeredCount / totalQuestions) * 100)
            : 0;

    const liveAvgMood = useMemo(() => {
        const scored = data.answers
            .map((a) => Number(a.score))
            .filter((n) => n >= 1 && n <= 5);
        if (scored.length === 0) return null;
        const avg = scored.reduce((s, n) => s + n, 0) / scored.length;
        return getSpectrumItem(avg);
    }, [data.answers]);

    const updateAnswer = (questionId, score) => {
        setData(
            "answers",
            data.answers.map((answer) =>
                answer.question_id === questionId
                    ? {
                          ...answer,
                          score: score !== null ? parseInt(score, 10) : null,
                      }
                    : answer,
            ),
        );
    };

    const showNotification = (message, type = "success") => {
        setToast({ show: true, message, type });
        setTimeout(
            () => setToast({ show: false, message: "", type: "" }),
            3500,
        );
    };

    const saveDraft = (e) => {
        if (e && e.preventDefault) e.preventDefault();

        form.transform((payload) => ({
            ...payload,
            submit: false,
        }));

        form.put(route("student.evaluations.update", evaluation.id), {
            preserveScroll: true,
            onSuccess: () => {
                showNotification("Draft evaluasi berhasil disimpan.", "success");
            },
            onError: () => {
                showNotification(
                    "Gagal menyimpan draft. Periksa kembali koneksi Anda.",
                    "error",
                );
            },
        });
    };

    const submitEvaluation = (e) => {
        if (e && e.preventDefault) e.preventDefault();

        if (
            !window.confirm(
                "Evaluasi yang sudah dikirim bersifat final dan tidak dapat diubah lagi. Lanjutkan kirim?",
            )
        ) {
            return;
        }

        form.transform((payload) => ({
            ...payload,
            submit: true,
        }));

        form.put(route("student.evaluations.update", evaluation.id), {
            preserveScroll: true,
            onSuccess: () => {
                showNotification("Evaluasi berhasil dikirim ke sistem.", "success");
            },
            onError: () => {
                showNotification(
                    "Gagal mengirim. Pastikan seluruh pertanyaan sudah dijawab.",
                    "error",
                );
            },
        });
    };

    return (
        <AuthenticatedLayout
            header="Formulir Evaluasi Guru"
            subtitle={activePeriod?.nama || ""}
        >
            <Head title={`Evaluasi ${teacher.nama}`} />

            {/* Toast Notification */}
            {toast.show && (
                <div className="motion-enter fixed bottom-5 right-5 z-50">
                    <div
                        className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
                            toast.type === "success"
                                ? "border-green-700 bg-[#111113] text-white dark:bg-zinc-50 dark:text-zinc-950"
                                : "border-red-600 bg-red-600 text-white"
                        }`}
                    >
                        {toast.type === "success" && (
                            <HiCheckCircle className="h-5 w-5 text-green-500" />
                        )}
                        {toast.message}
                    </div>
                </div>
            )}

            <div className="mx-auto max-w-4xl space-y-5">
                <Link
                    href={route("student.dashboard")}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                    <HiOutlineArrowLeft className="h-4 w-4" />
                    <span>Kembali ke Daftar Guru</span>
                </Link>

                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="space-y-5"
                >
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-400">
                            <p className="font-bold">
                                Mohon periksa kembali isian Anda:
                            </p>
                            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
                                {Object.values(errors).map((error, index) => (
                                    <li key={index}>{error}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Teacher & Sticky Progress Header (60% White · 30% Black · 10% Green) */}
                    <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] sm:grid-cols-12">
                        <div className="p-5 sm:col-span-7 sm:p-6">
                            <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                {Array.isArray(subjects)
                                    ? subjects.join(" · ")
                                    : subjects || "Guru Pengajar"}
                            </p>
                            <h2 className="font-display mt-1 text-xl font-bold text-zinc-950 dark:text-white">
                                {teacher.nama}
                            </h2>
                            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                Periode: {activePeriod?.nama || "-"} ·{" "}
                                <span
                                    className={
                                        evaluation.status === "submitted"
                                            ? "font-semibold text-green-700 dark:text-green-500"
                                            : "font-semibold text-amber-700 dark:text-amber-400"
                                    }
                                >
                                    {evaluation.status === "submitted"
                                        ? "Terkirim"
                                        : "Draft"}
                                </span>
                            </p>
                        </div>

                        <div className="flex flex-col justify-between gap-3 bg-[#111113] p-5 text-white dark:bg-zinc-50 dark:text-zinc-950 sm:col-span-5 sm:p-6">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <span className="text-xs opacity-75">
                                        Terjawab
                                    </span>
                                    <div className="num-clean text-xl font-extrabold leading-tight">
                                        {answeredCount} / {totalQuestions}
                                    </div>
                                </div>
                                {liveAvgMood && (
                                    <span
                                        key={`form-mood-${liveAvgMood.score}`}
                                        title={`Kecenderungan saat ini: ${liveAvgMood.label}`}
                                        className="likert-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                                        style={{
                                            background: liveAvgMood.gradient,
                                            boxShadow: liveAvgMood.glow,
                                        }}
                                    >
                                        <LikertMoodIcon
                                            score={liveAvgMood.score}
                                            className="h-6 w-6"
                                            animated
                                        />
                                    </span>
                                )}
                            </div>
                            <div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                    <div
                                        className="h-full rounded-full transition-all duration-300"
                                        style={{
                                            width: `${answerProgress}%`,
                                            background: LIKERT_TRACK_GRADIENT,
                                        }}
                                    />
                                </div>
                                <p className="num-clean mt-1.5 text-[11.5px] opacity-75">
                                    {answerProgress}% pertanyaan telah diisi
                                </p>
                            </div>
                        </div>
                    </div>

                    <EvaluationScaleLegend compact />

                    <EvaluationQuestionList
                        questions={questions}
                        answers={answerMap}
                        errors={errors}
                        readOnly={isReadOnly}
                        onChange={updateAnswer}
                    />

                    <EvaluationFormActions
                        processing={processing}
                        readOnly={isReadOnly}
                        answeredCount={answeredCount}
                        totalQuestions={totalQuestions}
                        onSaveDraft={saveDraft}
                        onSubmit={submitEvaluation}
                    />

                    {isReadOnly && (
                        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-[#121215]">
                            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                Evaluasi ini sudah dikirim atau periode evaluasi
                                sedang terkunci, sehingga jawaban hanya dapat
                                dilihat (baca saja).
                            </p>
                            <Link
                                href={route("student.dashboard")}
                                className="mt-3 inline-block text-sm font-semibold text-green-700 underline underline-offset-4 dark:text-green-500"
                            >
                                Kembali ke Daftar Guru
                            </Link>
                        </div>
                    )}
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
