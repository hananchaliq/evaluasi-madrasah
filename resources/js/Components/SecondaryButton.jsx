export default function SecondaryButton({
    type = "button",
    className = "",
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            type={type}
            className={
                `motion-press inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-zinc-800 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-green-700/20 disabled:opacity-40 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800 ${
                    disabled ? "cursor-not-allowed opacity-40" : ""
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
