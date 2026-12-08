export default function StatCard({
    label,
    value,
    description,
    icon: Icon,
    accent = "neutral",
}) {
    const iconTones = {
        emerald: "text-green-700 dark:text-green-500",
        green: "text-green-700 dark:text-green-500",
        amber: "text-amber-700 dark:text-amber-400",
        rose: "text-red-700 dark:text-red-400",
        neutral: "text-zinc-500 dark:text-zinc-400",
    };

    return (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-5 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700">
            <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                    {label}
                </p>
                {Icon && (
                    <Icon
                        className={`h-[18px] w-[18px] shrink-0 ${iconTones[accent] ?? iconTones.neutral}`}
                        aria-hidden="true"
                    />
                )}
            </div>

            <div>
                <p className="num-clean text-[28px] font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
                    {value}
                </p>
                {description && (
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
