import ApplicationLogo from "@/Components/ApplicationLogo";
import HeroAnimatedBackdrop from "@/Components/Landing/HeroAnimatedBackdrop";
import HeroProductShowcase from "@/Components/Landing/HeroProductShowcase";
import InteractiveFeatureShowcase from "@/Components/Landing/InteractiveFeatureShowcase";
import LembagaLogo from "@/Components/LembagaLogo";
import ThemeToggle from "@/Components/ThemeToggle";
import {
    Reveal,
    useElementParallax,
    useScrollMotion,
} from "@/hooks/useScrollMotion";
import { Head, Link } from "@inertiajs/react";
import { useRef, useState } from "react";
import {
    HiOutlineAcademicCap,
    HiOutlineArrowDown,
    HiOutlineArrowRight,
    HiOutlineBars3,
    HiOutlineBookOpen,
    HiOutlineChartBar,
    HiOutlineCheck,
    HiOutlineChevronDown,
    HiOutlineClipboardDocumentCheck,
    HiOutlineDocumentChartBar,
    HiOutlineLockClosed,
    HiOutlineShieldCheck,
    HiOutlineSun,
    HiOutlineTableCells,
    HiOutlineXMark,
} from "react-icons/hi2";

const NAV_LINKS = [
    { href: "#keunggulan", label: "Keunggulan" },
    { href: "#cara-kerja", label: "Alur Kerja" },
    { href: "#peran", label: "Peran Pengguna" },
    { href: "#fitur", label: "Fitur Lengkap" },
    { href: "#faq", label: "FAQ" },
];

const WORKFLOW_STEPS = [
    {
        step: "01",
        title: "Siapkan Data Master & Impor Excel",
        desc: "Admin mengatur tahun akademik, kelas, mapel, akun guru/siswa, dan penugasan mengajar secara manual atau impor massal memakai template Excel 2-sheet.",
    },
    {
        step: "02",
        title: "Buka Periode Evaluasi Anonim",
        desc: "Tentukan rentang tanggal pelaksanaan dan aktifkan mode anonim agar setiap siswa merasa aman memberikan penilaian objektif.",
    },
    {
        step: "03",
        title: "Siswa Mengisi & Admin Memantau",
        desc: "Siswa menilai setiap guru pengampu dengan skala 1–5 (mendukung simpan draft), sementara admin memantau progres per kelas secara langsung.",
    },
    {
        step: "04",
        title: "Analitik, Refleksi & Laporan Resmi",
        desc: "Guru meninjau skor per indikator di portalnya, dan pimpinan madrasah mengunduh laporan PDF berkop MAKN Ende serta Excel berformula.",
    },
];

const ROLES_DETAIL = [
    {
        role: "Portal Siswa",
        subtitle: "Responden Evaluasi",
        icon: HiOutlineAcademicCap,
        points: [
            "Daftar guru pengajar otomatis sesuai kelas masing-masing",
            "Skala Likert 1–5 dengan navigasi bersih dan ramah ponsel",
            "Simpan draft sementara sebelum mengirim penilaian final",
            "Identitas dirahasiakan penuh pada mode periode anonim",
        ],
    },
    {
        role: "Portal Guru",
        subtitle: "Asatidz & Pendidik",
        icon: HiOutlineClipboardDocumentCheck,
        points: [
            "Ringkasan rerata skor periode aktif dan predikat capaian",
            "Rincian skor rata-rata pada setiap butir pertanyaan kuesioner",
            "Filter riwayat evaluasi lintas tahun akademik dan semester",
            "Isolasi data ketat: setiap guru hanya melihat hasil miliknya",
        ],
    },
    {
        role: "Panel Administrator",
        subtitle: "Pimpinan & Operator Madrasah",
        icon: HiOutlineChartBar,
        points: [
            "Pengelolaan penuh Data Master, akun pengguna, dan kuesioner",
            "Pemantauan progres per rombel (mode Terkirim & Draft)",
            "Analitik 6 dimensi, 7 kategori peringkat, dan 5 laporan PDF",
            "Impor massal Excel 2-sheet, ekspor Excel/PDF, dan Log Audit",
        ],
    },
];

