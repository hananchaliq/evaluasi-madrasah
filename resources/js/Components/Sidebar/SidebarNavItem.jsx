import { Link } from "@inertiajs/react";

export default function SidebarNavItem({ item, isActive, onNavigate }) {
    const Icon = item.icon;
    const baseClasses =
        "motion-nav group relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium";

    const activeClasses =
        "bg-[#1A1A1E] font-semibold text-white before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-r before:bg-green-500";
    const inactiveClasses =
        "text-zinc-400 hover:bg-white/5 hover:text-white";
    const disabledClasses =
        "cursor-not-allowed text-zinc-600 hover:bg-transparent hover:text-zinc-600";

    const className = `${baseClasses} ${
        item.route === null
            ? disabledClasses
            : isActive
              ? activeClasses
              : inactiveClasses
    }`;

    const content = (
        <>
            <Icon
                className={`h-[18px] w-[18px] shrink-0 ${
                    item.route === null
                        ? "text-zinc-600"
                        : isActive
                          ? "text-green-500"
                          : "text-zinc-400 group-hover:text-zinc-200"
                }`}
                aria-hidden="true"
            />
            <span className="truncate">{item.label}</span>
            {item.route === null && (
                <span className="ms-auto rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400">
                    Segera
                </span>
            )}
        </>
    );

    if (item.route === null) {
        return (
            <span className={className} title="Modul akan segera tersedia">
                {content}
            </span>
        );
    }

    return (
        <Link
            href={route(item.route)}
            className={className}
            onClick={onNavigate}
        >
            {content}
        </Link>
    );
}
