export default function DangerButton({
    className = "",
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `motion-press inline-flex items-center justify-center rounded-lg border border-transparent bg-red-600 px-4 py-2 text-xs font-semibold tracking-wide text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500/30 active:bg-red-800 dark:bg-red-600 dark:hover:bg-red-700 ${
                    disabled ? "cursor-not-allowed opacity-50" : ""
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
