/**
 * Clean institutional mock dataset for MAKN Ende Vercel Visual Preview.
 * Only login works interactively; master CRUD mutations are kept read-only by design.
 */

export const DEMO_ACCOUNTS = [
    {
        id: 1,
        name: "Administrator MAKN Ende",
        email: "admin@maknende.sch.id",
        password: "password123",
        role: "admin",
        badge: "Panel Admin",
        dashboardPath: "/admin/dashboard",
    },
    {
        id: 2,
        name: "Guru Default MAKN Ende",
        email: "guru@maknende.sch.id",
        password: "password123",
        role: "teacher",
        badge: "Portal Guru",
        dashboardPath: "/teacher/dashboard",
    },
    {
        id: 3,
        name: "Siswa Default MAKN Ende",
        email: "siswa@maknende.sch.id",
        password: "password123",
        role: "student",
        badge: "Portal Siswa",
        dashboardPath: "/student/dashboard",
    },
];

export const DEMO_ACADEMIC_YEARS = [
    { id: 1, nama: "2026/2027", is_active: true },
    { id: 2, nama: "2025/2026", is_active: false },
];

export const DEMO_SEMESTERS = [
    { id: 1, academic_year_id: 1, nama: "Ganjil", is_active: true },
    { id: 2, academic_year_id: 1, nama: "Genap", is_active: false },
];

export const DEMO_CLASSES = [
    { id: 1, nama: "XI PPLG 1", tingkatan: "XI" },
    { id: 2, nama: "XII DKV 1", tingkatan: "XII" },
    { id: 3, nama: "X PPLG 2", tingkatan: "X" },
    { id: 4, nama: "XI DKV 2", tingkatan: "XI" },
    { id: 5, nama: "X PPLG 1", tingkatan: "X" },
    { id: 6, nama: "XII PPLG 1", tingkatan: "XII" },
];

export const DEMO_NOTIFICATIONS = {
    unread_count: 2,
    recent: [
        {
            id: 101,
            title: "Periode Evaluasi Ganjil 2026/2027 Aktif",
            message:
                "Mode anonim aktif. Respons kelas XI PPLG 1 sudah mencapai 96,7%.",
            created_at: new Date().toISOString(),
        },
        {
            id: 102,
            title: "Rekap Laporan PDF Siap Diunduh",
            message:
                "Laporan eksekutif berkop MAKN Ende tersedia pada instalasi penuh Laravel.",
            created_at: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
        },
    ],
};

export const DEMO_ADMIN_DASHBOARD = {
    filters: { academic_year_id: 1, semester_id: 1 },
    academicYears: DEMO_ACADEMIC_YEARS,
    semesters: DEMO_SEMESTERS,
    activeEvaluationPeriod: {
        id: 1,
        nama: "Evaluasi Tengah Semester Ganjil 2026/2027",
        academic_year: "2026/2027",
        semester: "Ganjil",
        is_locked: false,
        is_anonymous: true,
    },
    insights: {
        response_rate: 85.3,
        total_responses: 1842,
        total_expected: 2160,
        average_institution_score: 4.42,
        completion_percentage: 78.9,
        highest_rated_teacher: {
            nama: "Pendidik Produktif PPLG",
            value: 4.82,
            total_evaluations: 64,
        },
        lowest_rated_teacher: {
            nama: "Pendidik Matematika Umum",
            value: 3.48,
            total_evaluations: 52,
        },
        most_evaluated_teacher: {
            nama: "Pendidik Fikih & Akidah",
            value: 96,
            average_score: 4.61,
        },
    },
    classProgress: [
        { id: 1, nama: "XI PPLG 1", tingkatan: "XI", submitted: 348, expected: 360, percentage: 96.7 },
        { id: 2, nama: "XII DKV 1", tingkatan: "XII", submitted: 330, expected: 360, percentage: 91.7 },
        { id: 3, nama: "X PPLG 2", tingkatan: "X", submitted: 304, expected: 360, percentage: 84.4 },
        { id: 4, nama: "XI DKV 2", tingkatan: "XI", submitted: 298, expected: 360, percentage: 82.8 },
        { id: 5, nama: "X PPLG 1", tingkatan: "X", submitted: 292, expected: 360, percentage: 81.1 },
        { id: 6, nama: "XII PPLG 1", tingkatan: "XII", submitted: 270, expected: 360, percentage: 75.0 },
    ],
    overview: {
        total_tingkatans: 3,
        total_kelas: 6,
        total_teachers: 18,
        total_students: 216,
        pending_evaluations: 24,
        submitted_evaluations: 1842,
    },
    alerts: [
        {
            type: "success",
            title: "Mode Anonim Aktif pada Periode Berjalan",
            message:
                "Identitas responden disamarkan otomatis pada portal guru, tabel pemantauan, ekspor Excel, dan laporan PDF berkop.",
        },
        {
            type: "warning",
            title: "24 Evaluasi Masih Berstatus Draft",
            message:
                "Beberapa siswa sudah mengisi sebagian pertanyaan namun belum menekan tombol Kirim Final.",
        },
        {
            type: "info",
            title: "Pratinjau Visual Online (Vercel)",
            message:
                "Data di halaman ini adalah contoh simulasi. Instal repositori GitHub di server/Laragon untuk operasional penuh dengan MySQL.",
        },
    ],
};

