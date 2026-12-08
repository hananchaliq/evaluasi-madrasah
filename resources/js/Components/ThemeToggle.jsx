import { useTheme } from "@/hooks/useTheme";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

export default function ThemeToggle({ className = "" }) {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
            title={isDark ? "Mode Terang" : "Mode Gelap"}
            className={`motion-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white ${className}`}
        >
            <span className="theme-icon-spin inline-flex">
                {isDark ? (
                    <HiOutlineSun className="h-[18px] w-[18px]" />
                ) : (
                    <HiOutlineMoon className="h-[18px] w-[18px]" />
                )}
            </span>
        </button>
    );
}
