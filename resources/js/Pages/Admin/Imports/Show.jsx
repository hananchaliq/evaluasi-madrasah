import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import {
    HiOutlineArrowUpTray,
    HiOutlineCheckCircle,
    HiOutlineDocumentArrowDown,
    HiOutlineExclamationTriangle,
    HiOutlineInformationCircle,
} from "react-icons/hi2";

export default function Show({
    type,
    title,
    description = null,
    columns = [],
    notes = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        file: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.imports.store", type), {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            title={`Import ${title}`}
            subtitle="Unduh template Excel resmi, lengkapi data, lalu unggah kembali"
        >
            <Head title={`Import ${title}`} />

            <div className="space-y-6">
                {/* SPLIT TEMPLATE DOWNLOAD HERO BAND */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215] lg:grid-cols-12">
                    <div className="p-6 lg:col-span-7 sm:p-7">
                        <p className="text-xs font-semibold text-green-700 dark:text-green-500">
                            Langkah 1 · Unduh Template Resmi
                        </p>
                        <h2 className="font-display mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                            Import Data {title} via Excel
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {description ||
                                "Silakan unduh template Excel standar, isi data sesuai struktur kolom pada tab Data Import, lalu unggah kembali ke sistem."}
                        </p>
                    </div>

                    <div className="flex flex-col justify-between gap-4 bg-[#111113] p-6 text-white dark:bg-zinc-50 dark:text-zinc-950 lg:col-span-5 sm:p-7">
                        <div>
                            <p className="text-xs font-medium opacity-75">
                                Template Excel (.xlsx) Siap Pakai
                            </p>
                            <p className="font-display mt-1 text-base font-bold">
                                2 Sheet: Data Import + Panduan &amp; Contoh
                            </p>
                            <p className="mt-1 text-xs opacity-75">
                                Sudah dilengkapi format teks NIP/NIS, dropdown
                                pilihan, dan tooltip bantuan tiap kolom.
                            </p>
                        </div>

                        <a
                            href={route("admin.imports.template", type)}
                            className="motion-press inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-semibold text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
                        >
                            <HiOutlineDocumentArrowDown className="h-4 w-4 shrink-0" />
                            <span>Download Template {title}</span>
                        </a>
                    </div>
                </div>

                {/* COLUMN STRUCTURE PREVIEW TABLE */}
                {columns.length > 0 && (
                    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]">
                        <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                            <h3 className="font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white">
                                Struktur Kolom Template
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                Nama kolom pada baris pertama tab{" "}
                                <strong className="font-semibold text-zinc-900 dark:text-zinc-200">
                                    Data Import
                                </strong>{" "}
                                tidak boleh diubah
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="border-b border-zinc-200 bg-[#F7F7F7] text-[11.5px] font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-[#0E0E10] dark:text-zinc-400">
                                        <th className="px-5 py-2.5">Kolom</th>
                                        <th className="px-5 py-2.5">Status</th>
                                        <th className="px-5 py-2.5">Contoh</th>
                                        <th className="px-5 py-2.5">
                                            Keterangan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                    {columns.map((col) => (
                                        <tr
                                            key={col.key}
                                            className="transition-colors duration-100 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                                        >
                                            <td className="px-5 py-3">
                                                <div className="font-semibold text-zinc-950 dark:text-white">
                                                    {col.key}
                                                </div>
                                                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                                                    {col.label}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-3">
                                                <span
                                                    className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${
                                                        col.required
                                                            ? "bg-green-700/10 text-green-700 dark:bg-green-500/15 dark:text-green-400"
                                                            : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                                                    }`}
                                                >
                                                    {col.required
                                                        ? "Wajib"
                                                        : "Opsional"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                                {col.example}
                                            </td>
                                            <td className="px-5 py-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                                {col.help}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* UPLOAD FORM CARD */}
                <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#121215]">
                    <div className="mb-4">
                        <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            Langkah 2 · Unggah File Terisi
                        </p>
                        <h3 className="font-display mt-0.5 text-base font-bold text-zinc-950 dark:text-white">
                            Pilih Berkas Excel atau CSV
                        </h3>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <label
                            htmlFor="file-upload"
                            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-[#F7F7F7] px-6 py-8 text-center transition hover:border-green-700 dark:border-zinc-700 dark:bg-[#1A1A1F] dark:hover:border-green-500"
                        >
                            {data.file ? (
                                <HiOutlineCheckCircle className="h-9 w-9 text-green-700 dark:text-green-500" />
                            ) : (
                                <HiOutlineArrowUpTray className="h-9 w-9 text-zinc-400 dark:text-zinc-500" />
                            )}
                            <span className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
                                {data.file
                                    ? data.file.name
                                    : "Klik untuk memilih berkas (.xlsx, .xls, .csv)"}
                            </span>
                            <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                {data.file
                                    ? `${(data.file.size / 1024).toFixed(1)} KB · Siap diproses`
                                    : "Maksimal ukuran berkas 5 MB"}
                            </span>
                            <input
                                id="file-upload"
                                name="file-upload"
                                type="file"
                                accept=".xlsx, .xls, .csv"
                                onChange={(e) =>
                                    setData("file", e.target.files[0])
                                }
                                className="sr-only"
                            />
                        </label>

                        {notes.length > 0 && (
                            <div className="rounded-lg border border-zinc-200 bg-[#F7F7F7] p-4 dark:border-zinc-800 dark:bg-[#1A1A1F]">
                                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                                    <HiOutlineInformationCircle className="h-4 w-4 text-green-700 dark:text-green-500" />
                                    <span>Catatan Penting</span>
                                </div>
                                <ul className="mt-2 list-disc space-y-1 ps-5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {notes.map((note, idx) => (
                                        <li key={idx}>{note}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {errors.file && (
                            <div className="flex items-start gap-3 rounded-lg border border-red-500/35 bg-white p-4 text-sm text-red-700 dark:bg-[#1A1A1F] dark:text-red-400">
                                <HiOutlineExclamationTriangle className="mt-0.5 h-5 w-5 shrink-0" />
                                <div>
                                    <span className="block font-semibold">
                                        Gagal memproses file Excel:
                                    </span>
                                    <p className="mt-0.5 text-xs leading-relaxed">
                                        {errors.file}
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={processing || !data.file}
                                className="motion-press inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-green-600 dark:hover:bg-green-700"
                            >
                                {processing
                                    ? "Sedang Mengimpor..."
                                    : "Proses & Import Sekarang"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