export function getDemoMonitoringProps(searchParams) {
    const status = searchParams.get("status") === "draft" ? "draft" : "submitted";
    const kelasId = searchParams.get("kelas_id") || "";

    const submittedRows = [
        {
            id: 1,
            nama: "Guru Default MAKN Ende",
            subjects: ["Pemrograman Web", "Basis Data"],
            total_evaluators: 64,
            average_score: 4.75,
        },
        {
            id: 2,
            nama: "Pendidik Fikih & Akidah",
            subjects: ["Fikih", "Akidah Akhlak"],
            total_evaluators: 96,
            average_score: 4.61,
        },
        {
            id: 3,
            nama: "Pendidik Desain Komunikasi Visual",
            subjects: ["Desain Antarmuka", "Tipografi"],
            total_evaluators: 58,
            average_score: 4.48,
        },
        {
            id: 4,
            nama: "Pendidik Matematika Umum",
            subjects: ["Matematika"],
            total_evaluators: 52,
            average_score: 3.48,
        },
    ];

    const draftRows = [
        {
            id: 201,
            student_nama: "Anonim (Responden #014)",
            kelas_nama: "X PPLG 2",
            teacher_nama: "Pendidik Matematika Umum",
            subject_nama: "Matematika",
            unanswered_questions: 3,
        },
        {
            id: 202,
            student_nama: "Anonim (Responden #029)",
            kelas_nama: "XII PPLG 1",
            teacher_nama: "Pendidik Fikih & Akidah",
            subject_nama: "Fikih",
            unanswered_questions: 2,
        },
    ];

    const filteredClassProgress = kelasId
        ? DEMO_ADMIN_DASHBOARD.classProgress.filter((c) => String(c.id) === String(kelasId))
        : DEMO_ADMIN_DASHBOARD.classProgress;

    return {
        filters: {
            academic_year_id: 1,
            semester_id: 1,
            kelas_id: kelasId,
            status,
        },
        academicYears: DEMO_ACADEMIC_YEARS,
        semesters: DEMO_SEMESTERS,
        classes: DEMO_CLASSES,
        activePeriod: DEMO_ADMIN_DASHBOARD.activeEvaluationPeriod,
        stats: {
            total_students: 216,
            submitted: status === "draft" ? 24 : 1842,
            expected: 2160,
            percentage: status === "draft" ? 1.1 : 85.3,
        },
        classProgress: filteredClassProgress,
        tableData: {
            data: status === "draft" ? draftRows : submittedRows,
            links: [],
        },
    };
}

export const DEMO_TEACHER_DASHBOARD = {
    teacher: {
        id: 1,
        nama: "Guru Default MAKN Ende",
        nip: "199001012020121001",
    },
    activePeriod: {
        id: 1,
        nama: "Evaluasi Tengah Semester Ganjil 2026/2027",
        is_anonymous: true,
        is_locked: false,
        academic_year: { nama: "2026/2027" },
        semester: { nama: "Ganjil" },
    },
    stats: {
        average_score: 4.75,
        total_evaluations: 64,
    },
    teachingSummary: {
        classes: ["XI PPLG 1", "XI PPLG 2", "XII PPLG 1"],
        subjects: ["Pemrograman Web & Perangkat Bergerak", "Basis Data"],
        total_assignments: 4,
        total_classes: 3,
        total_subjects: 2,
    },
};

