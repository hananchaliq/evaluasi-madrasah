import ApplicationLogo from "@/Components/ApplicationLogo";
import LembagaLogo from "@/Components/LembagaLogo";
import ThemeToggle from "@/Components/ThemeToggle";
import { Head, Link } from "@inertiajs/react";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Evaluasi Pembelajaran — MAKN Ende" />
            <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-zinc-50">
                <div className="motion-enter mx-auto max-w-[1180px] px-5 sm:px-8">
                    {/* HEADER */}
                    <header className="flex h-[76px] items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                                <ApplicationLogo className="h-8 w-auto sm:h-9" />
                                <LembagaLogo className="h-8 w-auto sm:h-9" />
                            </div>
                            <div className="min-w-0">
                                <div className="font-display text-sm font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[15.5px]">
                                    Evaluasi Pembelajaran
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                                    MAKN Ende
                                </div>
                            </div>
                        </Link>

                        <nav className="flex items-center gap-2.5">
                            <ThemeToggle />
                            {auth?.user ? (
                                <Link
                                    href={route("dashboard")}
                                    className="motion-press inline-flex h-9 items-center justify-center rounded-lg bg-green-700 px-4 text-sm font-semibold text-white hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:bg-green-600 dark:hover:bg-green-700"
                                >
                                    Masuk Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href={route("login")}
                                    className="motion-press inline-flex h-9 items-center justify-center rounded-lg bg-green-700 px-4 text-sm font-semibold text-white hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:bg-green-600 dark:hover:bg-green-700"
                                >
                                    Masuk Portal
                                </Link>
                            )}
                        </nav>
                    </header>

                    {/* HERO: 60% WHITE/CARBON EDITORIAL + 30% SOLID BLACK SPEC PANEL + 10% GREEN CTA */}
                    <main>
                        <section className="grid grid-cols-1 items-stretch gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                            <div className="flex flex-col justify-center lg:col-span-7">
                                <p className="text-[13px] font-semibold text-green-700 dark:text-green-500">
                                    Madrasah Aliyah Kejuruan Negeri Ende
                                </p>
                                <h1 className="font-display mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-[42px]">
                                    Penilaian Mutu Pembelajaran yang Objektif
                                    dan Terukur.
                                </h1>
                                <p className="mt-4 max-w-[540px] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    Portal resmi evaluasi pembelajaran MAKN Ende
                                    untuk pengisian kuesioner siswa secara
                                    anonim, pemantauan partisipasi kelas, serta
                                    rekap analitik multi-dimensi bagi guru dan
                                    pimpinan madrasah.
                                </p>

                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    {auth?.user ? (
                                        <Link
                                            href={route("dashboard")}
                                            className="motion-press inline-flex h-11 items-center justify-center rounded-lg bg-green-700 px-6 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                        >
                                            Buka Dashboard Anda
                                        </Link>
                                    ) : (
                                        <Link
                                            href={route("login")}
                                            className="motion-press inline-flex h-11 items-center justify-center rounded-lg bg-green-700 px-6 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                        >
                                            Masuk ke Sistem
                                        </Link>
                                    )}
                                    <a
                                        href="#peran-sistem"
                                        className="motion-press inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:bg-zinc-800"
                                    >
                                        Pelajari Alur Evaluasi
                                    </a>
                                </div>

                                <p className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">
                                    Akun siswa dan guru dikelola langsung oleh
                                    Administrator MAKN Ende. Hubungi admin jika
                                    belum memiliki kredensial masuk.
                                </p>
                            </div>

                            {/* 30% Architectural Black Spec Panel */}
                            <div className="flex flex-col justify-between rounded-xl bg-[#111113] p-6 text-zinc-50 dark:border dark:border-zinc-800 dark:bg-[#141418] sm:p-7 lg:col-span-5">
                                <div>
                                    <div className="mb-4 flex items-center justify-between gap-2">
                                        <span className="font-display text-[15px] font-bold text-white">
                                            Ringkasan Instrumen Sistem
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                                            <span className="h-2 w-2 rounded-full bg-green-500" />
                                            Sistem Aktif
                                        </span>
                                    </div>

                                    <dl className="divide-y divide-zinc-800">
                                        <div className="flex items-baseline justify-between gap-4 py-3.5">
                                            <dt className="text-[13px] text-zinc-400">
                                                Instrumen Penilaian
                                            </dt>
                                            <dd className="num-clean text-sm font-bold text-white">
                                                Skala Likert 1 – 5
                                            </dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 py-3.5">
                                            <dt className="text-[13px] text-zinc-400">
                                                Privasi Responden
                                            </dt>
                                            <dd className="font-display text-sm font-bold text-green-400">
                                                Mode Anonim Terjaga
                                            </dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 py-3.5">
                                            <dt className="text-[13px] text-zinc-400">
                                                Cakupan Analitik
                                            </dt>
                                            <dd className="num-clean text-sm font-bold text-white">
                                                6 Dimensi · 7 Peringkat
                                            </dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 py-3.5">
                                            <dt className="text-[13px] text-zinc-400">
                                                Format Laporan
                                            </dt>
                                            <dd className="font-display text-sm font-bold text-white">
                                                PDF Siap Cetak & Excel
                                            </dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 pt-3.5">
                                            <dt className="text-[13px] text-zinc-400">
                                                Alur Pengisian
                                            </dt>
                                            <dd className="font-display text-sm font-bold text-white">
                                                Simpan Draft & Finalisasi
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </section>

                        {/* 3-ROLE OVERVIEW STRIP (CLEAN HAIRLINES, ZERO REPETITIVE BOXES) */}
                        <section
                            id="peran-sistem"
                            className="grid grid-cols-1 gap-8 border-t border-zinc-200 py-10 dark:border-zinc-800 md:grid-cols-3 md:gap-10"
                        >
                            <div>
                                <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                                    Portal Siswa (Responden)
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    Menilai setiap guru pengajar di kelas
                                    masing-masing dengan fitur simpan draft
                                    sementara dan jaminan anonimitas penuh.
                                </p>
                            </div>
                            <div>
                                <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                                    Portal Guru (Asatidz)
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    Meninjau ringkasan skor rata-rata serta
                                    rincian nilai per butir pernyataan kuesioner
                                    sebagai bahan refleksi pembelajaran.
                                </p>
                            </div>
                            <div>
                                <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                                    Panel Administrator
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    Mengelola akun guru dan siswa, periode
                                    evaluasi, penugasan kelas, pemantauan
                                    progres, laporan PDF/Excel, dan log audit.
                                </p>
                            </div>
                        </section>
                    </main>

                    {/* FOOTER */}
                    <footer className="flex flex-col items-center justify-between gap-2 border-t border-zinc-200 py-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400 sm:flex-row">
                        <span>
                            &copy; {new Date().getFullYear()} Madrasah Aliyah
                            Kejuruan Negeri Ende.
                        </span>
                        <span>Sistem Informasi Evaluasi Pembelajaran</span>
                    </footer>
                </div>
            </div>
        </>
    );
}
