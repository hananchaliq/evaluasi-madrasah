import { Link } from "@inertiajs/react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";

export default function Pagination({ links }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav
            className="flex flex-wrap items-center justify-between gap-3"
            aria-label="Paginasi"
        >
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {links[0].label.includes("Previous") ||
                links[links.length - 1].label.includes("Next")
                    ? "Navigasi halaman"
                    : "Halaman"}
            </p>

            <div className="flex flex-wrap items-center gap-1">
                {links.map((link, index) => {
                    if (link.label.includes("Previous")) {
                        return (
                            <PaginationLink
                                key={index}
                                link={link}
                                label="Sebelumnya"
                                icon={HiOutlineChevronLeft}
                            />
                        );
                    }

                    if (link.label.includes("Next")) {
                        return (
                            <PaginationLink
                                key={index}
                                link={link}
                                label="Berikutnya"
                                icon={HiOutlineChevronRight}
                                iconPosition="right"
                            />
                        );
                    }

                    return (
                        <Link
                            key={index}
                            href={link.url || "#"}
                            preserveState
                            preserveScroll
                            className={`motion-press inline-flex min-w-9 items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                link.active
                                    ? "bg-green-700 text-white dark:bg-green-600"
                                    : link.url
                                      ? "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:bg-zinc-800"
                                      : "cursor-not-allowed border border-zinc-100 bg-zinc-50 text-zinc-400 dark:border-zinc-800/60 dark:bg-zinc-900 dark:text-zinc-600"
                            }`}
                        >
                            {link.label}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}

function PaginationLink({ link, label, icon: Icon, iconPosition = "left" }) {
    const baseClasses =
        "motion-press inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold";

    if (!link.url) {
        return (
            <span
                className={`${baseClasses} cursor-not-allowed border-zinc-100 bg-zinc-50 text-zinc-400 dark:border-zinc-800/60 dark:bg-zinc-900 dark:text-zinc-600`}
            >
                {iconPosition === "left" && <Icon className="h-4 w-4" />}
                {label}
                {iconPosition === "right" && <Icon className="h-4 w-4" />}
            </span>
        );
    }

    return (
        <Link
            href={link.url}
            preserveState
            preserveScroll
            className={`${baseClasses} border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:bg-zinc-800`}
        >
            {iconPosition === "left" && <Icon className="h-4 w-4" />}
            {label}
            {iconPosition === "right" && <Icon className="h-4 w-4" />}
        </Link>
    );
}