export const DEMO_TEACHER_RESULTS = {
    filters: { academic_year_id: 1, semester_id: 1 },
    academicYears: DEMO_ACADEMIC_YEARS,
    semesters: DEMO_SEMESTERS,
    stats: {
        average_score: 4.75,
        total_responses: 64,
        questions: [
            {
                id: 1,
                pertanyaan:
                    "Guru menyampaikan tujuan, manfaat, dan alur pembelajaran secara jelas di awal pertemuan.",
                avg_score: 4.86,
            },
            {
                id: 2,
                pertanyaan:
                    "Guru mendorong keterlibatan aktif siswa dan merespons pertanyaan kelas dengan objektif.",
                avg_score: 4.79,
            },
            {
                id: 3,
                pertanyaan:
                    "Guru menguasai materi pelajaran dan mampu mengaitkannya dengan praktik kejuruan nyata.",
                avg_score: 4.82,
            },
            {
                id: 4,
                pertanyaan:
                    "Guru memberikan umpan balik yang membangun terhadap tugas maupun hasil praktik siswa.",
                avg_score: 4.68,
            },
            {
                id: 5,
                pertanyaan:
                    "Guru hadir tepat waktu, disiplin, dan mengelola waktu pembelajaran secara efektif.",
                avg_score: 4.60,
            },
        ],
    },
};

export const DEMO_STUDENT_QUESTIONS = [
    {
        id: 1,
        pertanyaan:
            "Guru menyampaikan tujuan, manfaat, dan alur pembelajaran secara jelas di awal pertemuan.",
    },
    {
        id: 2,
        pertanyaan:
            "Guru mendorong keterlibatan aktif siswa dan merespons pertanyaan kelas dengan objektif.",
    },
    {
        id: 3,
        pertanyaan:
            "Guru menguasai materi pelajaran dan mengaitkannya dengan contoh praktik nyata.",
    },
    {
        id: 4,
        pertanyaan:
            "Guru memberikan umpan balik yang membangun terhadap tugas dan hasil belajar siswa.",
    },
    {
        id: 5,
        pertanyaan:
            "Guru hadir tepat waktu, santun, dan menciptakan suasana belajar yang nyaman.",
    },
];

export const INITIAL_DEMO_STUDENT_TEACHERS = [
    {
        teacher: { id: 1, nama: "Guru Default MAKN Ende" },
        subjects: ["Pemrograman Web & Perangkat Bergerak", "Basis Data"],
        status: "pending",
        answers: {},
    },
    {
        teacher: { id: 2, nama: "Pendidik Fikih & Akidah" },
        subjects: ["Fikih", "Akidah Akhlak"],
        status: "draft",
        answers: { 1: 5, 2: 4, 3: 5 },
    },
    {
        teacher: { id: 3, nama: "Pendidik Matematika Umum" },
        subjects: ["Matematika"],
        status: "submitted",
        answers: { 1: 4, 2: 4, 3: 3, 4: 4, 5: 5 },
    },
];

export const DEMO_STUDENT_PROFILE = {
    id: 1,
    nama: "Siswa Default MAKN Ende",
    nis: "20260001",
    kelas: {
        nama: "XI PPLG 1",
        tingkatan: { nama: "XI" },
    },
};

