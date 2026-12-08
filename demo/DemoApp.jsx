import AdminDashboard from "@/Pages/Admin/Dashboard";
import AdminMonitoring from "@/Pages/Admin/EvaluationMonitoring/Index";
import LoginPage from "@/Pages/Auth/Login";
import ProfileEdit from "@/Pages/Profile/Edit";
import StudentDashboard from "@/Pages/Student/Dashboard";
import StudentEvaluationForm from "@/Pages/Student/EvaluationForm";
import TeacherDashboard from "@/Pages/Teacher/Dashboard";
import TeacherEvaluationResults from "@/Pages/Teacher/EvaluationResults/Index";
import WelcomePage from "@/Pages/Welcome";
import { useCallback, useMemo, useState } from "react";
import {
    HiOutlineInformationCircle,
    HiOutlineKey,
    HiOutlineXMark,
} from "react-icons/hi2";
import DemoReadOnlyModule from "./DemoReadOnlyModule";
import { DemoRuntimeProvider, useDemoRuntime } from "./inertiaShim";
import {
    DEMO_ACCOUNTS,
    DEMO_ADMIN_DASHBOARD,
    DEMO_READONLY_MODULES,
    DEMO_STUDENT_PROFILE,
    DEMO_STUDENT_QUESTIONS,
    DEMO_TEACHER_DASHBOARD,
    DEMO_TEACHER_RESULTS,
    INITIAL_DEMO_STUDENT_TEACHERS,
    getDemoMonitoringProps,
} from "./mockData";

