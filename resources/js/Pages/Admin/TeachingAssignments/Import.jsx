import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import {
    HiOutlineArrowUpTray,
    HiOutlineDocumentArrowDown,
} from "react-icons/hi2";

export default function Import({ type, title }) {
    const { data, setData, post, processing, errors } = useForm({
        file: null,
    });

    const submit = (e) => {
        e.preventDefault();

        // Nembak ke route store import data assignments
        post(route("admin.imports.store", type), {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title={`Import ${title || "Data"}`}>
            <Head title={`Import ${title || "Data"}`} />

            {/* Div pembungkus utama hanya menggunakan class space-y-6 */}
            <div className="space-y-6">
                {/* Header Page */}
                <div className="border-b border-slate-200 pb-4">
                    <h1 className="text-xl font-bold text-slate-800">
                        Import Data {title || "Data"} via Excel
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Silakan unduh template yang telah disediakan, isi data
                        sesuai dengan format kolom, kemudian unggah kembali file
                        tersebut ke sistem.
                    </p>
                </div>

                {/* Form Upload Container */}
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm ">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Download Template Area */}
                        <div className="rounded-lg bg-slate-50 p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-700">
                                    Belum memiliki template berkas?
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Unduh berkas excel standar untuk menghindari
                                    kesalahan struktur data.
                                </p>
                            </div>
                            <a
                                href={route("admin.imports.template", type)}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 shadow-sm shrink-0"
                            >
                                <HiOutlineDocumentArrowDown className="h-4 w-4" />
                                Download Template
                            </a>
                        </div>

                        {/* Input File Area */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-700">
                                Pilih File Excel (.xlsx, .xls, .csv)
                            </label>
                            <div className="mt-1 flex justify-center rounded-lg border-2 border-dashed border-slate-300 px-6 py-8 hover:border-emerald-500 transition">
                                <div className="space-y-1 text-center">
                                    <HiOutlineArrowUpTray className="mx-auto h-10 w-10 text-slate-400" />
                                    <div className="flex text-sm text-slate-600 justify-center">
                                        <label
                                            htmlFor="file-upload"
                                            className="relative cursor-pointer rounded-md bg-white font-medium text-emerald-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-emerald-500 focus-within:ring-offset-2 hover:text-emerald-500"
                                        >
                                            <span>Unggah dokumen</span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                accept=".xlsx, .xls, .csv"
                                                onChange={(e) =>
                                                    setData(
                                                        "file",
                                                        e.target.files[0],
                                                    )
                                                }
                                                className="sr-only"
                                            />
                                        </label>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        {data.file
                                            ? `Terpilih: ${data.file.name}`
                                            : "Maksimal kapasitas file hingga 5MB"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Validasi Error Handling */}
                        {errors.file && (
                            <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700 space-y-1 shadow-sm">
                                <span className="font-semibold block mb-1">
                                    Gagal memproses file Excel:
                                </span>
                                <p className="text-xs">{errors.file}</p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                disabled={processing || !data.file}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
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