const CAPABILITIES = [
    {
        icon: HiOutlineShieldCheck,
        title: "Proteksi Anonimitas Berlapis",
        desc: "Saat periode anonim aktif, identitas siswa disembunyikan di halaman monitoring, portal guru, ekspor Excel, hingga laporan PDF.",
    },
    {
        icon: HiOutlineTableCells,
        title: "Impor Massal Excel 2-Sheet",
        desc: "11 template impor resmi dilengkapi tab Data Import (dropdown, format teks NIP/NIS) dan tab Panduan & Contoh siap tiru.",
    },
    {
        icon: HiOutlineDocumentChartBar,
        title: "Laporan PDF Berkop & Excel Berformula",
        desc: "7 template PDF berkop surat dual-logo MAKN Ende dan 6 ekspor Excel dengan ringkasan formula dinamis siap cetak.",
    },
    {
        icon: HiOutlineLockClosed,
        title: "Kontrol Akses & Log Audit",
        desc: "Pemisahan hak akses ketat antar Admin, Guru, dan Siswa serta pencatatan riwayat login dan perubahan data penting.",
    },
    {
        icon: HiOutlineBookOpen,
        title: "Panduan Fitur di Setiap Menu",
        desc: "Pengguna baru langsung terbantu oleh banner panduan cepat dan laci panduan lengkap yang bisa dicari di 25 menu.",
    },
    {
        icon: HiOutlineSun,
        title: "Mode Terang & Gelap Otomatis",
        desc: "Tampilan monokrom kontras tinggi yang nyaman dibaca siang maupun malam dengan transisi ringan di semua perangkat.",
    },
];

const FAQ_ITEMS = [
    {
        q: "Bagaimana cara siswa dan guru mendapatkan akun untuk masuk?",
        a: "Seluruh akun siswa dan guru dibuat dan dikelola langsung oleh Administrator MAKN Ende (baik secara satuan maupun melalui impor Excel massal) demi menjaga validitas responden. Pendaftaran mandiri sengaja dinonaktifkan.",
    },
    {
        q: "Apakah identitas siswa benar-benar dirahasiakan saat menilai guru?",
        a: "Ya. Selama mode Anonim aktif pada periode evaluasi, guru hanya melihat nilai rata-rata agregat per butir pertanyaan tanpa nama siswa, dan seluruh ekspor PDF maupun Excel otomatis menyamarkan nama responden menjadi 'Anonim'.",
    },
    {
        q: "Apakah siswa bisa menyimpan sebagian jawaban lalu melanjutkan nanti?",
        a: "Bisa. Formulir evaluasi siswa dilengkapi tombol Simpan Draft sehingga siswa dapat melanjutkan pengisian kapan saja sebelum menekan Kirim Final atau sebelum periode dikunci oleh Admin.",
    },
    {
        q: "Format laporan apa saja yang bisa diunduh oleh pimpinan madrasah?",
        a: "Admin dapat mengunduh 5 laporan eksekutif PDF berkop resmi (Guru, Kelas, Mapel, Kategori, Periode), 6 laporan ekspor PDF data master & evaluasi, serta 6 ekspor Excel berformula otomatis.",
    },
    {
        q: "Bagaimana jika operator baru belum terbiasa menggunakan sistem ini?",
        a: "Setiap halaman di portal Admin, Guru, maupun Siswa sudah dilengkapi tombol 'Panduan' di pojok kanan atas dan ringkasan panduan cepat di bagian atas menu dengan bahasa yang mudah dipahami.",
    },
];

