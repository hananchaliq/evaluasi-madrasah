import LikertScalePicker, {
    LIKERT_SPECTRUM,
    LIKERT_TRACK_GRADIENT,
    LikertMoodIcon,
    getSpectrumItem,
} from "@/Components/StudentEvaluations/LikertScalePicker";
import { useState } from "react";
import {
    HiOutlineArrowPath,
    HiOutlineBookOpen,
    HiOutlineChartBar,
    HiOutlineCheckCircle,
    HiOutlineClipboardDocumentCheck,
    HiOutlineDocumentArrowDown,
    HiOutlinePaperAirplane,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

const DEMO_QUESTIONS = [
    {
        id: "q1",
        text: "Guru menyampaikan tujuan dan alur pembelajaran secara jelas di awal pertemuan.",
    },
    {
        id: "q2",
        text: "Guru membuka ruang diskusi dan menjawab pertanyaan siswa secara objektif.",
    },
];

const FEATURES = [
    {
        id: "likert",
        tag: "01 · Instrumen Objektif",
        title: "Simulasi Kuesioner Anonim Skala 1–5",
        summary:
            "Siswa menilai lewat lingkaran ekspresi interaktif bergradasi warna dengan simpan draft otomatis dan perlindungan anonimitas penuh.",
        icon: HiOutlineClipboardDocumentCheck,
    },
    {
        id: "analytics",
        tag: "02 · Analitik Real-Time",
        title: "Pemantauan Kelas & 6 Dimensi Analitik",
        summary:
            "Pantau progres per kelas, peringkat guru, dan sebaran jawaban skala STS–SS dalam satu layar.",
        icon: HiOutlineChartBar,
    },
    {
        id: "templates",
        tag: "03 · Ekspor & Impor Resmi",
        title: "Template Excel 2-Sheet & PDF Berkop MAKN",
        summary:
            "Impor data massal dengan validasi otomatis serta cetak laporan PDF berkop surat resmi siap tanda tangan.",
        icon: HiOutlineDocumentArrowDown,
    },
    {
        id: "guides",
        tag: "04 · Ramah Pengguna Awam",
        title: "Panduan Interaktif di Setiap Menu",
        summary:
            "Setiap menu Admin, Guru, dan Siswa dilengkapi panduan langkah demi langkah berbahasa Indonesia yang mudah dipahami.",
        icon: HiOutlineBookOpen,
    },
];

const ANALYTICS_VIEWS = {
    teacher: [
        { name: "Pendidik Produktif PPLG", meta: "64 responden", score: 4.82 },
        { name: "Pendidik Fikih & Akidah", meta: "58 responden", score: 4.56 },
        { name: "Pendidik Matematika", meta: "52 responden", score: 4.18 },
    ],
    kelas: [
        { name: "XI PPLG 1", meta: "348 / 360 evaluasi", score: 4.71 },
        { name: "XII DKV 1", meta: "330 / 360 evaluasi", score: 4.54 },
        { name: "X PPLG 2", meta: "304 / 360 evaluasi", score: 4.29 },
    ],
    subject: [
        { name: "Pemrograman Web", meta: "Kejuruan", score: 4.78 },
        { name: "Fikih & Akidah", meta: "Keagamaan", score: 4.61 },
        { name: "Desain Antarmuka", meta: "Kejuruan", score: 4.44 },
    ],
};

function getPredicate(avg) {
    if (avg >= 4.25) return { label: "Sangat Baik", spectrumScore: 5 };
    if (avg >= 3.5) return { label: "Baik", spectrumScore: 4 };
    if (avg >= 2.75) return { label: "Cukup", spectrumScore: 3 };
    if (avg >= 1.75) return { label: "Kurang", spectrumScore: 2 };
    return { label: "Perlu Pembinaan", spectrumScore: 1 };
}

export default function InteractiveFeatureShowcase() {
    const [activeFeature, setActiveFeature] = useState("likert");
    const [demoScores, setDemoScores] = useState({ q1: 5, q2: 4 });
    const [simState, setSimState] = useState("idle"); // idle | draft | submitted
    const [analyticsDim, setAnalyticsDim] = useState("teacher");

    const avgScore = (demoScores.q1 + demoScores.q2) / 2;
    const avgPct = Math.round((avgScore / 5) * 100);
    const pred = getPredicate(avgScore);
    const avgMood = getSpectrumItem(pred.spectrumScore);

    const handleScoreChange = (qid, score) => {
        setDemoScores((prev) => ({ ...prev, [qid]: score }));
        if (simState !== "idle") setSimState("idle");
    };

    const handleSaveDraft = () => {
        setSimState("draft");
    };

    const handleSubmitDemo = () => {
        setSimState("submitted");
    };

    const handleResetDemo = () => {
        setDemoScores({ q1: 5, q2: 4 });
        setSimState("idle");
    };

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Clickable Feature Pillars */}
            <div
                className="space-y-2.5 lg:col-span-5"
                role="tablist"
                aria-label="Keunggulan fitur sistem"
            >
                {FEATURES.map((feat) => {
                    const active = activeFeature === feat.id;
                    const Icon = feat.icon;

                    return (
                        <button
                            key={feat.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveFeature(feat.id)}
                            className={`relative flex w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 ${
                                active
                                    ? "border-zinc-950 bg-white shadow-sm before:absolute before:inset-y-3 before:left-0 before:w-[3px] before:rounded-r before:bg-green-600 dark:border-zinc-200 dark:bg-[#121215]"
                                    : "border-zinc-200 bg-[#F7F7F7]/60 hover:border-zinc-300 hover:bg-white dark:border-zinc-800/80 dark:bg-[#121215]/50 dark:hover:border-zinc-700 dark:hover:bg-[#121215]"
                            }`}
                        >
                            <Icon
                                className={`mt-0.5 h-5 w-5 shrink-0 ${
                                    active
                                        ? "text-green-700 dark:text-green-500"
                                        : "text-zinc-400 dark:text-zinc-500"
                                }`}
                            />
                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                                    {feat.tag}
                                </p>
                                <h3 className="font-display mt-0.5 text-[15px] font-bold text-zinc-950 dark:text-white">
                                    {feat.title}
                                </h3>
                                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {feat.summary}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Right Column: Live Interactive Stage */}
            <div className="lg:col-span-7">
                <div
                    key={activeFeature}
                    className="motion-enter flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#121215] sm:p-7"
                >
                    {activeFeature === "likert" && (
                        <div className="space-y-4">
                            {/* Dynamic Header with Live Animated Mood Orb */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                                <div>
                                    <span className="text-xs font-semibold text-green-700 dark:text-green-500">
                                        Coba Klik Lingkaran Ekspresi 1–5
                                    </span>
                                    <h4 className="font-display mt-0.5 text-lg font-bold text-zinc-950 dark:text-white">
                                        Simulasi Formulir Evaluasi Siswa
                                    </h4>
                                </div>

                                {/* Live Animated Mood Score Capsule */}
                                <div className="flex items-center gap-3 rounded-xl bg-[#111113] px-3.5 py-2 text-white dark:bg-zinc-50 dark:text-zinc-950">
                                    <span
                                        key={`avg-orb-${avgMood.score}`}
                                        className="likert-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                                        style={{
                                            background: avgMood.gradient,
                                            boxShadow: avgMood.glow,
                                        }}
                                    >
                                        <LikertMoodIcon
                                            score={avgMood.score}
                                            className="h-6 w-6"
                                            animated
                                        />
                                    </span>
                                    <div className="text-right">
                                        <div className="text-[10px] opacity-70">
                                            Rerata Simulasi
                                        </div>
                                        <div className="num-clean text-lg font-extrabold leading-tight">
                                            {avgScore
                                                .toFixed(2)
                                                .replace(".", ",")}
                                            <span className="ml-1 text-[11px] font-medium opacity-60">
                                                / 5,00
                                            </span>
                                        </div>
                                        <div
                                            className="text-[10.5px] font-bold"
                                            style={{ color: avgMood.solid }}
                                        >
                                            {pred.label}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Spectrum Micro-Legend Strip */}
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F7F7F7] px-3 py-2 text-[11px] dark:bg-[#17171C]">
                                <span className="font-medium text-zinc-500 dark:text-zinc-400">
                                    Spektrum Warna:
                                </span>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    {LIKERT_SPECTRUM.map((item) => (
                                        <span
                                            key={item.score}
                                            className="inline-flex items-center gap-1 font-semibold text-zinc-700 dark:text-zinc-300"
                                        >
                                            <span
                                                className="h-2.5 w-2.5 rounded-full"
                                                style={{
                                                    background: item.gradient,
                                                }}
                                            />
                                            <span>{item.short}</span>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Interactive Circular Question Cards */}
                            <div className="space-y-3.5">
                                {DEMO_QUESTIONS.map((q, idx) => {
                                    const current = getSpectrumItem(
                                        demoScores[q.id],
                                    );
                                    return (
                                        <div
                                            key={q.id}
                                            className="relative overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F7F7]/80 p-4 pl-5 transition-colors dark:border-zinc-800 dark:bg-[#17171C]"
                                        >
                                            {/* Left mood-colored live accent bar */}
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-y-0 left-0 w-1 transition-colors duration-300"
                                                style={{
                                                    backgroundColor:
                                                        current.solid,
                                                }}
                                            />

                                            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                                                <p className="flex-1 text-[13px] font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                                                    <span
                                                        className="num-clean mr-2 font-extrabold"
                                                        style={{
                                                            color: current.solid,
                                                        }}
                                                    >
                                                        0{idx + 1}.
                                                    </span>
                                                    {q.text}
                                                </p>
                                            </div>

                                            <LikertScalePicker
                                                name={`landing_sim_${q.id}`}
                                                value={demoScores[q.id]}
                                                onChange={(score) =>
                                                    handleScoreChange(
                                                        q.id,
                                                        score,
                                                    )
                                                }
                                                size="sm"
                                                ariaLabel={q.text}
                                            />
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Spectrum Progress + Interactive Draft / Submit Bar */}
                            <div className="space-y-3 pt-1">
                                <div>
                                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                                        <span className="inline-flex items-center gap-1.5 font-medium">
                                            <HiOutlineShieldCheck className="h-4 w-4 text-green-700 dark:text-green-500" />
                                            Mode anonim aktif · identitas tidak
                                            ditampilkan
                                        </span>
                                        <span className="num-clean font-bold text-zinc-900 dark:text-white">
                                            {avgPct}%
                                        </span>
                                    </div>
                                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                        <div
                                            className="h-full rounded-full transition-all duration-400"
                                            style={{
                                                width: `${avgPct}%`,
                                                background:
                                                    LIKERT_TRACK_GRADIENT,
                                            }}
                                        />
                                    </div>
                                </div>

                                {simState === "submitted" ? (
                                    <div className="motion-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-500/40 bg-green-500/10 px-4 py-3 text-xs">
                                        <div className="flex items-center gap-2.5">
                                            <HiOutlineCheckCircle className="h-5 w-5 shrink-0 text-green-600 dark:text-green-400" />
                                            <div>
                                                <p className="font-bold text-zinc-950 dark:text-white">
                                                    Simulasi Evaluasi Terkirim Anonim!
                                                </p>
                                                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                                    Skor rerata{" "}
                                                    <strong>
                                                        {avgScore
                                                            .toFixed(2)
                                                            .replace(".", ",")}
                                                    </strong>{" "}
                                                    ({pred.label}) langsung masuk
                                                    agregasi guru.
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleResetDemo}
                                            className="motion-press inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100"
                                        >
                                            <HiOutlineArrowPath className="h-3.5 w-3.5" />
                                            Ulangi
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                                        <div className="text-[11.5px] font-medium text-zinc-500 dark:text-zinc-400">
                                            {simState === "draft" ? (
                                                <span className="motion-fade inline-flex items-center gap-1.5 font-semibold text-green-700 dark:text-green-400">
                                                    <HiOutlineCheckCircle className="h-4 w-4" />
                                                    Draft simulasi tersimpan
                                                </span>
                                            ) : (
                                                <span>
                                                    Coba tekan tombol di samping
                                                    seperti siswa asli
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={handleSaveDraft}
                                                className="motion-press inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-white px-3.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#18181D] dark:text-zinc-100 dark:hover:bg-zinc-800"
                                            >
                                                Simpan Draft
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleSubmitDemo}
                                                className="motion-press inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-green-700 px-4 text-xs font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                            >
                                                <HiOutlinePaperAirplane className="h-3.5 w-3.5" />
                                                <span>Kirim Simulasi</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeFeature === "analytics" && (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                                <div>
                                    <span className="text-xs font-semibold text-green-700 dark:text-green-500">
                                        Coba Ganti Dimensi Analitik
                                    </span>
                                    <h4 className="font-display mt-0.5 text-lg font-bold text-zinc-950 dark:text-white">
                                        Rekap Skor Multi-Dimensi Real-Time
                                    </h4>
                                </div>
                                <div className="inline-flex rounded-lg border border-zinc-200 bg-[#F7F7F7] p-0.5 dark:border-zinc-800 dark:bg-[#18181D]">
                                    {[
                                        { id: "teacher", label: "Per Guru" },
                                        { id: "kelas", label: "Per Kelas" },
                                        { id: "subject", label: "Per Mapel" },
                                    ].map((dim) => (
                                        <button
                                            key={dim.id}
                                            type="button"
                                            onClick={() =>
                                                setAnalyticsDim(dim.id)
                                            }
                                            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                                                analyticsDim === dim.id
                                                    ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                                                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                            }`}
                                        >
                                            {dim.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div
                                key={analyticsDim}
                                className="motion-fade divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800"
                            >
                                {ANALYTICS_VIEWS[analyticsDim].map((item, i) => (
                                    <div
                                        key={item.name}
                                        className="flex items-center justify-between gap-4 p-4"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold tabular-nums text-zinc-400">
                                                    0{i + 1}
                                                </span>
                                                <p className="font-display truncate text-sm font-bold text-zinc-950 dark:text-white">
                                                    {item.name}
                                                </p>
                                            </div>
                                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                                {item.meta}
                                            </p>
                                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                                <div
                                                    className="motion-bar h-full rounded-full bg-green-600 dark:bg-green-500"
                                                    style={{
                                                        width: `${(item.score / 5) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <div className="num-clean text-xl font-extrabold text-green-700 dark:text-green-500">
                                                {item.score
                                                    .toFixed(2)
                                                    .replace(".", ",")}
                                            </div>
                                            <div className="text-[11px] text-zinc-400">
                                                dari 5,00
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                Administrator dapat menganalisis hingga{" "}
                                <strong className="text-zinc-900 dark:text-zinc-200">
                                    6 dimensi
                                </strong>{" "}
                                (Guru, Kelas, Mata Pelajaran, Kategori Mapel,
                                Tahun Akademik, Semester) beserta grafik sebaran
                                jawaban per butir pertanyaan.
                            </p>
                        </div>
                    )}

                    {activeFeature === "templates" && (
                        <div className="space-y-5">
                            <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
                                <span className="text-xs font-semibold text-green-700 dark:text-green-500">
                                    Standar Dokumen Resmi Madrasah
                                </span>
                                <h4 className="font-display mt-0.5 text-lg font-bold text-zinc-950 dark:text-white">
                                    PDF Berkop Dual-Logo &amp; Excel 2-Sheet
                                </h4>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {/* Mini Official PDF Mockup */}
                                <div className="rounded-xl border border-zinc-200 bg-[#F7F7F7] p-4 dark:border-zinc-800 dark:bg-[#18181D]">
                                    <div className="rounded-lg border border-zinc-200 bg-white p-3.5 text-zinc-950 shadow-xs">
                                        <div className="border-b-2 border-zinc-950 pb-2 text-center">
                                            <div className="text-[8px] font-bold tracking-widest text-zinc-500">
                                                KEMENTERIAN AGAMA RI
                                            </div>
                                            <div className="font-display text-[11px] font-extrabold">
                                                MAKN ENDE
                                            </div>
                                            <div className="mt-1 h-[2px] w-full bg-green-700" />
                                        </div>
                                        <div className="mt-2.5 grid grid-cols-3 overflow-hidden rounded border border-zinc-200 text-center">
                                            <div className="bg-[#111113] p-1.5 text-white">
                                                <div className="text-[7px] opacity-70">
                                                    SKOR
                                                </div>
                                                <div className="num-clean text-xs font-bold">
                                                    4,42
                                                </div>
                                            </div>
                                            <div className="p-1.5">
                                                <div className="text-[7px] text-zinc-500">
                                                    RESPONS
                                                </div>
                                                <div className="num-clean text-xs font-bold">
                                                    1.842
                                                </div>
                                            </div>
                                            <div className="border-l border-zinc-200 p-1.5">
                                                <div className="text-[7px] text-zinc-500">
                                                    PREDIKAT
                                                </div>
                                                <div className="text-[9px] font-bold text-green-700">
                                                    Sangat Baik
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-2.5 space-y-1">
                                            <div className="h-2.5 w-full rounded-xs bg-zinc-900" />
                                            <div className="h-2 w-full rounded-xs bg-zinc-100" />
                                            <div className="h-2 w-5/6 rounded-xs bg-zinc-100" />
                                        </div>
                                    </div>
                                    <p className="font-display mt-3 text-xs font-bold text-zinc-950 dark:text-white">
                                        7 Template Laporan PDF Resmi
                                    </p>
                                    <p className="mt-0.5 text-[11.5px] text-zinc-500 dark:text-zinc-400">
                                        Kop surat resmi, predikat otomatis,
                                        status anonim, dan blok tanda tangan
                                        Kepala Madrasah.
                                    </p>
                                </div>

                                {/* Mini 2-Sheet Excel Mockup */}
                                <div className="rounded-xl border border-zinc-200 bg-[#F7F7F7] p-4 dark:border-zinc-800 dark:bg-[#18181D]">
                                    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white text-zinc-950 shadow-xs">
                                        <div className="bg-[#111113] px-3 py-2 text-[9px] font-bold text-white">
                                            MAKN ENDE · TEMPLATE IMPORT
                                        </div>
                                        <div className="bg-green-700 px-3 py-1 text-[8.5px] font-semibold text-white">
                                            Format NIP/NIS Teks · Dropdown 1/0
                                        </div>
                                        <div className="space-y-1.5 p-2.5 text-[9.5px]">
                                            <div className="grid grid-cols-3 gap-1 font-bold text-zinc-800">
                                                <span className="rounded bg-zinc-100 px-1.5 py-1">
                                                    nama
                                                </span>
                                                <span className="rounded bg-zinc-100 px-1.5 py-1">
                                                    email
                                                </span>
                                                <span className="rounded bg-zinc-100 px-1.5 py-1">
                                                    nip
                                                </span>
                                            </div>
                                            <div className="flex gap-1 pt-1">
                                                <span className="rounded-t bg-green-700 px-2 py-0.5 text-[8.5px] font-bold text-white">
                                                    Data Import
                                                </span>
                                                <span className="rounded-t bg-zinc-200 px-2 py-0.5 text-[8.5px] font-semibold text-zinc-700">
                                                    Panduan &amp; Contoh
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="font-display mt-3 text-xs font-bold text-zinc-950 dark:text-white">
                                        11 Template Impor + 6 Ekspor Excel
                                    </p>
                                    <p className="mt-0.5 text-[11.5px] text-zinc-500 dark:text-zinc-400">
                                        Dilengkapi sheet panduan contoh,
                                        validasi otomatis, serta formula
                                        ringkasan dinamis.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeFeature === "guides" && (
                        <div className="space-y-5">
                            <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
                                <span className="text-xs font-semibold text-green-700 dark:text-green-500">
                                    Dirancang untuk Semua Tingkat Pengguna
                                </span>
                                <h4 className="font-display mt-0.5 text-lg font-bold text-zinc-950 dark:text-white">
                                    Panduan Fitur Terintegrasi di Setiap Menu
                                </h4>
                            </div>

                            <div className="rounded-xl border border-zinc-200 bg-[#F7F7F7] p-4 dark:border-zinc-800 dark:bg-[#18181D]">
                                <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-700">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950">
                                            <HiOutlineBookOpen className="h-4 w-4" />
                                        </span>
                                        <span className="font-display text-xs font-bold text-zinc-950 dark:text-white">
                                            Panduan Menu: Pemantauan Evaluasi
                                        </span>
                                    </div>
                                    <span className="rounded-md bg-green-700 px-2.5 py-1 text-[10.5px] font-semibold text-white">
                                        Panduan Lengkap
                                    </span>
                                </div>
                                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {[
                                        "Pilih Tahun Akademik, Semester, dan Kelas di baris filter atas.",
                                        "Ganti mode Terkirim atau Draft untuk cek siswa yang belum selesai.",
                                        "Cek progres per kelas untuk menemukan rombel dengan respons rendah.",
                                        "Klik Detail pada baris guru untuk melihat grafik sebaran jawaban.",
                                    ].map((step, i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-2 rounded-lg border border-zinc-200 bg-white p-2.5 text-[11.5px] text-zinc-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
                                        >
                                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                                                {i + 1}
                                            </span>
                                            <span>{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                {[
                                    "25 Panduan Menu Lengkap",
                                    "Bisa Dilipat per Halaman",
                                    "Pencarian Cepat Semua Menu",
                                ].map((item) => (
                                    <span
                                        key={item}
                                        className="inline-flex items-center gap-1.5"
                                    >
                                        <HiOutlineCheckCircle className="h-4 w-4 text-green-700 dark:text-green-500" />
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
