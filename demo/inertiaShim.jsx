/**
 * Drop-in client-side replacement for `@inertiajs/react` used EXCLUSIVELY
 * when building the static Vercel Visual Preview (`vite.demo.config.js`).
 * Real Laravel builds use the official `@inertiajs/react` untouched.
 */
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEMO_ACCOUNTS, DEMO_NOTIFICATIONS } from "./mockData";
import { installRouteShim } from "./routeShim";

const STORAGE_KEY = "makn-demo-user";

const DemoContext = createContext(null);

let globalNavigate = () => {};
let globalNotify = () => {};
let globalLogin = () => ({ ok: false });
let globalLogout = () => {};
let globalSaveStudentEval = () => {};

function readStoredUser() {
    try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function DemoRuntimeProvider({ children, onStudentEvalUpdate }) {
    const [locationState, setLocationState] = useState(() => ({
        pathname: window.location.pathname || "/",
        search: window.location.search || "",
    }));
    const [user, setUser] = useState(() => readStoredUser());
    const [flash, setFlash] = useState({ success: null, error: null });
    const [previewToast, setPreviewToast] = useState(null);

    // Keep global Ziggy route() shim synchronized with current SPA pathname
    installRouteShim(() => locationState.pathname);

    const showPreviewToast = useCallback((message, tone = "info") => {
        setPreviewToast({ id: Date.now(), message, tone });
    }, []);

    useEffect(() => {
        if (!previewToast) return undefined;
        const timer = setTimeout(() => setPreviewToast(null), 4200);
        return () => clearTimeout(timer);
    }, [previewToast]);

    const navigate = useCallback(
        (targetUrl, options = {}) => {
            if (!targetUrl || targetUrl === "#") {
                showPreviewToast(
                    "Mode Pratinjau Visual: Tautan ini tersedia penuh pada instalasi lokal/server GitHub.",
                );
                return;
            }

            // Resolve absolute or relative URL
            const parsed = new URL(targetUrl, window.location.origin);
            let nextPath = parsed.pathname;
            const nextSearch = parsed.search;

            if (nextPath === "/dashboard") {
                const active = readStoredUser();
                nextPath = active ? active.dashboardPath : "/login";
            }

            if (options.replace) {
                window.history.replaceState({}, "", `${nextPath}${nextSearch}`);
            } else {
                window.history.pushState({}, "", `${nextPath}${nextSearch}`);
            }

            setLocationState({ pathname: nextPath, search: nextSearch });
            if (!options.preserveScroll) {
                window.scrollTo({ top: 0, behavior: "instant" });
            }
        },
        [showPreviewToast],
    );

    const loginWithCredentials = useCallback(
        ({ email, password, role }) => {
            const normalizedEmail = String(email || "").trim().toLowerCase();
            const match = DEMO_ACCOUNTS.find(
                (acc) => acc.email.toLowerCase() === normalizedEmail,
            );

            if (!match || String(password || "") !== match.password) {
                return {
                    ok: false,
                    errors: {
                        email: "Email atau kata sandi tidak cocok. Gunakan salah satu akun demo (password: password123).",
                    },
                };
            }

            if (role && match.role !== role) {
                return {
                    ok: false,
                    errors: {
                        email: `Akun ${match.email} terdaftar pada peran "${match.badge}". Pilih tab peran yang sesuai lalu coba lagi.`,
                    },
                };
            }

            const safeUser = {
                id: match.id,
                name: match.name,
                email: match.email,
                role: match.role,
                dashboardPath: match.dashboardPath,
            };

            try {
                window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
            } catch {}
            setUser(safeUser);
            setFlash({
                success: `Selamat datang, ${safeUser.name} (Mode Pratinjau Visual).`,
                error: null,
            });
            navigate(safeUser.dashboardPath);
            return { ok: true };
        },
        [navigate],
    );

    const logoutDemo = useCallback(() => {
        try {
            window.sessionStorage.removeItem(STORAGE_KEY);
        } catch {}
        setUser(null);
        setFlash({ success: null, error: null });
        navigate("/");
    }, [navigate]);

    useEffect(() => {
        globalNavigate = navigate;
        globalNotify = showPreviewToast;
        globalLogin = loginWithCredentials;
        globalLogout = logoutDemo;
        globalSaveStudentEval = onStudentEvalUpdate || (() => {});
    }, [
        navigate,
        showPreviewToast,
        loginWithCredentials,
        logoutDemo,
        onStudentEvalUpdate,
    ]);

    useEffect(() => {
        const onPopState = () => {
            setLocationState({
                pathname: window.location.pathname || "/",
                search: window.location.search || "",
            });
        };
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, []);

    return (
        <DemoContext.Provider
            value={{
                pathname: locationState.pathname,
                search: locationState.search,
                user,
                flash,
                setFlash,
                previewToast,
                dismissToast: () => setPreviewToast(null),
                navigate,
                showPreviewToast,
                loginWithCredentials,
                logoutDemo,
            }}
        >
            {children}
        </DemoContext.Provider>
    );
}

export function useDemoRuntime() {
    return useContext(DemoContext);
}

export function Head({ title }) {
    useEffect(() => {
        if (title) {
            document.title = `${title} — MAKN Ende (Pratinjau)`;
        }
    }, [title]);
    return null;
}

export function usePage() {
    const ctx = useContext(DemoContext);
    return {
        url: `${ctx.pathname}${ctx.search}`,
        component: "Demo",
        props: {
            auth: { user: ctx.user },
            flash: ctx.flash,
            notificationSummary: ctx.user?.role === "admin" ? DEMO_NOTIFICATIONS : null,
            errors: {},
        },
    };
}

export function Link({
    href = "#",
    method = "get",
    as = "a",
    data,
    children,
    onClick,
    className = "",
    ...rest
}) {
    const handleClick = (e) => {
        if (onClick) onClick(e);
        if (e.defaultPrevented) return;
        e.preventDefault();

        const normalizedMethod = String(method || "get").toLowerCase();
        if (href === "/logout" || (normalizedMethod === "post" && href.includes("logout"))) {
            globalLogout();
            return;
        }

        if (normalizedMethod !== "get") {
            globalNotify(
                "Mode Pratinjau Visual: Aksi simpan/ubah/hapus data dinonaktifkan di demo online. Gunakan versi instalasi GitHub untuk operasional penuh.",
            );
            return;
        }

        let finalUrl = href;
        if (data && typeof data === "object") {
            const parsed = new URL(href, window.location.origin);
            Object.entries(data).forEach(([k, v]) => {
                if (v !== undefined && v !== null && v !== "") {
                    parsed.searchParams.set(k, String(v));
                }
            });
            finalUrl = `${parsed.pathname}${parsed.search}`;
        }

        globalNavigate(finalUrl);
    };

    if (as === "button") {
        return (
            <button
                type="button"
                onClick={handleClick}
                className={className}
                {...rest}
            >
                {children}
            </button>
        );
    }

    return (
        <a href={href} onClick={handleClick} className={className} {...rest}>
            {children}
        </a>
    );
}

export const router = {
    get(url, data = {}, options = {}) {
        const parsed = new URL(url, window.location.origin);
        if (data && typeof data === "object") {
            Object.entries(data).forEach(([k, v]) => {
                if (v !== undefined && v !== null && v !== "") {
                    parsed.searchParams.set(k, String(v));
                }
            });
        }
        globalNavigate(`${parsed.pathname}${parsed.search}`, options);
    },
    post(url) {
        if (String(url).includes("logout")) {
            globalLogout();
            return;
        }
        globalNotify(
            "Mode Pratinjau Visual: Fitur input/simpan data dinonaktifkan pada demo online.",
        );
    },
    put() {
        globalNotify(
            "Mode Pratinjau Visual: Fitur ubah data dinonaktifkan pada demo online.",
        );
    },
    patch() {
        globalNotify(
            "Mode Pratinjau Visual: Perubahan status data dinonaktifkan pada demo online.",
        );
    },
    delete() {
        globalNotify(
            "Mode Pratinjau Visual: Hapus data dinonaktifkan pada demo online.",
        );
    },
    visit(url, options = {}) {
        globalNavigate(url, options);
    },
};

export function useForm(initialValues = {}) {
    const [data, setDataState] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const [recentlySuccessful, setRecentlySuccessful] = useState(false);
    const [transformFn, setTransformFn] = useState(() => (payload) => payload);

    const setData = useCallback((keyOrUpdater, value) => {
        if (typeof keyOrUpdater === "function") {
            setDataState(keyOrUpdater);
        } else if (typeof keyOrUpdater === "object" && keyOrUpdater !== null) {
            setDataState(keyOrUpdater);
        } else {
            setDataState((prev) => ({ ...prev, [keyOrUpdater]: value }));
        }
    }, []);

    const reset = useCallback(
        (...fields) => {
            if (fields.length === 0) {
                setDataState(initialValues);
                return;
            }
            setDataState((prev) => {
                const next = { ...prev };
                fields.forEach((f) => {
                    next[f] = initialValues[f] ?? "";
                });
                return next;
            });
        },
        [initialValues],
    );

    const clearErrors = useCallback(() => setErrors({}), []);

    const transform = useCallback((fn) => {
        setTransformFn(() => fn);
    }, []);

    const handleSubmit = useCallback(
        (method, url, options = {}) => {
            setProcessing(true);
            setErrors({});
            const payload = transformFn(data);

            setTimeout(() => {
                setProcessing(false);

                // 1. REAL WORKING LOGIN IN VISUAL PREVIEW
                if (url === "/login" && method === "post") {
                    const result = globalLogin(payload);
                    if (!result.ok) {
                        setErrors(result.errors || {});
                        options.onError?.(result.errors || {});
                    } else {
                        options.onSuccess?.();
                    }
                    options.onFinish?.();
                    return;
                }

                // 2. INTERACTIVE STUDENT EVALUATION DEMO (in-memory only, zero DB write)
                if (String(url).startsWith("/student/evaluations/")) {
                    const teacherId = Number(String(url).split("/").pop()) || 1;
                    const answersList = payload.answers || [];
                    const isFinalSubmit = Boolean(payload.submit);
                    const allAnswered =
                        answersList.length > 0 &&
                        answersList.every(
                            (a) => a.score !== null && a.score !== undefined && a.score !== "",
                        );

                    if (isFinalSubmit && !allAnswered) {
                        const err = {
                            answers:
                                "Mohon jawab seluruh pertanyaan terlebih dahulu sebelum mengirim simulasi final.",
                        };
                        setErrors(err);
                        options.onError?.(err);
                        options.onFinish?.();
                        return;
                    }

                    globalSaveStudentEval(teacherId, answersList, isFinalSubmit);
                    setRecentlySuccessful(true);
                    options.onSuccess?.();
                    options.onFinish?.();
                    return;
                }

                // 3. ALL OTHER INPUT / MUTATION FORMS -> POLITE PREVIEW NOTICE
                globalNotify(
                    "Mode Pratinjau Visual: Simpan/ubah data dinonaktifkan di demo online. Instal kode dari GitHub untuk database MySQL penuh.",
                );
                options.onFinish?.();
            }, 180);
        },
        [data, transformFn],
    );

    return {
        data,
        setData,
        errors,
        processing,
        recentlySuccessful,
        reset,
        clearErrors,
        transform,
        post: (url, options) => handleSubmit("post", url, options),
        put: (url, options) => handleSubmit("put", url, options),
        patch: (url, options) => handleSubmit("patch", url, options),
        delete: (url, options) => handleSubmit("delete", url, options),
    };
}
