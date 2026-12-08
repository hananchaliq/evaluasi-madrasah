import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { HiCheckCircle, HiExclamationCircle, HiXMark } from "react-icons/hi2";

export default function FlashMessage() {
    const { props } = usePage();
    const flash = props?.flash;

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setVisible(true);
        }
    }, [flash]);

    if (!visible) return null;

    if (flash?.success) {
        return (
            <div className="motion-enter mb-5 flex items-center justify-between gap-3 rounded-xl border border-green-600/30 bg-white px-4 py-3.5 text-sm text-green-800 dark:border-green-500/30 dark:bg-[#121215] dark:text-green-300">
                <div className="flex items-center gap-3">
                    <HiCheckCircle className="h-5 w-5 shrink-0 text-green-600 dark:text-green-500" />
                    <div className="font-medium">{flash.success}</div>
                </div>
                <button
                    type="button"
                    onClick={() => setVisible(false)}
                    className="rounded-md p-1 text-green-700 transition hover:bg-green-500/10 dark:text-green-400"
                    aria-label="Tutup pemberitahuan"
                >
                    <HiXMark className="h-4 w-4" />
                </button>
            </div>
        );
    }

    if (flash?.error) {
        return (
            <div className="motion-enter mb-5 flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-white px-4 py-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-[#121215] dark:text-red-300">
                <div className="flex items-center gap-3">
                    <HiExclamationCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                    <div className="font-medium">{flash.error}</div>
                </div>
                <button
                    type="button"
                    onClick={() => setVisible(false)}
                    className="rounded-md p-1 text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
                    aria-label="Tutup pemberitahuan"
                >
                    <HiXMark className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return null;
}