export const DEMO_READONLY_MODULES = {
    "/admin/analytics": {
        title: "Analitik 6 Dimensi",
        subtitle: "Pratinjau visual agregasi skor lintas Guru, Kelas, Mapel, Kategori, Tahun & Semester",
        columns: ["Dimensi / Entitas", "Total Respons", "Rerata Skor", "Predikat"],
        rows: [
            ["Pendidik Produktif PPLG (Guru)", "64 respons", "4,82 / 5,00", "Sangat Baik"],
            ["XI PPLG 1 (Kelas)", "348 respons", "4,71 / 5,00", "Sangat Baik"],
            ["Pemrograman Web (Mata Pelajaran)", "128 respons", "4,78 / 5,00", "Sangat Baik"],
            ["Kejuruan (Kategori Mapel)", "912 respons", "4,56 / 5,00", "Sangat Baik"],
            ["Keagamaan (Kategori Mapel)", "540 respons", "4,49 / 5,00", "Sangat Baik"],
        ],
    },
    "/admin/teacher-rankings": {
        title: "Peringkat Guru",
        subtitle: "Pratinjau visual peringkat performa guru berdasarkan evaluasi anonim siswa",
        columns: ["Peringkat", "Nama Pendidik", "Responden", "Rerata Skor"],
        rows: [
            ["#01", "Pendidik Produktif PPLG", "64 siswa", "4,82 / 5,00"],
            ["#02", "Guru Default MAKN Ende", "64 siswa", "4,75 / 5,00"],
            ["#03", "Pendidik Fikih & Akidah", "96 siswa", "4,61 / 5,00"],
            ["#04", "Pendidik Desain Komunikasi Visual", "58 siswa", "4,48 / 5,00"],
        ],
    },
    "/admin/reports/teacher": {
        title: "Laporan PDF Guru",
        subtitle: "Pratinjau visual laporan resmi berkop dual-logo MAKN Ende",
        columns: ["Dokumen Laporan", "Format Output", "Privasi", "Status di Demo"],
        rows: [
            ["Laporan Kinerja per Guru", "PDF Berkop Dual-Logo MAKN Ende", "Anonim", "Tersedia di instalasi penuh"],
            ["Rincian Skor per Butir Pertanyaan", "PDF + Blok Tanda Tangan Kepala Madrasah", "Anonim", "Tersedia di instalasi penuh"],
        ],
    },
    "/admin/reports/class": {
        title: "Laporan PDF Kelas",
        subtitle: "Pratinjau visual rekap partisipasi dan capaian mutu per rombel",
        columns: ["Rombongan Belajar", "Partisipasi", "Rerata Skor", "Format Output"],
        rows: [
            ["XI PPLG 1", "96,7% (348/360)", "4,71 / 5,00", "PDF Berkop Resmi"],
            ["XII DKV 1", "91,7% (330/360)", "4,54 / 5,00", "PDF Berkop Resmi"],
            ["X PPLG 2", "84,4% (304/360)", "4,29 / 5,00", "PDF Berkop Resmi"],
        ],
    },
    "/admin/exports": {
        title: "Ekspor Data Excel & PDF",
        subtitle: "6 format ekspor Excel berformula otomatis & 7 template PDF berkop resmi",
        columns: ["Dataset", "Excel (.xlsx)", "PDF Berkop", "Keterangan"],
        rows: [
            ["Rekap Evaluasi Anonim", "Formula AVERAGE & COUNT", "Kop Dual-Logo", "Aktif pada instalasi Laravel"],
            ["Data Guru & Penugasan", "Header Branded 60-30-10", "Kop Dual-Logo", "Aktif pada instalasi Laravel"],
            ["Data Siswa & Kelas", "Format Teks NIS Anti-E+", "Kop Dual-Logo", "Aktif pada instalasi Laravel"],
        ],
    },
    "/admin/audit-logs": {
        title: "Log Audit Sistem",
        subtitle: "Pencatatan otomatis aktivitas login dan perubahan data penting",
        columns: ["Waktu", "Pengguna", "Aksi", "Keterangan"],
        rows: [
            ["Hari ini · 08:15", "Administrator MAKN Ende", "period.opened", "Membuka Periode Evaluasi Ganjil 2026/2027"],
            ["Hari ini · 08:40", "Siswa Default MAKN Ende", "auth.login", "Masuk Portal Siswa (Mode Anonim)"],
            ["Hari ini · 09:05", "Guru Default MAKN Ende", "auth.login", "Melihat ringkasan skor di Portal Guru"],
        ],
    },
    "/admin/notifications": {
        title: "Notifikasi Sistem",
        subtitle: "Riwayat pemberitahuan periode evaluasi dan aktivitas sistem",
        columns: ["Judul", "Pesan", "Status"],
        rows: [
            ["Periode Evaluasi Aktif", "Mode anonim aktif pada Semester Ganjil 2026/2027", "Belum dibaca"],
            ["Target Partisipasi Tercapai", "Kelas XI PPLG 1 melampaui 95% pengisian", "Belum dibaca"],
        ],
    },
    "/admin/teaching-assignments": {
        title: "Penugasan Mengajar",
        subtitle: "Contoh tampilan data — fitur tambah/ubah/impor aktif pada versi instalasi GitHub",
        columns: ["Guru", "Mata Pelajaran", "Kelas", "Periode"],
        rows: [
            ["Guru Default MAKN Ende", "Pemrograman Web", "XI PPLG 1", "2026/2027 · Ganjil"],
            ["Pendidik Fikih & Akidah", "Fikih", "XI PPLG 1", "2026/2027 · Ganjil"],
            ["Pendidik Matematika Umum", "Matematika", "XI PPLG 1", "2026/2027 · Ganjil"],
        ],
    },
    "/admin/questions": {
        title: "Pertanyaan Evaluasi",
        subtitle: "Contoh tampilan instrumen kuesioner skala Likert 1–5",
        columns: ["Urutan", "Butir Pertanyaan", "Status"],
        rows: DEMO_STUDENT_QUESTIONS.map((q, i) => [`0${i + 1}`, q.pertanyaan, "Aktif"]),
    },
    "/admin/evaluation-periods": {
        title: "Periode Evaluasi",
        subtitle: "Contoh tampilan jadwal periode dan pengaturan anonimitas",
        columns: ["Nama Periode", "Rentang Tanggal", "Mode Anonim", "Status"],
        rows: [
            ["Evaluasi Tengah Semester Ganjil 2026/2027", "01 – 20 Des 2026", "Aktif (100% Anonim)", "Dibuka"],
        ],
    },
    "/admin/academic-years": {
        title: "Tahun Akademik",
        subtitle: "Data Master — fitur tambah/ubah tersedia pada instalasi penuh GitHub",
        columns: ["Tahun Akademik", "Status"],
        rows: [
            ["2026/2027", "Aktif"],
            ["2025/2026", "Arsip"],
        ],
    },
    "/admin/semesters": {
        title: "Semester",
        subtitle: "Data Master — fitur tambah/ubah tersedia pada instalasi penuh GitHub",
        columns: ["Tahun Akademik", "Semester", "Status"],
        rows: [
            ["2026/2027", "Ganjil", "Aktif"],
            ["2026/2027", "Genap", "Belum Aktif"],
        ],
    },
    "/admin/tingkatans": {
        title: "Tingkatan",
        subtitle: "Data Master — fitur tambah/ubah tersedia pada instalasi penuh GitHub",
        columns: ["Kode Tingkatan", "Jumlah Rombel"],
        rows: [
            ["X", "2 Kelas"],
            ["XI", "2 Kelas"],
            ["XII", "2 Kelas"],
        ],
    },
    "/admin/kelas": {
        title: "Kelas (Rombongan Belajar)",
        subtitle: "Data Master — fitur tambah/ubah/impor Excel tersedia pada instalasi penuh GitHub",
        columns: ["Nama Kelas", "Tingkatan", "Progres Evaluasi"],
        rows: DEMO_ADMIN_DASHBOARD.classProgress.map((c) => [c.nama, c.tingkatan, `${c.percentage}%`]),
    },
    "/admin/subject-categories": {
        title: "Kategori Mata Pelajaran",
        subtitle: "Data Master — fitur tambah/ubah tersedia pada instalasi penuh GitHub",
        columns: ["Kategori", "Contoh Mapel"],
        rows: [
            ["Kejuruan", "Pemrograman Web, Basis Data, Desain Antarmuka"],
            ["Keagamaan", "Fikih, Akidah Akhlak, Bahasa Arab"],
            ["Umum", "Matematika, Bahasa Indonesia, Bahasa Inggris"],
        ],
    },
    "/admin/subjects": {
        title: "Mata Pelajaran",
        subtitle: "Data Master — fitur tambah/ubah/impor Excel tersedia pada instalasi penuh GitHub",
        columns: ["Mata Pelajaran", "Kategori"],
        rows: [
            ["Pemrograman Web & Perangkat Bergerak", "Kejuruan"],
            ["Basis Data", "Kejuruan"],
            ["Fikih", "Keagamaan"],
            ["Matematika", "Umum"],
        ],
    },
    "/admin/teachers": {
        title: "Data Guru (Asatidz)",
        subtitle: "Data Master — impor Excel 2-sheet & manajemen akun aktif di versi GitHub",
        columns: ["Nama Guru", "NIP", "Email Akun"],
        rows: [
            ["Guru Default MAKN Ende", "199001012020121001", "guru@maknende.sch.id"],
            ["Pendidik Fikih & Akidah", "198805122019031002", "fikih@maknende.sch.id"],
            ["Pendidik Matematika Umum", "199203192021012004", "matematika@maknende.sch.id"],
        ],
    },
    "/admin/students": {
        title: "Data Siswa",
        subtitle: "Data Master — impor Excel 2-sheet & manajemen akun aktif di versi GitHub",
        columns: ["Nama Siswa", "NIS", "Kelas", "Email Akun"],
        rows: [
            ["Siswa Default MAKN Ende", "20260001", "XI PPLG 1", "siswa@maknende.sch.id"],
            ["Contoh Siswa 02", "20260002", "XI PPLG 1", "siswa02@maknende.sch.id"],
            ["Contoh Siswa 03", "20260003", "XII DKV 1", "siswa03@maknende.sch.id"],
        ],
    },
};
