import Dropdown from "@/Components/Dropdown";
import { Link, router, usePage } from "@inertiajs/react";
import { HiOutlineBell } from "react-icons/hi2";

const formatRelativeTime = (value) => {
    if (!value) {
        return "";
    }

    return new Date(value).toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export default function NotificationBell() {
    const notificationSummary = usePage().props.notificationSummary;

    if (!notificationSummary) {
        return null;
    }

    const { unread_count: unreadCount, recent } = notificationSummary;

    const markAsRead = (notificationId) => {
        router.patch(
            route("admin.notifications.read", notificationId),
            {},
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <Dropdown>
            <Dropdown.Trigger>
                <button
                    type="button"
                    className="motion-press relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                    aria-label="Notifikasi"
                >
                    <HiOutlineBell className="h-[18px] w-[18px]" />
                    {unreadCount > 0 && (
                        <span className="num-clean absolute -end-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#121215]">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </button>
            </Dropdown.Trigger>

            <Dropdown.Content
                align="right"
                width="80"
                contentClasses="py-1 bg-white dark:bg-[#121215] dark:border dark:border-zinc-800"
            >
                <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
                    <p className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                        Notifikasi
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {unreadCount > 0
                            ? `${unreadCount} belum dibaca`
                            : "Semua notifikasi sudah dibaca"}
                    </p>
                </div>

                {recent.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                        Tidak ada notifikasi baru.
                    </div>
                ) : (
                    <div className="max-h-80 overflow-y-auto">
                        {recent.map((notification) => (
                            <div
                                key={notification.id}
                                className="border-b border-zinc-100 px-4 py-3 last:border-b-0 dark:border-zinc-800"
                            >
                                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                                    {notification.title}
                                </p>
                                <p className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                                    {notification.message}
                                </p>
                                <div className="mt-2 flex items-center justify-between gap-2">
                                    <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                                        {formatRelativeTime(
                                            notification.created_at,
                                        )}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            markAsRead(notification.id)
                                        }
                                        className="text-xs font-semibold text-green-700 hover:text-green-800 dark:text-green-500 dark:hover:text-green-400"
                                    >
                                        Tandai dibaca
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="border-t border-zinc-100 px-4 py-2.5 dark:border-zinc-800">
                    <Link
                        href={route("admin.notifications.index")}
                        className="block text-center text-xs font-semibold text-green-700 hover:text-green-800 dark:text-green-500 dark:hover:text-green-400"
                    >
                        Lihat Semua Notifikasi
                    </Link>
                </div>
            </Dropdown.Content>
        </Dropdown>
    );
}
