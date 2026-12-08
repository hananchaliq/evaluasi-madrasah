import ApplicationLogo from "@/Components/ApplicationLogo";
import LembagaLogo from "@/Components/LembagaLogo";
import {
    adminNavigation,
    studentNavigation,
    teacherNavigation,
} from "@/config/navigation";
import { Link, usePage } from "@inertiajs/react";
import { HiOutlineXMark } from "react-icons/hi2";
import SidebarNavGroup from "./SidebarNavGroup";

export default function Sidebar({ isOpen, onClose }) {
    const { auth } = usePage().props;
    const userRole = auth.user.role;

    const navigation =
        userRole === "admin"
            ? adminNavigation
            : userRole === "teacher"
              ? teacherNavigation
              : studentNavigation;

    const roleSubtitle =
        userRole === "admin"
            ? "Panel Admin"
            : userRole === "teacher"
              ? "Portal Guru"
              : "Portal Siswa";

    const sidebarContent = (
        <div className="flex h-full flex-col bg-[#111113] text-zinc-100 dark:bg-[#0E0E10]">
            {/* Brand Header */}
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-zinc-800 px-5">
                <Link
                    href={route("dashboard")}
                    className="flex items-center gap-2.5"
                    onClick={onClose}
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
                    onClick={onClose}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden"
                    aria-label="Tutup menu navigasi"
                >
                    <HiOutlineXMark className="h-5 w-5" />
                </button>
            </div>

            {/* Navigation */}
            <nav
                className="sidebar-scroll flex-1 space-y-5 overflow-y-auto px-3.5 py-5"
                aria-label="Navigasi utama"
            >
                {navigation.map((group) => (
                    <SidebarNavGroup
                        key={group.key}
                        group={group}
                        onNavigate={onClose}
                    />
                ))}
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
        <>
            <div
                className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${
                    isOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
                onClick={onClose}
                aria-hidden="true"
            />

            <aside
                className={`fixed inset-y-0 inset-s-0 z-50 w-[264px] transform border-r border-zinc-800 bg-[#111113] transition-transform duration-200 ease-out dark:bg-[#0E0E10] lg:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-label="Sidebar"
            >
                {sidebarContent}
            </aside>
        </>
    );
}
