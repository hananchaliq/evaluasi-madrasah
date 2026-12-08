import Dropdown from "@/Components/Dropdown";
import FlashMessage from "@/Components/FlashMessage";
import {
    MenuGuideBanner,
    MenuGuideButton,
    MenuGuideDrawer,
    useMenuGuide,
} from "@/Components/Guide/MenuGuideWidget";
import NotificationBell from "@/Components/Notifications/NotificationBell";
import Sidebar from "@/Components/Sidebar/Sidebar";
import ThemeToggle from "@/Components/ThemeToggle";
import { usePage } from "@inertiajs/react";
import { useState } from "react";
import { HiOutlineBars3 } from "react-icons/hi2";

export default function AdminLayout({ title, subtitle, children }) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { activeGuide, roleGuides, drawerOpen, openDrawer, closeDrawer } =
        useMenuGuide(user.role);

    return (
        <div className="makn-admin-shell min-h-screen bg-[#F7F7F7] text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-zinc-50 print:bg-white print:text-black">
            <div className="print:hidden">
                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
            </div>

            <div className="flex min-h-screen flex-col lg:ps-[264px] print:ps-0">
                <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-4 backdrop-blur dark:border-zinc-800 dark:bg-[#121215]/95 sm:px-7 print:hidden">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 lg:hidden"
                            aria-label="Buka menu navigasi"
                        >
                            <HiOutlineBars3 className="h-5 w-5" />
                        </button>

                        <div className="min-w-0">
                            {title && (
                                <h1 className="font-display truncate text-base font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[18px]">
                                    {title}
                                </h1>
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
                        <NotificationBell />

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
                                <Dropdown.Link href={route("profile.edit")}>
                                    Profil & Kata Sandi
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                >
                                    Keluar
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-7 sm:py-7 print:max-w-none print:p-0">
                    <div className="print:hidden">
                        <FlashMessage />
                        <MenuGuideBanner
                            guide={activeGuide}
                            onOpenFull={openDrawer}
                            variant="v2"
                        />
                    </div>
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
