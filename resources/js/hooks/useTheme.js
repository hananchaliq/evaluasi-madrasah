import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "makn-theme";

function readInitialTheme() {
    if (typeof window === "undefined") {
        return "light";
    }
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "dark" || stored === "light") {
            return stored;
        }
    } catch {
        // Ignore storage errors in restricted environments
    }
    return document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
}

export function useTheme() {
    const [theme, setThemeState] = useState(readInitialTheme);

    const applyTheme = useCallback((nextTheme) => {
        const resolved = nextTheme === "dark" ? "dark" : "light";
        document.documentElement.classList.toggle("dark", resolved === "dark");
        try {
            window.localStorage.setItem(STORAGE_KEY, resolved);
        } catch {
            // Ignore storage errors
        }
        setThemeState(resolved);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    const toggleTheme = useCallback(() => {
        applyTheme(theme === "dark" ? "light" : "dark");
    }, [theme, applyTheme]);

    return {
        theme,
        isDark: theme === "dark",
        setTheme: applyTheme,
        toggleTheme,
    };
}
