import { useState } from "react";
import {
    HiOutlineChartBar,
    HiOutlineDocumentArrowDown,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

const PORTAL_TABS = [
    { id: "admin", label: "Panel Admin" },
    { id: "teacher", label: "Portal Guru" },
    { id: "student", label: "Portal Siswa" },
];

export default function HeroProductShowcase({ scrollY = 0, reducedMotion = false }) {
    const [activePortal, setActivePortal] = useState("admin");
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    // Smooth multi-depth GPU parallax offsets tied to scrollY (zero overlap)
    const mainShift = reducedMotion ? 0 : clamp(scrollY * 0.035, 0, 22);
    const dockShift = reducedMotion ? 0 : clamp(scrollY * -0.025, -14, 0);

    const handleMouseMove = (e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            x: Number((-py * 3.5).toFixed(2)),
            y: Number((px * 4.5).toFixed(2)),
        });
    };

    const resetTilt = () => setTilt({ x: 0, y: 0 });

    return (
        <div
            className="relative select-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
        >
            {/* Main Interactive Product Frame */}
            <div
                style={{
                    transform: reducedMotion
                        ? undefined
                        : `perspective(1200px) translate3d(0, ${mainShift}px, 0) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_24px_60px_-24px_rgba(9,9,11,0.18)] dark:border-zinc-800 dark:bg-[#121215] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
            >
                {/* Window Chrome + Interactive Role Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-[#F7F7F7] px-4 py-3 dark:border-zinc-800 dark:bg-[#0E0E10]">
                    <div className="flex items-center gap-2">
                        <span className="h-3.5 w-[2.5px] rounded-full bg-green-700 dark:bg-green-500" />
                        <span className="text-[11.5px] font-semibold text-zinc-700 dark:text-zinc-300">
                            Pratinjau Interaktif Portal
                        </span>
                    </div>

                    <div
                        className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-[#121215]"
                        role="tablist"
                        aria-label="Pratinjau peran sistem"
                    >
                        {PORTAL_TABS.map((tab) => {
                            const active = activePortal === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActivePortal(tab.id)}
                                    className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                                        active
                                            ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                                            : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Miniature Shell: 30% Matte Black Sidebar + 60% Live Workspace */}
                <div className="grid grid-cols-12">
                    {/* Mini Black Sidebar */}
                    <div className="hidden border-r border-zinc-800 bg-[#111113] p-3 text-zinc-400 sm:col-span-3 sm:flex sm:flex-col sm:justify-between">
                        <div>
                            <div className="mb-4 flex items-center gap-2 border-b border-zinc-800 pb-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded bg-green-600 text-[10px] font-extrabold text-white">
                                    M
                                </span>
                                <div className="min-w-0">
                                    <div className="font-display truncate text-[11.5px] font-bold text-white">
                                        MAKN Ende
                                    </div>
                                    <div className="truncate text-[9.5px] text-zinc-500">
                                        {activePortal === "admin"
                                            ? "Panel Admin"
                                            : activePortal === "teacher"
                                              ? "Portal Guru"
                                              : "Portal Siswa"}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1 text-[11px]">
                                {(activePortal === "admin"
                                    ? [
                                          "Beranda",
                                          "Pemantauan",
                                          "Analitik",
                                          "Peringkat Guru",
                                          "Laporan PDF",
                                      ]
                                    : activePortal === "teacher"
                                      ? [
                                            "Beranda Guru",
                                            "Hasil Evaluasi",
                                            "Profil Akun",
                                        ]
                                      : [
                                            "Daftar Guru",
                                            "Form Evaluasi",
                                            "Profil Akun",
                                        ]
                                ).map((navItem, i) => (
                                    <div
                                        key={navItem}
                                        className={`relative rounded px-2.5 py-1.5 font-medium ${
                                            i === 0
                                                ? "bg-[#1A1A1E] font-semibold text-white before:absolute before:inset-y-1 before:left-0 before:w-[2.5px] before:rounded-r before:bg-green-500"
                                                : "text-zinc-500"
                                        }`}
                                    >
                                        {navItem}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-2.5 text-[10px]">
                            <span>Status</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-white">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                                Aktif
                            </span>
                        </div>
                    </div>

                    {/* Mini Live Workspace Content */}
                    <div
                        key={activePortal}
                        className="motion-fade col-span-12 space-y-3.5 p-4 sm:col-span-9 sm:p-5"
                    >
                        {activePortal === "admin" && (
                            <>
                                {/* Split KPI Band */}
                                <div className="grid grid-cols-12 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                                    <div className="col-span-5 bg-[#111113] p-3.5 text-white dark:bg-zinc-50 dark:text-zinc-950">
                                        <p className="text-[10px] opacity-75">
                                            Tingkat Respons
                                        </p>
                                        <p className="num-clean mt-1 text-2xl font-extrabold leading-none">
                                            85,3%
                                        </p>
                                        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                            <div
                                                className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                                style={{ width: "85.3%" }}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-7 grid grid-cols-2 divide-x divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-[#16161A]">
                                        <div className="p-3.5">
                                            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                                                Skor Institusi
                                            </p>
                                            <p className="num-clean mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                                                4,42
                                            </p>
                                            <p className="mt-0.5 text-[10px] font-semibold text-green-700 dark:text-green-500">
                                                Sangat Baik
                                            </p>
                                        </div>
                                        <div className="p-3.5">
                                            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                                                Siswa Tuntas
                                            </p>
                                            <p className="num-clean mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                                                78,9%
                                            </p>
                                            <p className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                                                Seluruh kelas
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Class Progress Table Preview */}
                                <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#16161A]">
                                    <div className="flex items-center justify-between border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
                                        <span className="font-display text-xs font-bold text-zinc-950 dark:text-white">
                                            Progres Partisipasi per Kelas
                                        </span>
                                        <HiOutlineChartBar className="h-3.5 w-3.5 text-green-700 dark:text-green-500" />
                                    </div>
                                    <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                        {[
                                            { name: "XI PPLG 1", pct: 96.7 },
                                            { name: "XII DKV 1", pct: 91.7 },
                                            { name: "X PPLG 2", pct: 84.4 },
                                        ].map((cls) => (
                                            <div
                                                key={cls.name}
                                                className="flex items-center justify-between gap-3 px-3.5 py-2 text-[11.5px]"
                                            >
                                                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                    {cls.name}
                                                </span>
                                                <div className="flex items-center gap-2.5">
                                                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                                        <div
                                                            className="motion-bar h-full rounded-full bg-green-600 dark:bg-green-500"
                                                            style={{
                                                                width: `${cls.pct}%`,
                                                            }}
                                                        />
                                                    </div>
                                                    <span className="w-10 text-right font-bold tabular-nums text-zinc-900 dark:text-white">
                                                        {cls.pct
                                                            .toFixed(1)
                                                            .replace(".", ",")}
                                                        %
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {activePortal === "teacher" && (
                            <>
                                <div className="grid grid-cols-12 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                                    <div className="col-span-7 bg-white p-3.5 dark:bg-[#16161A]">
                                        <p className="text-[10px] font-semibold text-green-700 dark:text-green-500">
                                            Mode Anonim Aktif
                                        </p>
                                        <p className="font-display mt-1 text-sm font-bold text-zinc-950 dark:text-white">
                                            Ringkasan Kinerja Mengajar
                                        </p>
                                        <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                                            Agregasi objektif dari seluruh
                                            responden kelas yang diampu.
                                        </p>
                                    </div>
                                    <div className="col-span-5 bg-[#111113] p-3.5 text-white dark:bg-zinc-50 dark:text-zinc-950">
                                        <p className="text-[10px] opacity-75">
                                            Rerata Skor
                                        </p>
                                        <p className="num-clean mt-1 text-2xl font-extrabold leading-none">
                                            4,75
                                        </p>
                                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                            <div
                                                className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                                style={{ width: "95%" }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-[#16161A]">
                                    <div className="font-display text-xs font-bold text-zinc-950 dark:text-white">
                                        Skor per Indikator Pembelajaran
                                    </div>
                                    {[
                                        {
                                            label: "Kejelasan Tujuan & Alur Materi",
                                            score: "4,85",
                                            w: "97%",
                                        },
                                        {
                                            label: "Interaksi & Diskusi Kelas",
                                            score: "4,70",
                                            w: "94%",
                                        },
                                        {
                                            label: "Kedisiplinan & Ketepatan Waktu",
                                            score: "4,65",
                                            w: "93%",
                                        },
                                    ].map((row) => (
                                        <div key={row.label} className="space-y-1">
                                            <div className="flex justify-between text-[11px]">
                                                <span className="text-zinc-600 dark:text-zinc-300">
                                                    {row.label}
                                                </span>
                                                <span className="font-bold tabular-nums text-green-700 dark:text-green-500">
                                                    {row.score}
                                                </span>
                                            </div>
                                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                                                <div
                                                    className="motion-bar h-full rounded-full bg-green-600 dark:bg-green-500"
                                                    style={{ width: row.w }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activePortal === "student" && (
                            <>
                                <div className="grid grid-cols-12 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                                    <div className="col-span-6 bg-white p-3.5 dark:bg-[#16161A]">
                                        <p className="text-[10px] font-semibold text-green-700 dark:text-green-500">
                                            Identitas Dirahasiakan
                                        </p>
                                        <p className="font-display mt-1 text-sm font-bold text-zinc-950 dark:text-white">
                                            Daftar Evaluasi Guru
                                        </p>
                                        <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                                            Simpan draft kapan saja lalu kirim
                                            final dengan tenang.
                                        </p>
                                    </div>
                                    <div className="col-span-6 bg-[#111113] p-3.5 text-white dark:bg-zinc-50 dark:text-zinc-950">
                                        <p className="text-[10px] opacity-75">
                                            Progres Pengisian
                                        </p>
                                        <p className="num-clean mt-1 text-xl font-extrabold leading-none">
                                            2 / 3 Guru
                                        </p>
                                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20 dark:bg-zinc-950/15">
                                            <div
                                                className="motion-bar h-full rounded-full bg-green-500 dark:bg-green-600"
                                                style={{ width: "67%" }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        {
                                            name: "Guru Pemrograman",
                                            status: "Terkirim",
                                            tone: "done",
                                        },
                                        {
                                            name: "Guru Fikih",
                                            status: "Draft",
                                            tone: "draft",
                                        },
                                        {
                                            name: "Guru Matematika",
                                            status: "Isi Evaluasi",
                                            tone: "cta",
                                        },
                                    ].map((card) => (
                                        <div
                                            key={card.name}
                                            className="flex flex-col justify-between gap-2.5 rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-[#16161A]"
                                        >
                                            <div>
                                                <div className="flex items-center gap-1 text-[9.5px] font-semibold">
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${
                                                            card.tone === "done"
                                                                ? "bg-green-600"
                                                                : card.tone ===
                                                                    "draft"
                                                                  ? "bg-amber-500"
                                                                  : "bg-zinc-400"
                                                        }`}
                                                    />
                                                    <span className="text-zinc-500 dark:text-zinc-400">
                                                        {card.tone === "cta"
                                                            ? "Belum"
                                                            : card.status}
                                                    </span>
                                                </div>
                                                <p className="font-display mt-1 text-[11px] font-bold leading-snug text-zinc-950 dark:text-white">
                                                    {card.name}
                                                </p>
                                            </div>
                                            <div
                                                className={`rounded py-1 text-center text-[10px] font-semibold ${
                                                    card.tone === "cta"
                                                        ? "bg-green-700 text-white"
                                                        : card.tone === "draft"
                                                          ? "border border-zinc-900 text-zinc-950 dark:border-zinc-300 dark:text-white"
                                                          : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                                                }`}
                                            >
                                                {card.tone === "cta"
                                                    ? "Isi Evaluasi"
                                                    : card.tone === "draft"
                                                      ? "Lanjutkan"
                                                      : "Selesai"}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Subtle Parallax Companion Trust Bar (clean below frame, zero content overlap) */}
            <div
                style={{
                    transform: `translate3d(0, ${dockShift}px, 0)`,
                }}
                className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-12"
            >
                <div className="flex items-center gap-2.5 rounded-xl bg-[#111113] px-3.5 py-2.5 text-white ring-1 ring-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:ring-zinc-300 sm:col-span-7">
                    <HiOutlineShieldCheck className="h-4.5 w-4.5 shrink-0 text-green-500 dark:text-green-700" />
                    <div className="min-w-0">
                        <p className="font-display text-[11.5px] font-bold leading-tight">
                            100% Privasi Anonim Terjaga
                        </p>
                        <p className="truncate text-[10.5px] opacity-75">
                            Nama siswa disamarkan otomatis di portal guru, PDF &amp; Excel.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-[#121215] sm:col-span-5">
                    <HiOutlineDocumentArrowDown className="h-4.5 w-4.5 shrink-0 text-green-700 dark:text-green-500" />
                    <div className="min-w-0">
                        <p className="font-display text-[11.5px] font-bold leading-tight text-zinc-950 dark:text-white">
                            PDF Berkop &amp; Excel 2-Sheet
                        </p>
                        <p className="truncate text-[10.5px] text-zinc-500 dark:text-zinc-400">
                            Siap cetak &amp; impor massal.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
