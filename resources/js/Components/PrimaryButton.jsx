export default function PrimaryButton({
    className = "",
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `motion-press inline-flex items-center justify-center rounded-lg border border-transparent bg-green-700 px-4 py-2 text-xs font-semibold tracking-wide text-white hover:bg-green-800 focus:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700/30 active:bg-green-900 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-500/30 ${
                    disabled ? "cursor-not-allowed opacity-50" : ""
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
