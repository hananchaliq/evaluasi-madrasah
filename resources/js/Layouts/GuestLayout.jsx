import ApplicationLogo from "@/Components/ApplicationLogo";
import LembagaLogo from "@/Components/LembagaLogo";
import ThemeToggle from "@/Components/ThemeToggle";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-zinc-50">
            <div className="motion-enter grid min-h-screen grid-cols-1 lg:grid-cols-12">
                {/* LEFT COLUMN: 30% DEEP MATTE BLACK INSTITUTIONAL ANCHOR */}
                <aside className="flex flex-col justify-between gap-10 border-b border-zinc-800 bg-[#111113] px-6 py-8 text-zinc-50 dark:bg-[#0C0C0E] sm:px-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-14 lg:py-12">
                    <div className="flex items-center justify-between gap-4">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <ApplicationLogo className="h-9 w-auto sm:h-10" />
                                <LembagaLogo className="h-9 w-auto sm:h-10" />
                            </div>
                            <div>
                                <div className="font-display text-sm font-bold tracking-tight text-white sm:text-[15px]">
                                    MAKN Ende
                                </div>
                                <div className="text-xs text-zinc-400">
                                    Kementerian Agama RI
                                </div>
                            </div>
                        </Link>

                        <div className="lg:hidden">
                            <ThemeToggle />
                        </div>
                    </div>

                    <div className="my-auto py-4 lg:py-0">
                        <h1 className="font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[34px]">
                            Sistem Evaluasi Pembelajaran Madrasah.
                        </h1>
                        <p className="mt-3.5 max-w-md text-sm leading-relaxed text-zinc-400">
                            Akses terpadu untuk siswa, guru, dan administrator
                            dalam pengelolaan evaluasi kinerja pembelajaran
                            secara transparan, aman, dan akuntabel.
                        </p>

                        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-zinc-800 pt-5">
                            <div>
                                <div className="num-clean text-lg font-bold text-green-400 sm:text-xl">
                                    100%
                                </div>
                                <div className="mt-0.5 text-xs text-zinc-400">
                                    Privasi Anonim
                                </div>
                            </div>
                            <div>
                                <div className="num-clean text-lg font-bold text-white sm:text-xl">
                                    3 Peran
                                </div>
                                <div className="mt-0.5 text-xs text-zinc-400">
                                    Siswa · Guru · Admin
                                </div>
                            </div>
                            <div>
                                <div className="font-display text-lg font-bold text-white sm:text-xl">
                                    Audit
                                </div>
                                <div className="mt-0.5 text-xs text-zinc-400">
                                    Riwayat Tercatat
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hidden text-xs text-zinc-500 lg:block">
                        &copy; {new Date().getFullYear()} MAKN Ende · Penjaminan
                        Mutu Pembelajaran
                    </div>
                </aside>

                {/* RIGHT COLUMN: 60% PURE WHITE / CARBON FORM WORKSPACE */}
                <main className="relative flex flex-col items-center justify-center bg-white px-6 py-10 dark:bg-[#121215] sm:px-10 lg:col-span-7 lg:px-14">
                    <div className="absolute right-6 top-6 hidden items-center gap-3 lg:flex">
                        <Link
                            href="/"
                            className="text-xs font-semibold text-zinc-500 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                        >
                            Beranda Utama
                        </Link>
                        <ThemeToggle />
                    </div>

                    <div className="w-full max-w-[400px]">{children}</div>

                    <p className="mt-8 text-center text-xs text-zinc-500 lg:hidden">
                        &copy; {new Date().getFullYear()} MAKN Ende · Sistem
                        Evaluasi Pembelajaran
                    </p>
                </main>
            </div>
        </div>
    );
}
