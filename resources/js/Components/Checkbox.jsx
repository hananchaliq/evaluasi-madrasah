export default function Checkbox({ className = "", ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                "rounded border-zinc-300 text-green-700 focus:ring-green-700/30 dark:border-zinc-700 dark:bg-[#1A1A1F] dark:text-green-600 dark:focus:ring-green-500/30 " +
                className
            }
        />
    );
}
