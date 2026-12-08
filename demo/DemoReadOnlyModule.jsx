import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import {
    HiOutlineArrowLeft,
    HiOutlineInformationCircle,
    HiOutlineLockClosed,
} from "react-icons/hi2";

export default function DemoReadOnlyModule({ moduleConfig }) {
    const {
        title = "Pratinjau Modul",
        subtitle = "Tampilan visual contoh data pada Mode Pratinjau Online",
        columns = [],
        rows = [],
    } = moduleConfig || {};

    return (
        <AdminLayout title={title} subtitle={subtitle}>
            <Head title={title} />

            <div className="space-y-5">
                {/* Polite Visual Preview Mode Notice */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#121215]">
                    <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#111113] text-green-400 dark:bg-zinc-50 dark:text-green-700">
                            <HiOutlineInformationCircle className="h-5 w-5" />
                        </span>
                        <div>
                            <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                                Mode Pratinjau Visual (Baca Saja)
                            </h2>
                            <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                Halaman ini menampilkan contoh tampilan data untuk
                                presentasi visual. Fitur tambah, ubah, hapus,
                                impor Excel 2-sheet, dan unduh PDF berkop aktif
                                penuh pada instalasi lokal/server dari repositori
                                GitHub.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-[#1A1A1F] dark:text-zinc-400">
                            <HiOutlineLockClosed className="h-3.5 w-3.5" />
                            Input Dinonaktifkan di Demo
                        </span>
                        <Link
                            href={route("admin.dashboard")}
                            className="motion-press inline-flex items-center gap-1.5 rounded-lg bg-green-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-green-800 dark:bg-green-600"
                        >
                            <HiOutlineArrowLeft className="h-3.5 w-3.5" />
                            Beranda Admin
                        </Link>
                    </div>
                </div>

                {/* Clean Sample Data Table */}
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]">
                    <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                        <div>
                            <h3 className="font-display text-[15px] font-bold text-zinc-950 dark:text-white">
                                Contoh Data: {title}
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                {rows.length} baris sampel simulasi MAKN Ende
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-zinc-200 bg-[#F7F7F7] text-[11.5px] font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-[#0E0E10] dark:text-zinc-400">
                                    {columns.map((col) => (
                                        <th key={col} className="px-5 py-3">
                                            {col}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                {rows.map((cells, rIdx) => (
                                    <tr
                                        key={rIdx}
                                        className="transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                                    >
                                        {cells.map((cell, cIdx) => (
                                            <td
                                                key={cIdx}
                                                className={`px-5 py-3.5 ${
                                                    cIdx === 0
                                                        ? "font-semibold text-zinc-950 dark:text-white"
                                                        : "text-zinc-600 dark:text-zinc-300"
                                                }`}
                                            >
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
