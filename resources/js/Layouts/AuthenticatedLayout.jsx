import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import FlashMessage from "@/Components/FlashMessage";
import {
    MenuGuideBanner,
    MenuGuideButton,
    MenuGuideDrawer,
    useMenuGuide,
} from "@/Components/Guide/MenuGuideWidget";
import LembagaLogo from "@/Components/LembagaLogo";
import ThemeToggle from "@/Components/ThemeToggle";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import {
    HiOutlineAcademicCap,
    HiOutlineBars3,
    HiOutlineBookOpen,
    HiOutlineCalendarDays,
    HiOutlineChartBar,
    HiOutlineClipboardDocumentCheck,
    HiOutlineDocumentText,
    HiOutlineHome,
    HiOutlineSquares2X2,
    HiOutlineUser,
    HiOutlineUserGroup,
    HiOutlineXMark,
} from "react-icons/hi2";

export default function AuthenticatedLayout({ header, subtitle, children }) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { activeGuide, roleGuides, drawerOpen, openDrawer, closeDrawer } =
        useMenuGuide(user.role);

    const roleSubtitle =
        user.role === "student"
            ? "Portal Siswa"
            : user.role === "teacher"
              ? "Portal Guru"
              : "Panel Admin";

    const getNavClass = (isActive) =>
        `motion-nav relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13.5px] font-medium ${
            isActive
                ? "bg-[#1A1A1E] font-semibold text-white before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-r before:bg-green-500"
                : "text-zinc-400 hover:bg-white/5 hover:text-white"
        }`;

    const sidebarInner = (
        <div className="flex h-full flex-col bg-[#111113] text-zinc-100 dark:bg-[#0E0E10]">
            {/* Brand Header */}
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-zinc-800 px-5">
                <Link
                    href={route("dashboard")}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-2.5"
                >
                    <div className="flex items-center gap-1.5">
                        <ApplicationLogo className="h-7 w-auto" />
                        <LembagaLogo className="h-7 w-auto" />
                    </div>
                    <div className="min-w-0">
                        <div className="font-display truncate text-[15px] font-bold leading-tight tracking-tight text-white">
                            MAKN Ende
                        </div>
                        <div className="truncate text-[11.5px] text-zinc-400">
                            {roleSubtitle}
                        </div>
                    </div>
                </Link>

                <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white md:hidden"
                    aria-label="Tutup navigasi"
                >
                    <HiOutlineXMark className="h-5 w-5" />
                </button>
            </div>

            {/* Navigation */}
            <nav
                className="sidebar-scroll flex-1 space-y-6 overflow-y-auto px-3.5 py-5"
                aria-label="Navigasi utama"
            >
                {user.role === "student" && (
                    <div className="space-y-1">
                        <div className="px-3 pb-1.5 text-[11px] font-semibold text-zinc-500">
                            Menu Siswa
                        </div>
                        <Link
                            href={route("student.dashboard")}
                            onClick={() => setSidebarOpen(false)}
                            className={getNavClass(
                                route().current("student.dashboard") ||
                                    route().current("student.evaluations.*"),
                            )}
                        >
                            <HiOutlineClipboardDocumentCheck
                                className={`h-[18px] w-[18px] shrink-0 ${
                                    route().current("student.dashboard") ||
                                    route().current("student.evaluations.*")
                                        ? "text-green-500"
                                        : ""
                                }`}
                            />
                            <span>Daftar Evaluasi Guru</span>
                        </Link>
                        <Link
                            href={route("profile.edit")}
                            onClick={() => setSidebarOpen(false)}
                            className={getNavClass(
                                route().current("profile.*"),
                            )}
                        >
                            <HiOutlineUser
                                className={`h-[18px] w-[18px] shrink-0 ${
                                    route().current("profile.*")
                                        ? "text-green-500"
                                        : ""
                                }`}
                            />
                            <span>Profil & Kata Sandi</span>
                        </Link>
                    </div>
                )}

                {user.role === "teacher" && (
                    <div className="space-y-1">
                        <div className="px-3 pb-1.5 text-[11px] font-semibold text-zinc-500">
                            Menu Guru
                        </div>
                        <Link
                            href={route("teacher.dashboard")}
                            onClick={() => setSidebarOpen(false)}
                            className={getNavClass(
                                route().current("teacher.dashboard"),
                            )}
                        >
                            <HiOutlineHome className="h-[18px] w-[18px] shrink-0" />
                            <span>Beranda</span>
                        </Link>
                        <Link
                            href={route("teacher.evaluation-results.index")}
                            onClick={() => setSidebarOpen(false)}
                            className={getNavClass(
                                route().current("teacher.evaluation-results.*"),
                            )}
                        >
                            <HiOutlineChartBar className="h-[18px] w-[18px] shrink-0" />
                            <span>Hasil Evaluasi Saya</span>
                        </Link>
                        <Link
                            href={route("profile.edit")}
                            onClick={() => setSidebarOpen(false)}
                            className={getNavClass(
                                route().current("profile.*"),
                            )}
                        >
                            <HiOutlineUser className="h-[18px] w-[18px] shrink-0" />
                            <span>Profil & Kata Sandi</span>
                        </Link>
                    </div>
                )}

                {user.role === "admin" && (
                    <>
                        <div className="space-y-1">
                            <div className="px-3 pb-1.5 text-[11px] font-semibold text-zinc-500">
                                Utama
                            </div>
                            <Link
                                href={route("admin.dashboard")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("admin.dashboard"),
                                )}
                            >
                                <HiOutlineHome className="h-[18px] w-[18px] shrink-0" />
                                <span>Beranda Admin</span>
                            </Link>
                            <Link
                                href={route("admin.evaluation-monitoring.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current(
                                        "admin.evaluation-monitoring.*",
                                    ),
                                )}
                            >
                                <HiOutlineSquares2X2 className="h-[18px] w-[18px] shrink-0" />
                                <span>Pemantauan Evaluasi</span>
                            </Link>
                            <Link
                                href={route("admin.teaching-assignments.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current(
                                        "admin.teaching-assignments.*",
                                    ),
                                )}
                            >
                                <HiOutlineClipboardDocumentCheck className="h-[18px] w-[18px] shrink-0" />
                                <span>Penugasan Mengajar</span>
                            </Link>
                            <Link
                                href={route("admin.questions.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("admin.questions.*"),
                                )}
                            >
                                <HiOutlineDocumentText className="h-[18px] w-[18px] shrink-0" />
                                <span>Pertanyaan Evaluasi</span>
                            </Link>
                            <Link
                                href={route("admin.evaluation-periods.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current(
                                        "admin.evaluation-periods.*",
                                    ),
                                )}
                            >
                                <HiOutlineCalendarDays className="h-[18px] w-[18px] shrink-0" />
                                <span>Periode Evaluasi</span>
                            </Link>
                        </div>

                        <div className="space-y-1">
                            <div className="px-3 pb-1.5 text-[11px] font-semibold text-zinc-500">
                                Data Master & Akun
                            </div>
                            <Link
                                href={route("admin.kelas.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("admin.kelas.*"),
                                )}
                            >
                                <HiOutlineAcademicCap className="h-[18px] w-[18px] shrink-0" />
                                <span>Kelas</span>
                            </Link>
                            <Link
                                href={route("admin.subjects.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("admin.subjects.*"),
                                )}
                            >
                                <HiOutlineBookOpen className="h-[18px] w-[18px] shrink-0" />
                                <span>Mata Pelajaran</span>
                            </Link>
                            <Link
                                href={route("admin.teachers.index")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("admin.teachers.*"),
                                )}
                            >
                                <HiOutlineUserGroup className="h-[18px] w-[18px] shrink-0" />
                                <span>Guru</span>
                            </Link>
                            <Link
                                href={route("profile.edit")}
                                onClick={() => setSidebarOpen(false)}
                                className={getNavClass(
                                    route().current("profile.*"),
                                )}
                            >
                                <HiOutlineUser className="h-[18px] w-[18px] shrink-0" />
                                <span>Profil & Kata Sandi</span>
                            </Link>
                        </div>
                    </>
                )}
            </nav>

            {/* Footer */}
            <div className="flex shrink-0 items-center justify-between border-t border-zinc-800 px-5 py-4 text-xs text-zinc-400">
                <span className="truncate">MAKN Ende</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    Aktif
                </span>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#F7F7F7] text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-zinc-50">
            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    className="motion-fade fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] md:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Drawer Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-[264px] transform border-r border-zinc-800 transition-transform duration-200 ease-out md:hidden ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-label="Navigasi mobile"
            >
                {sidebarInner}
            </aside>

            {/* Desktop Sidebar (30% Deep Black Anchor) */}
            <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-zinc-800 md:block">
                {sidebarInner}
            </aside>

            {/* Right Workspace (60% Pure White / Carbon Dark) */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-4 backdrop-blur dark:border-zinc-800 dark:bg-[#121215]/95 sm:px-7">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 md:hidden"
                            aria-label="Buka menu navigasi"
                        >
                            <HiOutlineBars3 className="h-5 w-5" />
                        </button>

                        <div className="min-w-0">
                            {header && (
                                <div className="font-display truncate text-base font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[18px]">
                                    {header}
                                </div>
                            )}
                            {subtitle && (
                                <p className="hidden truncate text-xs text-zinc-500 dark:text-zinc-400 sm:block">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <MenuGuideButton onClick={openDrawer} variant="v2" />
                        <ThemeToggle />

                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    className="motion-press inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 focus:outline-none dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100 dark:hover:bg-zinc-800"
                                >
                                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-950 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                    <span className="hidden max-w-36 truncate sm:inline">
                                        {user.name}
                                    </span>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content
                                align="right"
                                width="48"
                                contentClasses="py-1 bg-white dark:bg-[#121215] dark:border dark:border-zinc-800"
                            >
                                <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
                                    <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                        {user.email}
                                    </p>
                                </div>
                                <Dropdown.Link
                                    href={route("profile.edit")}
                                    className="dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus:bg-zinc-800"
                                >
                                    Profil & Kata Sandi
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    className="dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus:bg-zinc-800"
                                >
                                    Keluar
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1260px] flex-1 px-4 py-6 sm:px-7 sm:py-7">
                    <FlashMessage />
                    <MenuGuideBanner
                        guide={activeGuide}
                        onOpenFull={openDrawer}
                        variant="v2"
                    />
                    <div className="motion-enter">{children}</div>
                </main>
            </div>

            <MenuGuideDrawer
                isOpen={drawerOpen}
                onClose={closeDrawer}
                activeGuide={activeGuide}
                roleGuides={roleGuides}
                role={user.role}
                variant="v2"
            />
        </div>
    );
}
