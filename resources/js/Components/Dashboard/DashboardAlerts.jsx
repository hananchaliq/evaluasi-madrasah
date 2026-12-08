import { Link } from "@inertiajs/react";
import { useState } from "react";
import {
    HiOutlineCheckCircle,
    HiOutlineExclamationTriangle,
    HiOutlineInformationCircle,
} from "react-icons/hi2";

const alertStyles = {
    info: {
        icon: HiOutlineInformationCircle,
        iconColor: "text-zinc-500 dark:text-zinc-400",
    },
    warning: {
        icon: HiOutlineExclamationTriangle,
        iconColor: "text-amber-600 dark:text-amber-400",
    },
    success: {
        icon: HiOutlineCheckCircle,
        iconColor: "text-green-700 dark:text-green-500",
    },
};

export default function DashboardAlerts({ alerts }) {
    const [expanded, setExpanded] = useState(false);

    if (!alerts || alerts.length === 0) {
        return null;
    }

    const visibleAlerts = expanded ? alerts : alerts.slice(0, 3);
    const hasMore = alerts.length > 3;

    return (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#121215]">
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
                <div>
                    <h3 className="font-display text-[14px] font-bold tracking-tight text-zinc-950 dark:text-white">
                        Pemberitahuan &amp; Aktivitas Terbaru
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {alerts.length} catatan sistem dan periode evaluasi
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {hasMore && (
                        <button
                            type="button"
                            onClick={() => setExpanded((prev) => !prev)}
                            className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                        >
                            {expanded
                                ? "Ringkas"
                                : `Lihat semua (${alerts.length})`}
                        </button>
                    )}
                    <Link
                        href={route("admin.notifications.index")}
                        className="text-xs font-semibold text-green-700 hover:underline dark:text-green-500"
                    >
                        Semua Notifikasi →
                    </Link>
                </div>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {visibleAlerts.map((alert, index) => {
                    const style = alertStyles[alert.type] ?? alertStyles.info;
                    const Icon = style.icon;

                    return (
                        <div
                            key={`${alert.title}-${index}`}
                            className="flex items-start gap-3 px-5 py-3.5 transition-colors duration-100 hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                        >
                            <Icon
                                className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${style.iconColor}`}
                                aria-hidden="true"
                            />
                            <div className="min-w-0">
                                <p className="text-[13px] font-semibold text-zinc-950 dark:text-white">
                                    {alert.title}
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {alert.message}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
