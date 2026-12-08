/**
 * Lightweight Ziggy route() shim for the static Vercel Visual Preview SPA.
 * Matches all named Laravel routes used across layouts, sidebars, guides, and pages.
 */

export const ROUTE_MAP = {
    home: "/",
    login: "/login",
    logout: "/logout",
    dashboard: "/dashboard",
    "password.request": "/forgot-password",
    "profile.edit": "/profile",
    "profile.update": "/profile",
    "profile.destroy": "/profile",
    "password.update": "/password",
    "verification.send": "/email/verification-notification",

    // Student
    "student.dashboard": "/student/dashboard",
    "student.evaluations.create": (param) => {
        const id = typeof param === "object" && param !== null ? param.id ?? param.teacher ?? 1 : param ?? 1;
        return `/student/evaluations/${id}`;
    },
    "student.evaluations.store": (param) => {
        const id = typeof param === "object" && param !== null ? param.id ?? param.teacher ?? 1 : param ?? 1;
        return `/student/evaluations/${id}`;
    },
    "student.evaluations.update": (param) => {
        const id = typeof param === "object" && param !== null ? param.id ?? param.evaluation ?? 1 : param ?? 1;
        return `/student/evaluations/${id}`;
    },

    // Teacher
    "teacher.dashboard": "/teacher/dashboard",
    "teacher.evaluation-results.index": "/teacher/evaluation-results",

    // Admin
    "admin.dashboard": "/admin/dashboard",
    "admin.evaluation-monitoring.index": "/admin/evaluation-monitoring",
    "admin.evaluation-monitoring.show": (param) => {
        const id = typeof param === "object" && param !== null ? param.id ?? 1 : param ?? 1;
        return `/admin/evaluation-monitoring/${id}`;
    },
    "admin.teaching-assignments.index": "/admin/teaching-assignments",
    "admin.questions.index": "/admin/questions",
    "admin.evaluation-periods.index": "/admin/evaluation-periods",
    "admin.academic-years.index": "/admin/academic-years",
    "admin.semesters.index": "/admin/semesters",
    "admin.tingkatans.index": "/admin/tingkatans",
    "admin.kelas.index": "/admin/kelas",
    "admin.subject-categories.index": "/admin/subject-categories",
    "admin.subjects.index": "/admin/subjects",
    "admin.teachers.index": "/admin/teachers",
    "admin.students.index": "/admin/students",
    "admin.analytics.index": "/admin/analytics",
    "admin.teacher-rankings.index": "/admin/teacher-rankings",
    "admin.reports.teacher": "/admin/reports/teacher",
    "admin.reports.class": "/admin/reports/class",
    "admin.exports.index": "/admin/exports",
    "admin.audit-logs.index": "/admin/audit-logs",
    "admin.notifications.index": "/admin/notifications",
    "admin.notifications.read": (id) => `/admin/notifications/${id ?? 1}/read`,
};

export function resolveRouteNameFromPath(pathname) {
    const clean = (pathname || "/").replace(/\/+$/, "") || "/";
    if (clean === "/") return "home";
    if (clean === "/login") return "login";
    if (clean === "/profile") return "profile.edit";
    if (clean === "/student/dashboard") return "student.dashboard";
    if (clean.startsWith("/student/evaluations/")) return "student.evaluations.create";
    if (clean === "/teacher/dashboard") return "teacher.dashboard";
    if (clean === "/teacher/evaluation-results") return "teacher.evaluation-results.index";
    if (clean === "/admin/dashboard") return "admin.dashboard";
    if (clean === "/admin/evaluation-monitoring") return "admin.evaluation-monitoring.index";
    if (clean.startsWith("/admin/evaluation-monitoring/")) return "admin.evaluation-monitoring.show";

    for (const [name, target] of Object.entries(ROUTE_MAP)) {
        if (typeof target === "string" && target === clean) {
            return name;
        }
    }

    return "home";
}

function matchPattern(routeName, pattern) {
    if (!pattern) return false;
    if (pattern === routeName) return true;
    if (pattern.endsWith(".*")) {
        const prefix = pattern.slice(0, -1);
        return routeName.startsWith(prefix);
    }
    return false;
}

export function installRouteShim(getCurrentPathname) {
    const routeFn = (name, params) => {
        if (!name) {
            const currentName = resolveRouteNameFromPath(getCurrentPathname());
            return {
                current: (pattern) => {
                    if (!pattern) return currentName;
                    return matchPattern(currentName, pattern);
                },
                has: (targetName) => Object.prototype.hasOwnProperty.call(ROUTE_MAP, targetName),
            };
        }

        const entry = ROUTE_MAP[name];
        if (!entry) {
            return "#";
        }

        if (typeof entry === "function") {
            return entry(params);
        }

        if (params && typeof params === "object" && !Array.isArray(params)) {
            const qs = new URLSearchParams();
            Object.entries(params).forEach(([k, v]) => {
                if (v !== undefined && v !== null && v !== "") {
                    qs.set(k, String(v));
                }
            });
            const query = qs.toString();
            return query ? `${entry}?${query}` : entry;
        }

        return entry;
    };

    window.route = routeFn;
    globalThis.route = routeFn;
    return routeFn;
}