export default function Welcome({ auth }) {
    const { scrollY, progress, reducedMotion } = useScrollMotion();
    const workflowRef = useRef(null);
    const workflowParallax = useElementParallax(workflowRef, 0.09, 36);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const [heroMouse, setHeroMouse] = useState({ x: 64, y: 36, active: false });

    const ctaHref = auth?.user ? route("dashboard") : route("login");
    const ctaLabel = auth?.user ? "Buka Dashboard" : "Masuk Sistem";

    const handleHeroPointerMove = (e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setHeroMouse({
            x: Number(x.toFixed(1)),
            y: Number(y.toFixed(1)),
            active: true,
        });
    };

    const handleHeroPointerLeave = () => {
        setHeroMouse((prev) => ({ ...prev, active: false }));
    };

    return (
        <>
            <Head title="Sistem Evaluasi Pembelajaran — MAKN Ende" />

            <div className="min-h-screen overflow-x-clip bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-zinc-50">
                {/* STICKY ARCHITECTURAL HEADER + SCROLL PROGRESS RAIL */}
                <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-white/90 backdrop-blur-md dark:border-zinc-800/90 dark:bg-[#0A0A0B]/90">
                    {/* Top 2px green reading progress rail */}
                    <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-green-600 dark:bg-green-500"
                        style={{
                            transform: `scaleX(${progress})`,
                        }}
                        aria-hidden="true"
                    />

                    <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8">
                        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                            <div className="flex shrink-0 items-center gap-1.5">
                                <ApplicationLogo className="h-7 w-auto sm:h-9" />
                                <LembagaLogo className="h-7 w-auto sm:h-9" />
                            </div>
                            <div className="min-w-0">
                                <div className="font-display truncate text-[13px] font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-[15.5px]">
                                    Evaluasi Pembelajaran
                                </div>
                                <div className="truncate text-[11px] leading-tight text-zinc-500 dark:text-zinc-400">
                                    MAKN Ende
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Section Anchors */}
                        <nav
                            className="hidden items-center gap-6 lg:flex"
                            aria-label="Navigasi halaman utama"
                        >
                            {NAV_LINKS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-[13.5px] font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <Link
                                href={ctaHref}
                                className="motion-press hidden h-9 items-center justify-center gap-1.5 rounded-lg bg-green-700 px-4 text-sm font-semibold text-white hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:bg-green-600 dark:hover:bg-green-700 sm:inline-flex"
                            >
                                <span>{ctaLabel}</span>
                                <HiOutlineArrowRight className="h-4 w-4" />
                            </Link>
                            <button
                                type="button"
                                onClick={() =>
                                    setMobileMenuOpen((prev) => !prev)
                                }
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-200 lg:hidden"
                                aria-label="Buka menu navigasi"
                            >
                                {mobileMenuOpen ? (
                                    <HiOutlineXMark className="h-5 w-5" />
                                ) : (
                                    <HiOutlineBars3 className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Dropdown Menu */}
                    {mobileMenuOpen && (
                        <div className="motion-fade border-t border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-[#121215] lg:hidden">
                            <div className="flex flex-col space-y-2">
                                {NAV_LINKS.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                                <Link
                                    href={ctaHref}
                                    className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-green-700 px-4 text-sm font-semibold text-white dark:bg-green-600"
                                >
                                    <span>{ctaLabel}</span>
                                    <HiOutlineArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    )}
                </header>

                <main>
                    {/* BAND 1: LIVING PARALLAX EDITORIAL HERO WITH LIVE INTERACTIVE SHOWCASE */}
                    <section
                        onMouseMove={handleHeroPointerMove}
                        onMouseLeave={handleHeroPointerLeave}
                        className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800"
                    >
                        {/* Living Layered Parallax Architectural Backdrop */}
                        <HeroAnimatedBackdrop
                            scrollY={scrollY}
                            reducedMotion={reducedMotion}
                            mouse={heroMouse}
                        />

                        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
                            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                                {/* Left 5 Cols: Editorial Value Proposition */}
                                <div className="motion-enter lg:col-span-5">
                                    <div className="font-mono-label inline-flex items-center gap-2.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                                        <span className="h-4 w-[2.5px] rounded-full bg-green-700 dark:bg-green-500" />
                                        <span>
                                            Madrasah Aliyah Kejuruan Negeri Ende
                                        </span>
                                    </div>

                                    <h1 className="font-display mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-[46px]">
                                        Evaluasi Mutu Pembelajaran yang{" "}
                                        <span className="font-editorial font-semibold tracking-[-0.015em] text-green-700 dark:text-green-500">
                                            Objektif &amp; Terukur.
                                        </span>
                                    </h1>

                                    <p className="mt-5 text-[15.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                                        Platform penjaminan mutu pembelajaran
                                        resmi MAKN Ende. Menghubungkan pengisian
                                        kuesioner siswa secara anonim, refleksi
                                        skor guru, pemantauan kelas real-time,
                                        hingga laporan PDF berkop surat resmi.
                                    </p>

                                    <div className="mt-7 flex flex-wrap items-center gap-3">
                                        <Link
                                            href={ctaHref}
                                            className="motion-press inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-6 text-sm font-semibold text-white hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                                        >
                                            <span>
                                                {auth?.user
                                                    ? "Buka Dashboard Anda"
                                                    : "Masuk ke Sistem"}
                                            </span>
                                            <HiOutlineArrowRight className="h-4 w-4" />
                                        </Link>
                                        <a
                                            href="#keunggulan"
                                            className="motion-press inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:bg-zinc-800"
                                        >
                                            <span>Coba Simulasi Fitur</span>
                                            <HiOutlineArrowDown className="h-4 w-4" />
                                        </a>
                                    </div>

                                    <p className="mt-5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                        Akun akses siswa dan guru disediakan
                                        langsung oleh Administrator MAKN Ende
                                        untuk menjamin validitas responden.
                                    </p>
                                </div>

                                {/* Right 7 Cols: Interactive Multi-Layer Parallax Mockup */}
                                <div className="motion-enter lg:col-span-7">
                                    <HeroProductShowcase
                                        scrollY={scrollY}
                                        reducedMotion={reducedMotion}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* BAND 2: 30% SOLID MATTE BLACK INSTITUTIONAL METRIC STRIP */}
                    <section className="bg-[#111113] text-white dark:border-b dark:border-zinc-800 dark:bg-[#121215]">
                        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
                            <div className="grid grid-cols-2 divide-zinc-800 md:grid-cols-4 md:divide-x">
                                {[
                                    {
                                        value: "100%",
                                        label: "Privasi Responden",
                                        sub: "Mode anonim otomatis terjaga",
                                        accent: true,
                                    },
                                    {
                                        value: "3 Portal",
                                        label: "Akses Terintegrasi",
                                        sub: "Siswa, Guru, dan Administrator",
                                    },
                                    {
                                        value: "6 Dimensi",
                                        label: "Analitik & Peringkat",
                                        sub: "Grafik sebaran skala 1 hingga 5",
                                    },
                                    {
                                        value: "18+ Format",
                                        label: "Template Excel & PDF",
                                        sub: "Impor 2-sheet & kop resmi MAKN",
                                    },
                                ].map((metric, idx) => (
                                    <Reveal
                                        key={metric.label}
                                        delay={idx * 70}
                                        className="px-4 py-3 first:pl-0 md:px-7 md:py-1"
                                    >
                                        <div
                                            className={`num-clean text-2xl font-extrabold tracking-tight sm:text-3xl ${
                                                metric.accent
                                                    ? "text-green-400"
                                                    : "text-white"
                                            }`}
                                        >
                                            {metric.value}
                                        </div>
                                        <div className="font-display mt-1 text-sm font-bold text-zinc-100">
                                            {metric.label}
                                        </div>
                                        <div className="mt-0.5 text-xs text-zinc-400">
                                            {metric.sub}
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* BAND 3: INTERACTIVE FEATURE SHOWCASE (#keunggulan) */}
                    <section
                        id="keunggulan"
                        className="scroll-mt-20 bg-[#F7F7F7] py-16 dark:bg-[#0A0A0B] sm:py-24"
                    >
                        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                            <Reveal className="mb-10 max-w-2xl">
                                <p className="font-mono-label text-[11px] font-semibold text-green-700 dark:text-green-500">
                                    Keunggulan Utama Platform
                                </p>
                                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
                                    Dirancang untuk{" "}
                                    <span className="font-editorial font-semibold tracking-[-0.015em] text-green-700 dark:text-green-500">
                                        Kejelasan Data
                                    </span>{" "}
                                    dan Kemudahan Penggunaan.
                                </h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    Klik setiap modul di bawah untuk mencoba
                                    langsung simulasi kuesioner Likert, analitik
                                    multi-dimensi, hingga standar laporan resmi
                                    madrasah.
                                </p>
                            </Reveal>

                            <Reveal delay={90}>
                                <InteractiveFeatureShowcase />
                            </Reveal>
                        </div>
                    </section>

                    {/* BAND 4: PARALLAX ARCHITECTURAL 4-STEP WORKFLOW (#cara-kerja) */}
                    <section
                        id="cara-kerja"
                        ref={workflowRef}
                        className="relative scroll-mt-20 overflow-hidden bg-[#111113] py-16 text-white dark:border-y dark:border-zinc-800 sm:py-24"
                    >
                        {/* Parallax Architectural Background Grid */}
                        <div
                            aria-hidden="true"
                            style={{
                                transform: `translate3d(0, ${workflowParallax}px, 0)`,
                            }}
                            className="makn-arch-grid-dark pointer-events-none absolute -inset-y-16 inset-x-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_45%,transparent_100%)]"
                        />

                        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
                            <Reveal className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end">
                                <div className="max-w-xl">
                                    <p className="font-mono-label text-[11px] font-semibold text-green-400">
                                        Alur Evaluasi Terstruktur
                                    </p>
                                    <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                                        Empat Langkah dari Persiapan Hingga{" "}
                                        <span className="font-editorial font-semibold tracking-[-0.015em] text-green-400">
                                            Laporan Siap Cetak.
                                        </span>
                                    </h2>
                                </div>
                                <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
                                    Setiap tahapan berjalan otomatis tanpa olah
                                    spreadsheet manual, menjaga konsistensi data
                                    di setiap semester.
                                </p>
                            </Reveal>

                            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {WORKFLOW_STEPS.map((item, idx) => (
                                    <Reveal
                                        key={item.step}
                                        delay={idx * 85}
                                        className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#17171B]/95 p-6 transition-colors duration-200 hover:border-zinc-700"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-2xl font-semibold tracking-tight text-green-400">
                                                    {item.step}
                                                </span>
                                                <span className="h-[2px] w-8 bg-zinc-800" />
                                            </div>
                                            <h3 className="font-display mt-5 text-base font-bold leading-snug text-white">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* BAND 5: 3-ROLE EDITORIAL BREAKDOWN (#peran) */}
                    <section
                        id="peran"
                        className="scroll-mt-20 bg-white py-16 dark:bg-[#0A0A0B] sm:py-24"
                    >
                        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                            <Reveal className="mb-12 max-w-2xl">
                                <p className="font-mono-label text-[11px] font-semibold text-green-700 dark:text-green-500">
                                    Satu Sistem, Tiga Ruang Kerja Fokus
                                </p>
                                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
                                    Antarmuka Disesuaikan dengan{" "}
                                    <span className="font-editorial font-semibold tracking-[-0.015em] text-green-700 dark:text-green-500">
                                        Kebutuhan Tiap Peran.
                                    </span>
                                </h2>
                            </Reveal>

                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                                {ROLES_DETAIL.map((card, idx) => {
                                    const Icon = card.icon;
                                    const isFeatured = idx === 2;
                                    return (
                                        <Reveal
                                            key={card.role}
                                            delay={idx * 85}
                                            className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 sm:p-7 ${
                                                isFeatured
                                                    ? "border-zinc-950 bg-[#111113] text-white dark:border-zinc-200 dark:bg-zinc-50 dark:text-zinc-950"
                                                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700"
                                            }`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-3">
                                                    <span
                                                        className={`text-xs font-semibold ${
                                                            isFeatured
                                                                ? "text-green-400 dark:text-green-700"
                                                                : "text-green-700 dark:text-green-500"
                                                        }`}
                                                    >
                                                        {card.subtitle}
                                                    </span>
                                                    <Icon
                                                        className={`h-5 w-5 ${
                                                            isFeatured
                                                                ? "text-zinc-400 dark:text-zinc-600"
                                                                : "text-zinc-400 dark:text-zinc-500"
                                                        }`}
                                                    />
                                                </div>

                                                <h3 className="font-display mt-2 text-xl font-bold tracking-tight">
                                                    {card.role}
                                                </h3>

                                                <ul className="mt-5 space-y-3 border-t border-current/10 pt-5 text-sm">
                                                    {card.points.map((pt) => (
                                                        <li
                                                            key={pt}
                                                            className="flex items-start gap-2.5"
                                                        >
                                                            <HiOutlineCheck
                                                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                                                    isFeatured
                                                                        ? "text-green-400 dark:text-green-700"
                                                                        : "text-green-700 dark:text-green-500"
                                                                }`}
                                                            />
                                                            <span
                                                                className={
                                                                    isFeatured
                                                                        ? "opacity-90"
                                                                        : "text-zinc-600 dark:text-zinc-300"
                                                                }
                                                            >
                                                                {pt}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </Reveal>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* BAND 6: TECHNICAL & SECURITY CAPABILITIES BENTO (#fitur) */}
                    <section
                        id="fitur"
                        className="scroll-mt-20 border-t border-zinc-200 bg-[#F7F7F7] py-16 dark:border-zinc-800 dark:bg-[#0D0D10] sm:py-24"
                    >
                        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                            <Reveal className="mb-10 max-w-2xl">
                                <p className="font-mono-label text-[11px] font-semibold text-green-700 dark:text-green-500">
                                    Keunggulan Teknis &amp; Keamanan
                                </p>
                                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
                                    Dibangun{" "}
                                    <span className="font-editorial font-semibold tracking-[-0.015em] text-green-700 dark:text-green-500">
                                        Siap Produksi
                                    </span>{" "}
                                    untuk Operasional Madrasah.
                                </h2>
                            </Reveal>

                            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 gap-px dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-2 lg:grid-cols-3">
                                {CAPABILITIES.map((cap, idx) => {
                                    const Icon = cap.icon;
                                    return (
                                        <Reveal
                                            key={cap.title}
                                            delay={(idx % 3) * 70}
                                            className="bg-white p-6 transition-colors duration-150 hover:bg-[#FAFAFA] dark:bg-[#121215] dark:hover:bg-[#16161B] sm:p-7"
                                        >
                                            <Icon className="h-5 w-5 text-green-700 dark:text-green-500" />
                                            <h3 className="font-display mt-4 text-base font-bold text-zinc-950 dark:text-white">
                                                {cap.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                                {cap.desc}
                                            </p>
                                        </Reveal>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* BAND 7: INTERACTIVE FAQ ACCORDION (#faq) */}
                    <section
                        id="faq"
                        className="scroll-mt-20 border-t border-zinc-200 bg-white py-16 dark:border-zinc-800 dark:bg-[#0A0A0B] sm:py-24"
                    >
                        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
                            <Reveal className="mb-10 text-center">
                                <p className="font-mono-label text-[11px] font-semibold text-green-700 dark:text-green-500">
                                    Pertanyaan Umum
                                </p>
                                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
                                    Hal yang{" "}
                                    <span className="font-editorial font-semibold tracking-[-0.015em] text-green-700 dark:text-green-500">
                                        Sering Ditanyakan
                                    </span>
                                </h2>
                            </Reveal>

                            <Reveal className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#121215]">
                                {FAQ_ITEMS.map((item, idx) => {
                                    const isOpen = openFaq === idx;
                                    return (
                                        <div key={item.q}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenFaq(
                                                        isOpen ? -1 : idx,
                                                    )
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                                            >
                                                <span className="font-display text-[15px] font-bold text-zinc-950 dark:text-white">
                                                    {item.q}
                                                </span>
                                                <HiOutlineChevronDown
                                                    className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                                                        isOpen
                                                            ? "rotate-180 text-green-700 dark:text-green-500"
                                                            : ""
                                                    }`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <div className="motion-fade px-6 pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                                    {item.a}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </Reveal>
                        </div>
                    </section>

                    {/* BAND 8: FULL-CONTRAST CLOSING CTA */}
                    <section className="border-t border-zinc-200 bg-[#F7F7F7] py-16 dark:border-zinc-800 dark:bg-[#0A0A0B] sm:py-20">
                        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                            <Reveal className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#111113] p-8 text-white dark:border dark:border-zinc-800 dark:bg-[#141418] sm:p-12 lg:flex-row lg:items-center">
                                <div className="max-w-xl">
                                    <p className="font-mono-label text-[11px] font-semibold text-green-400">
                                        Penjaminan Mutu Akademik MAKN Ende
                                    </p>
                                    <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
                                        Siap Mengakses{" "}
                                        <span className="font-editorial font-semibold tracking-[-0.015em] text-green-400">
                                            Portal Evaluasi
                                        </span>{" "}
                                        Pembelajaran?
                                    </h2>
                                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                                        Masuk menggunakan akun Siswa, Guru, atau
                                        Administrator yang telah didaftarkan
                                        oleh madrasah.
                                    </p>
                                </div>

                                <div className="flex shrink-0 flex-wrap items-center gap-3">
                                    <Link
                                        href={ctaHref}
                                        className="motion-press inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-7 text-sm font-semibold text-white hover:bg-green-700"
                                    >
                                        <span>
                                            {auth?.user
                                                ? "Buka Dashboard"
                                                : "Masuk Portal MAKN Ende"}
                                        </span>
                                        <HiOutlineArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </Reveal>
                        </div>
                    </section>
                </main>

                {/* STRUCTURED INSTITUTIONAL FOOTER */}
                <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#0A0A0B]">
                    <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
                        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1.5">
                                    <ApplicationLogo className="h-8 w-auto" />
                                    <LembagaLogo className="h-8 w-auto" />
                                </div>
                                <div>
                                    <div className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                                        Madrasah Aliyah Kejuruan Negeri Ende
                                    </div>
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Sistem Informasi Evaluasi Pembelajaran
                                        Madrasah
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                {NAV_LINKS.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className="transition-colors hover:text-zinc-950 dark:hover:text-white"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400 sm:flex-row">
                            <span>
                                &copy; {new Date().getFullYear()} MAKN Ende.
                                Seluruh hak cipta dilindungi.
                            </span>
                            <span>
                                Kementerian Agama Republik Indonesia · Ende, NTT
                            </span>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
