import { usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { HiCheckCircle, HiXMark, HiExclamationCircle } from "react-icons/hi2";

export default function FlashMessage() {
    // Menggunakan usePage untuk mengambil data flash dari Laravel backend via Inertia
    const { props } = usePage();
    const flash = props?.flash;

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Jika ada flash message success atau error, tampilkan banner
        if (flash?.success || flash?.error) {
            setVisible(true);

            // TIMER DIHAPUS TOTAL BIAR STATIS (NGGAK AKAN HILANG SENDIRI, BRE!)
        }
    }, [flash]);

    if (!visible) return null;

    // Tampilkan jika ada pesan sukses
    if (flash?.success) {
        return (
            <div className="mb-6 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <HiCheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div>{flash.success}</div>
                </div>
                <button
                    type="button"
                    onClick={() => setVisible(false)}
                    className="text-emerald-600 hover:bg-emerald-100 p-1 rounded transition"
                >
                    <HiXMark className="h-4 w-4" />
                </button>
            </div>
        );
    }

    // Tampilkan jika ada pesan error
    if (flash?.error) {
        return (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800 flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <HiExclamationCircle className="h-5 w-5 text-red-600 shrink-0" />
                    <div>{flash.error}</div>
                </div>
                <button
                    type="button"
                    onClick={() => setVisible(false)}
                    className="text-red-600 hover:bg-red-100 p-1 rounded transition"
                >
                    <HiXMark className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return null;
}
