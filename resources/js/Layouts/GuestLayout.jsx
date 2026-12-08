import ApplicationLogo from "@/Components/ApplicationLogo";
import LembagaLogo from "@/Components/LembagaLogo";
import { Link } from "@inertiajs/react";
import {
    HiOutlineShieldCheck,
    HiOutlineUser,
    HiOutlineAcademicCap,
    HiOutlineCommandLine,
} from "react-icons/hi2";

export default function GuestLayout({ children }) {
    return (
        <div className="relative min-h-screen md:h-screen w-full flex flex-col justify-center items-center p-4 md:p-6 bg-[#0b121f] selection:bg-emerald-500 selection:text-white font-sans text-gray-400 overflow-x-hidden md:overflow-hidden">
            {/* BACKGROUND OVERLAY SVG LARAVEL */}
            <img
                id="background"
                className="absolute -left-20 top-0 max-w-[900px] opacity-25 pointer-events-none hue-rotate-[95deg] saturate-[1.5] brightness-[0.7] z-0 select-none"
                src="https://laravel.com/assets/img/welcome/background.svg"
                alt="Background Gelap"
            />

            {/* BUNDLE WRAPPER: HEADER DAN CONTAINER NEMPEL PROPORSIONAL */}
            <div className="z-10 w-full max-w-5xl flex flex-col gap-4 my-auto">
                {/* HEADER UTAMA: MENEMPEL DI ATAS CONTAINER */}
                <div className="w-full flex flex-col items-center text-center">
                    <Link
                        href="/"
                        className="flex flex-col items-center gap-2 group"
                    >
                        <div className="flex gap-4 items-center">
                            <ApplicationLogo className="h-10 md:h-12 w-auto fill-current text-emerald-500 transition-transform duration-300 group-hover:scale-105" />
                            <span className="w-[1px] h-6 bg-gray-800 transition-colors duration-300 group-hover:bg-emerald-500/50"></span>
                            <LembagaLogo className="h-10 md:h-12 w-auto fill-current text-emerald-500 transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <div className="mt-1">
                            <h1 className="text-base md:text-lg font-bold text-white tracking-wide transition-colors duration-300 group-hover:text-emerald-400">
                                Sistem Evaluasi Pembelajaran
                            </h1>
                            <p className="text-[10px] md:text-[11px] text-emerald-500 font-semibold uppercase tracking-widest mt-0.5 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                                Madrasah Aliyah Kejuruan Negeri Ende
                            </p>
                        </div>
                    </Link>
                </div>

                {/* CONTAINER KARTU UTAMA: RESPONSIF DI SEMUA DEVICE */}
                <div className="w-full h-fit md:max-h-[75vh] bg-[#111827]/60 backdrop-blur-xl border border-gray-800 rounded-2xl grid grid-cols-1 md:grid-cols-12 shadow-2xl overflow-hidden">
                    {/* PANEL KIRI: INFORMASI DAN MATRIKS KARTU */}
                    <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center border-b border-gray-800 md:border-b-0 md:border-r bg-[#0f172a]/20 overflow-y-auto hierarchy-scroll-hide">
                        <div className="space-y-5">
                            <div>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 tracking-wider uppercase">
                                    <span>Wellcome</span>
                                    <span className="text-gray-700">/</span>
                                    <span className="text-emerald-500 font-bold">
                                        Login Autentikasi
                                    </span>
                                </div>
                                <h2 className="mt-1 text-lg md:text-xl font-bold text-white tracking-tight">
                                    Control Center
                                </h2>
                                <p className="mt-1 text-xs text-gray-400 leading-relaxed font-normal">
                                    Platform internal penjaminan mutu madrasah
                                    untuk memantau, mengelola, dan mengaudit
                                    instrumen evaluasi capaian pembelajaran
                                    secara transparan.
                                </p>
                            </div>

                            {/* STATUS INDIKATOR */}
                            <div className="flex gap-2 text-[10px]">
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium select-none">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    SISTEM AKTIF
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-800 border border-gray-700 text-gray-400 font-medium select-none">
                                    PROTECTED ACCESS
                                </span>
                            </div>

                            {/* GRID DAFTAR FITUR DENGAN HOVER INTERAKTIF BERGAYA LARAVEL */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                <div className="p-3 bg-[#1e293b]/10 border border-gray-800/60 rounded-xl flex flex-col gap-2 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#1e293b]/30 group hover:-translate-y-0.5">
                                    <div className="p-1.5 bg-[#0b121f] border border-gray-800 text-emerald-500 rounded-lg w-fit transition-all duration-300 group-hover:border-emerald-500/30 group-hover:bg-[#111c30]">
                                        <HiOutlineUser className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-[11px] uppercase tracking-wider transition-colors duration-300 group-hover:text-emerald-400">
                                            Akses Siswa
                                        </h4>
                                        <p className="text-[11px] text-gray-400 mt-0.5 leading-normal transition-colors duration-300 group-hover:text-gray-300">
                                            Bertindak sebagai responden
                                            pengisian form evaluasi kinerja
                                            pembelajaran guru.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3 bg-[#1e293b]/10 border border-gray-800/60 rounded-xl flex flex-col gap-2 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#1e293b]/30 group hover:-translate-y-0.5">
                                    <div className="p-1.5 bg-[#0b121f] border border-gray-800 text-emerald-500 rounded-lg w-fit transition-all duration-300 group-hover:border-emerald-500/30 group-hover:bg-[#111c30]">
                                        <HiOutlineAcademicCap className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-[11px] uppercase tracking-wider transition-colors duration-300 group-hover:text-emerald-400">
                                            Akses Guru
                                        </h4>
                                        <p className="text-[11px] text-gray-400 mt-0.5 leading-normal transition-colors duration-300 group-hover:text-gray-300">
                                            Pemantauan hasil evaluasi internal
                                            mandiri guna meningkatkan sistem
                                            pembelajaran.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3 bg-[#1e293b]/10 border border-gray-800/60 rounded-xl flex flex-col gap-2 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#1e293b]/30 group hover:-translate-y-0.5">
                                    <div className="p-1.5 bg-[#0b121f] border border-gray-800 text-emerald-500 rounded-lg w-fit transition-all duration-300 group-hover:border-emerald-500/30 group-hover:bg-[#111c30]">
                                        <HiOutlineCommandLine className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-[11px] uppercase tracking-wider transition-colors duration-300 group-hover:text-emerald-400">
                                            Kendali Sistem
                                        </h4>
                                        <p className="text-[11px] text-gray-400 mt-0.5 leading-normal transition-colors duration-300 group-hover:text-gray-300">
                                            Otoritas penuh admin untuk
                                            memanipulasi data user dan instrumen
                                            pertanyaan.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-3 bg-[#1e293b]/10 border border-gray-800/60 rounded-xl flex flex-col gap-2 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#1e293b]/30 group hover:-translate-y-0.5">
                                    <div className="p-1.5 bg-[#0b121f] border border-gray-800 text-emerald-500 rounded-lg w-fit transition-all duration-300 group-hover:border-emerald-500/30 group-hover:bg-[#111c30]">
                                        <HiOutlineShieldCheck className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-[11px] uppercase tracking-wider transition-colors duration-300 group-hover:text-emerald-400">
                                            Audit Transparan
                                        </h4>
                                        <p className="text-[11px] text-gray-400 mt-0.5 leading-normal transition-colors duration-300 group-hover:text-gray-300">
                                            Monitoring komprehensif seluruh
                                            rekam aktivitas evaluasi secara
                                            realtime.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PANEL KANAN: LOGIN COMPONENT (CHILDREN) */}
                    <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-center items-stretch bg-[#030712]/5 overflow-y-auto">
                        <div className="w-full">{children}</div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="w-full text-center mt-2">
                    <p className="text-[11px] text-gray-600 font-medium">
                        © 2026 MAKN Ende. Hak Cipta Dilindungi Undang-Undang.
                    </p>
                </div>
            </div>
        </div>
    );
}