function DemoFloatingChrome() {
    const {
        pathname,
        user,
        previewToast,
        dismissToast,
        loginWithCredentials,
        navigate,
    } = useDemoRuntime();
    const [dockOpen, setDockOpen] = useState(false);

    return (
        <>
            {/* Interactive Toast for Blocked Mutations in Visual Preview */}
            {previewToast && (
                <div className="motion-enter fixed bottom-5 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
                    <div className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#111113] px-4 py-3 text-xs text-white shadow-2xl dark:border-zinc-300 dark:bg-zinc-50 dark:text-zinc-950">
                        <HiOutlineInformationCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-green-400 dark:text-green-700" />
                        <p className="flex-1 leading-relaxed font-medium">
                            {previewToast.message}
                        </p>
                        <button
                            type="button"
                            onClick={dismissToast}
                            className="rounded p-0.5 opacity-70 hover:opacity-100"
                            aria-label="Tutup pesan"
                        >
                            <HiOutlineXMark className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Quick Login Helper Dock on /login OR Subtle Switch-Role Pill when logged in */}
            {pathname === "/login" ? (
                <div className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-xl backdrop-blur dark:border-zinc-800 dark:bg-[#121215]/95">
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 dark:text-white">
                            <HiOutlineKey className="h-4 w-4 text-green-700 dark:text-green-500" />
                            Akun Pratinjau Cepat (1-Klik)
                        </span>
                        <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10.5px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                            sandi: password123
                        </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                        Klik peran di bawah untuk langsung mencoba tampilan
                        portal, atau ketik email secara manual di formulir.
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                        {DEMO_ACCOUNTS.map((acc) => (
                            <button
                                key={acc.role}
                                type="button"
                                onClick={() =>
                                    loginWithCredentials({
                                        email: acc.email,
                                        password: acc.password,
                                        role: acc.role,
                                    })
                                }
                                className="motion-press cursor-pointer rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-2 text-center text-[11.5px] font-bold text-zinc-900 hover:border-green-700 hover:bg-green-700 hover:text-white dark:border-zinc-700 dark:bg-[#1A1A1F] dark:text-zinc-100 dark:hover:border-green-600 dark:hover:bg-green-600"
                            >
                                {acc.role === "admin"
                                    ? "Admin"
                                    : acc.role === "teacher"
                                      ? "Guru"
                                      : "Siswa"}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                user && (
                    <div
                        className={`fixed right-4 z-40 ${
                            pathname.startsWith("/student/evaluations/")
                                ? "bottom-24"
                                : "bottom-4"
                        }`}
                    >
                        {dockOpen && (
                            <div className="motion-enter mb-2 w-64 rounded-xl border border-zinc-200 bg-white p-3.5 shadow-2xl dark:border-zinc-800 dark:bg-[#121215]">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="font-display text-xs font-bold text-zinc-950 dark:text-white">
                                        Ganti Peran Pratinjau
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setDockOpen(false)}
                                        className="rounded p-0.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                                    >
                                        <HiOutlineXMark className="h-4 w-4" />
                                    </button>
                                </div>
                                <div className="space-y-1.5">
                                    {DEMO_ACCOUNTS.map((acc) => {
                                        const active = user.role === acc.role;
                                        return (
                                            <button
                                                key={acc.role}
                                                type="button"
                                                onClick={() => {
                                                    setDockOpen(false);
                                                    loginWithCredentials({
                                                        email: acc.email,
                                                        password: acc.password,
                                                        role: acc.role,
                                                    });
                                                }}
                                                className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                                                    active
                                                        ? "border-green-700 bg-green-700 text-white dark:border-green-600 dark:bg-green-600"
                                                        : "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                                }`}
                                            >
                                                <span>{acc.badge}</span>
                                                <span className="text-[10.5px] opacity-80">
                                                    {active ? "Aktif" : "Masuk →"}
                                                </span>
                                            </button>
                                        );
                                    })}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDockOpen(false);
                                            navigate("/");
                                        }}
                                        className="mt-1 w-full cursor-pointer rounded-lg border border-zinc-200 px-3 py-1.5 text-center text-[11.5px] font-semibold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                    >
                                        Lihat Halaman Awal
                                    </button>
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => setDockOpen((prev) => !prev)}
                            className="motion-press inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-800 bg-[#111113] px-3.5 py-2 text-xs font-semibold text-white shadow-lg hover:bg-zinc-900 dark:border-zinc-300 dark:bg-zinc-50 dark:text-zinc-950"
                        >
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            <span>Pratinjau · Ganti Peran</span>
                        </button>
                    </div>
                )
            )}
        </>
    );
}

function DemoPageRouter({ studentTeachers }) {
    const { pathname, search, user, navigate } = useDemoRuntime();
    const searchParams = useMemo(() => new URLSearchParams(search), [search]);
    const cleanPath = (pathname || "/").replace(/\/+$/, "") || "/";

    // Public Welcome
    if (cleanPath === "/") {
        return (
            <WelcomePage
                auth={{ user }}
                canLogin={true}
                canRegister={false}
            />
        );
    }

    // Login Page
    if (cleanPath === "/login") {
        return (
            <LoginPage
                status="Mode Pratinjau Visual — gunakan salah satu akun demo default (password: password123)."
                canResetPassword={false}
            />
        );
    }

    // Require login for portal paths
    if (!user) {
        return (
            <LoginPage
                status="Silakan masuk menggunakan salah satu akun demo default terlebih dahulu."
                canResetPassword={false}
            />
        );
    }

    // Profile Page
    if (cleanPath === "/profile") {
        return <ProfileEdit mustVerifyEmail={false} status={null} />;
    }

    // Student Portal
    if (cleanPath === "/student/dashboard") {
        const completed = studentTeachers.filter(
            (t) => t.status === "submitted",
        ).length;
        return (
            <StudentDashboard
                student={DEMO_STUDENT_PROFILE}
                activePeriod={{
                    id: 1,
                    nama: "Evaluasi Tengah Semester Ganjil 2026/2027",
                    is_anonymous: true,
                    is_locked: false,
                }}
                teachers={studentTeachers}
                stats={{
                    total_teachers: studentTeachers.length,
                    completed,
                }}
            />
        );
    }

    if (cleanPath.startsWith("/student/evaluations/")) {
        const teacherId = Number(cleanPath.split("/").pop()) || 1;
        const item =
            studentTeachers.find((t) => t.teacher.id === teacherId) ||
            studentTeachers[0];
        return (
            <StudentEvaluationForm
                key={`student-eval-${item.teacher.id}-${item.status}`}
                teacher={item.teacher}
                subjects={item.subjects}
                activePeriod={{
                    id: 1,
                    nama: "Evaluasi Tengah Semester Ganjil 2026/2027",
                    is_anonymous: true,
                    is_locked: false,
                }}
                evaluation={{
                    id: item.teacher.id,
                    status: item.status === "submitted" ? "submitted" : "draft",
                }}
                questions={DEMO_STUDENT_QUESTIONS}
                answers={item.answers || {}}
                isReadOnly={item.status === "submitted"}
            />
        );
    }

    // Teacher Portal
    if (cleanPath === "/teacher/dashboard") {
        return <TeacherDashboard {...DEMO_TEACHER_DASHBOARD} />;
    }

    if (cleanPath === "/teacher/evaluation-results") {
        return <TeacherEvaluationResults {...DEMO_TEACHER_RESULTS} />;
    }

    // Admin Portal
    if (cleanPath === "/admin/dashboard") {
        return <AdminDashboard {...DEMO_ADMIN_DASHBOARD} />;
    }

    if (cleanPath === "/admin/evaluation-monitoring") {
        return <AdminMonitoring {...getDemoMonitoringProps(searchParams)} />;
    }

    if (cleanPath.startsWith("/admin/evaluation-monitoring/")) {
        return (
            <DemoReadOnlyModule
                moduleConfig={{
                    title: "Detail Evaluasi Guru",
                    subtitle:
                        "Pratinjau rincian sebaran jawaban skala 1–5 per indikator",
                    columns: ["No", "Pertanyaan Kuesioner", "Skor Rerata", "Predikat"],
                    rows: DEMO_TEACHER_RESULTS.stats.questions.map((q, i) => [
                        `0${i + 1}`,
                        q.pertanyaan,
                        `${q.avg_score.toFixed(2).replace(".", ",")} / 5,00`,
                        "Sangat Baik",
                    ]),
                }}
            />
        );
    }

    // All other Admin sidebar menus -> Clean Read-Only Visual Preview Table
    if (DEMO_READONLY_MODULES[cleanPath]) {
        return (
            <DemoReadOnlyModule moduleConfig={DEMO_READONLY_MODULES[cleanPath]} />
        );
    }

    // Fallback to active user's dashboard
    if (user.dashboardPath && user.dashboardPath !== cleanPath) {
        setTimeout(() => navigate(user.dashboardPath, { replace: true }), 0);
    }
    return <WelcomePage auth={{ user }} canLogin={true} canRegister={false} />;
}

export default function DemoApp() {
    const [studentTeachers, setStudentTeachers] = useState(
        INITIAL_DEMO_STUDENT_TEACHERS,
    );

    const handleStudentEvalUpdate = useCallback(
        (teacherId, answersList, isFinalSubmit) => {
            const mapped = {};
            answersList.forEach((a) => {
                if (a.score !== null && a.score !== undefined && a.score !== "") {
                    mapped[a.question_id] = Number(a.score);
                }
            });

            setStudentTeachers((prev) =>
                prev.map((item) =>
                    item.teacher.id === teacherId
                        ? {
                              ...item,
                              answers: mapped,
                              status: isFinalSubmit ? "submitted" : "draft",
                          }
                        : item,
                ),
            );
        },
        [],
    );

    return (
        <DemoRuntimeProvider onStudentEvalUpdate={handleStudentEvalUpdate}>
            <DemoPageRouter studentTeachers={studentTeachers} />
            <DemoFloatingChrome />
        </DemoRuntimeProvider>
    );
}
