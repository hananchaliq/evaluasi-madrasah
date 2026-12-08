/**
 * Panduan fitur dan penggunaan lengkap per menu untuk setiap peran (Admin, Guru, Siswa).
 * Ditulis dalam bahasa Indonesia sederhana agar mudah dipahami pengguna awam.
 */

export const MENU_GUIDES = [
    // =========================================================================
    // ADMIN GUIDES
    // =========================================================================
    {
        key: "admin.dashboard",
        role: "admin",
        routeName: "admin.dashboard",
        patterns: ["admin.dashboard"],
        category: "Utama",
        title: "Beranda Admin",
        shortSummary:
            "Ringkasan cepat kondisi evaluasi madrasah: tingkat respons, rata-rata skor, sorotan guru, dan jumlah data master.",
        steps: [
            "Pastikan informasi 'Periode Aktif' di bagian atas sesuai dengan periode evaluasi yang sedang berjalan.",
            "Gunakan filter Tahun Akademik dan Semester untuk melihat data periode sekarang maupun arsip periode sebelumnya.",
            "Periksa kotak Peringatan (Alerts) jika ada data penting yang belum siap, misalnya periode belum aktif atau pertanyaan masih kosong.",
            "Pantau 4 angka utama di bagian Wawasan Evaluasi serta daftar Sorotan Guru.",
        ],
        features: [
            {
                name: "Banner Periode Aktif",
                detail: "Menampilkan nama periode yang sedang terbuka untuk siswa beserta status apakah periode sedang terkunci.",
            },
            {
                name: "Filter Tahun Akademik & Semester",
                detail: "Mengubah seluruh statistik di halaman Beranda sesuai tahun ajaran dan semester yang dipilih.",
            },
            {
                name: "Kartu Wawasan Evaluasi",
                detail: "Menampilkan Total Respons, Tingkat Respons (%), Rata-rata Skor Institusi (skala 1–5), dan Persentase Penyelesaian Siswa.",
            },
            {
                name: "Sorotan Guru",
                detail: "Menampilkan guru dengan skor tertinggi, guru yang perlu pembinaan, dan guru dengan responden terbanyak.",
            },
            {
                name: "Ringkasan Data Master",
                detail: "Menunjukkan total Tingkatan, Kelas, Guru, Siswa, Evaluasi Tertunda, dan Evaluasi Terkirim.",
            },
        ],
        tips: [
            "Jika Tingkat Respons masih rendah, buka menu 'Pemantauan Evaluasi' untuk melihat kelas mana yang belum selesai mengisi.",
        ],
    },
    {
        key: "admin.evaluation-monitoring",
        role: "admin",
        routeName: "admin.evaluation-monitoring.index",
        patterns: ["admin.evaluation-monitoring.*"],
        category: "Evaluasi",
        title: "Pemantauan Evaluasi",
        shortSummary:
            "Memantau progres pengisian evaluasi per kelas secara langsung, termasuk melihat siswa yang masih Draft atau rincian skor tiap guru.",
        steps: [
            "Pilih Tahun Akademik, Semester, dan Kelas (opsional) pada baris filter di bagian atas.",
            "Pilih Mode 'Terkirim (Submitted)' untuk melihat rekap nilai per guru, atau 'Draft' untuk melihat siswa yang belum menyelesaikan pengisian.",
            "Cek kolom Progres per Kelas di sebelah kiri untuk menemukan kelas dengan persentase rendah.",
            "Klik tombol Detail pada baris guru untuk melihat sebaran jawaban (skala 1–5) pada setiap pertanyaan.",
        ],
        features: [
            {
                name: "Filter Status (Terkirim / Draft)",
                detail: "Memisahkan tampilan antara evaluasi yang sudah final dan evaluasi yang baru disimpan sementara oleh siswa.",
            },
            {
                name: "Filter Kelas",
                detail: "Menyaring angka statistik dan daftar tabel khusus untuk satu rombongan belajar tertentu.",
            },
            {
                name: "Progres Partisipasi per Kelas",
                detail: "Menunjukkan jumlah evaluasi masuk dibanding total target (jumlah siswa × jumlah guru unik di kelas tersebut).",
            },
            {
                name: "Halaman Detail Guru",
                detail: "Menampilkan grafik batang distribusi skor 1 (STS) hingga 5 (SS) pada tiap butir pertanyaan.",
            },
        ],
        tips: [
            "Gunakan mode Draft menjelang batas akhir periode agar wali kelas dapat mengingatkan siswa yang pengisiannya masih tertunda.",
        ],
    },
    {
        key: "admin.teaching-assignments",
        role: "admin",
        routeName: "admin.teaching-assignments.index",
        patterns: ["admin.teaching-assignments.*"],
        category: "Evaluasi",
        title: "Penugasan Mengajar",
        shortSummary:
            "Menentukan guru mana mengajar mata pelajaran apa di kelas mana pada semester aktif. Data ini menentukan daftar guru yang muncul di akun siswa.",
        steps: [
            "Pastikan Data Master (Tahun Akademik, Semester, Kelas, Mapel, dan Guru) sudah terisi lebih dulu.",
            "Klik 'Tambah Penugasan' untuk memasangkan Guru, Mata Pelajaran, Kelas, Tahun Akademik, dan Semester.",
            "Untuk input banyak sekaligus, klik tombol 'Impor' dan unggah file Excel sesuai template resmi.",
            "Gunakan filter atau kotak pencarian untuk memeriksa penugasan kelas tertentu.",
        ],
        features: [
            {
                name: "Tambah / Edit / Hapus Penugasan",
                detail: "Mengatur jadwal relasi guru ke kelas. Sistem mencegah duplikasi penugasan yang persis sama.",
            },
            {
                name: "Filter Tahun, Semester, Kelas, Guru",
                detail: "Memudahkan pengecekan apakah seluruh kelas sudah mendapatkan daftar guru pengajarnya.",
            },
            {
                name: "Impor Excel Penugasan",
                detail: "Mengisi puluhan hingga ratusan penugasan secara otomatis menggunakan NIP guru, nama mapel, dan nama kelas.",
            },
        ],
        tips: [
            "Jika di dashboard siswa muncul 'Tidak ada penugasan guru', berarti kelas tersebut belum diberi data Penugasan Mengajar pada semester aktif.",
        ],
    },
    {
        key: "admin.questions",
        role: "admin",
        routeName: "admin.questions.index",
        patterns: ["admin.questions.*"],
        category: "Evaluasi",
        title: "Pertanyaan Evaluasi",
        shortSummary:
            "Mengelola daftar butir kuesioner penilaian guru (skala 1–5), mengatur urutan tampil, dan mengaktifkan/menonaktifkan pertanyaan.",
        steps: [
            "Klik 'Tambah Pertanyaan' untuk membuat pernyataan baru yang akan dinilai siswa (skala 1–5).",
            "Gunakan tombol panah Atas / Bawah di baris tabel untuk menyusun urutan pertanyaan di formulir siswa.",
            "Centang beberapa pertanyaan lalu gunakan Aksi Massal untuk mengaktifkan atau menonaktifkan sekaligus.",
            "Gunakan filter Status (Aktif / Nonaktif) untuk mengecek pertanyaan mana saja yang tampil saat ini.",
        ],
        features: [
            {
                name: "Filter Status Aktif/Nonaktif",
                detail: "Menyaring pertanyaan yang sedang tampil di form siswa (Aktif) atau disimpan sebagai arsip (Nonaktif).",
            },
            {
                name: "Ubah Urutan (Naik / Turun)",
                detail: "Menggeser posisi pertanyaan agar alur kuesioner rapi dari awal sampai akhir.",
            },
            {
                name: "Aksi Massal (Bulk Update)",
                detail: "Mengaktifkan atau menonaktifkan banyak pertanyaan dalam satu klik tanpa mengedit satu per satu.",
            },
            {
                name: "Impor Pertanyaan Excel",
                detail: "Memasukkan banyak butir kuesioner sekaligus dari file spreadsheet.",
            },
        ],
        tips: [
            "Hanya pertanyaan berstatus 'Aktif' yang muncul di formulir siswa. Sebaiknya jangan menghapus pertanyaan yang sudah pernah dijawab—cukup nonaktifkan saja.",
        ],
    },
    {
        key: "admin.evaluation-periods",
        role: "admin",
        routeName: "admin.evaluation-periods.index",
        patterns: ["admin.evaluation-periods.*"],
        category: "Evaluasi",
        title: "Periode Evaluasi",
        shortSummary:
            "Membuka, menjadwalkan, mengunci, serta mengatur kerahasiaan (mode anonim) untuk setiap gelombang evaluasi pembelajaran.",
        steps: [
            "Klik 'Tambah Periode', beri nama (misal: Evaluasi Tengah Semester Ganjil), lalu pilih Tahun Akademik, Semester, dan tanggal mulai–selesai.",
            "Aktifkan opsi 'Aktif' agar siswa dapat mulai mengisi evaluasi pada periode tersebut.",
            "Nyalakan 'Anonim' jika nama siswa wajib disamarkan di seluruh laporan dan notifikasi.",
            "Setelah masa pengisian berakhir, edit periode lalu centang 'Terkunci' agar jawaban tidak bisa diubah lagi.",
        ],
        features: [
            {
                name: "Status Aktif (Tunggal)",
                detail: "Hanya 1 periode yang aktif dalam satu waktu. Mengaktifkan periode baru otomatis menonaktifkan periode lama.",
            },
            {
                name: "Kunci Periode (is_locked)",
                detail: "Menghentikan seluruh penyimpanan draft maupun pengiriman baru oleh siswa secara langsung.",
            },
            {
                name: "Mode Anonim (is_anonymous)",
                detail: "Menyamarkan identitas siswa menjadi 'Anonim' pada notifikasi dan hasil ekspor agar siswa menilai dengan jujur.",
            },
            {
                name: "Filter Status & Pencarian",
                detail: "Memudahkan pencarian arsip periode sebelumnya maupun periode yang sedang berjalan.",
            },
        ],
        tips: [
            "Selalu pastikan hanya periode yang benar-benar siap (pertanyaan & penugasan guru sudah lengkap) yang diaktifkan.",
        ],
    },
    {
        key: "admin.academic-years",
        role: "admin",
        routeName: "admin.academic-years.index",
        patterns: ["admin.academic-years.*"],
        category: "Data Master",
        title: "Tahun Akademik",
        shortSummary:
            "Mengelola daftar tahun pelajaran madrasah (misal: 2026/2027) dan menentukan tahun ajaran yang sedang aktif.",
        steps: [
            "Klik 'Tambah Tahun Akademik' saat memasuki tahun ajaran baru (format contoh: 2026/2027).",
            "Centang 'Aktif' pada tahun ajaran yang berjalan; tahun ajaran sebelumnya otomatis menjadi arsip.",
            "Gunakan tombol Edit untuk memperbaiki penamaan atau mengganti status aktif.",
        ],
        features: [
            {
                name: "Penanda Tahun Aktif Tunggal",
                detail: "Menjadi filter bawaan (default) di Beranda, Pemantauan, Analitik, dan Portal Guru.",
            },
            {
                name: "Impor Excel",
                detail: "Memasukkan daftar tahun akademik secara massal.",
            },
        ],
        tips: [
            "Setelah menambah Tahun Akademik baru, lanjutkan ke menu 'Semester' untuk membuat Semester Ganjil dan Genap di dalamnya.",
        ],
    },
    {
        key: "admin.semesters",
        role: "admin",
        routeName: "admin.semesters.index",
        patterns: ["admin.semesters.*"],
        category: "Data Master",
        title: "Semester",
        shortSummary:
            "Mengelola semester (Ganjil / Genap) pada tiap Tahun Akademik dan memilih semester aktif berjalan.",
        steps: [
            "Klik 'Tambah Semester', pilih Tahun Akademik induknya, lalu masukkan nama semester (Ganjil atau Genap).",
            "Tandai 'Aktif' untuk semester yang sedang berlangsung saat ini.",
            "Gunakan tombol Edit untuk beralih ke semester berikutnya saat pergantian semester.",
        ],
        features: [
            {
                name: "Relasi ke Tahun Akademik",
                detail: "Setiap semester terikat ke 1 Tahun Akademik sehingga data antar-tahun tidak tercampur.",
            },
            {
                name: "Status Aktif Otomatis",
                detail: "Mengaktifkan satu semester otomatis menonaktifkan status aktif semester lain.",
            },
        ],
        tips: [
            "Saat pergantian dari Semester Ganjil ke Genap, buat Penugasan Mengajar dan Periode Evaluasi baru untuk semester Genap.",
        ],
    },
    {
        key: "admin.tingkatans",
        role: "admin",
        routeName: "admin.tingkatans.index",
        patterns: ["admin.tingkatans.*"],
        category: "Data Master",
        title: "Tingkatan",
        shortSummary:
            "Mengelola jenjang tingkat kelas di madrasah (misal: X, XI, XII) sebagai induk pengelompokan rombel kelas.",
        steps: [
            "Klik 'Tambah Tingkatan' lalu isi nama jenjang (contoh: X, XI, XII).",
            "Gunakan tombol Edit jika ingin mengubah nama jenjang.",
            "Hapus hanya berlaku jika tingkatan belum dipakai oleh data Kelas maupun Mapel.",
        ],
        features: [
            {
                name: "Proteksi Hapus Otomatis",
                detail: "Mencegah penghapusan tingkatan yang masih memiliki kelas aktif agar data siswa tidak rusak.",
            },
            {
                name: "Impor Massal",
                detail: "Mendukung impor daftar tingkatan lewat template Excel.",
            },
        ],
        tips: [
            "Data Tingkatan cukup dibuat sekali saat persiapan awal sistem.",
        ],
    },
    {
        key: "admin.kelas",
        role: "admin",
        routeName: "admin.kelas.index",
        patterns: ["admin.kelas.*"],
        category: "Data Master",
        title: "Kelas",
        shortSummary:
            "Mengelola daftar rombongan belajar (misal: X PPLG 1, XI DKV 2) beserta tingkatannya.",
        steps: [
            "Klik 'Tambah Kelas', ketik nama kelas, lalu pilih Tingkatannya.",
            "Gunakan tombol Impor jika ingin memasukkan seluruh daftar kelas sekaligus dari Excel.",
            "Klik Edit untuk memperbarui nama kelas atau tingkatan.",
        ],
        features: [
            {
                name: "Pengelompokan per Tingkatan",
                detail: "Memudahkan pemantauan progres dan laporan evaluasi per kelas.",
            },
            {
                name: "Proteksi Integritas Data",
                detail: "Kelas yang masih berisi siswa atau penugasan mengajar tidak dapat dihapus sembarangan.",
            },
        ],
        tips: [
            "Pastikan penulisan nama kelas konsisten karena akan dipakai sebagai rujukan saat impor Excel data Siswa dan Penugasan Mengajar.",
        ],
    },
    {
        key: "admin.subject-categories",
        role: "admin",
        routeName: "admin.subject-categories.index",
        patterns: ["admin.subject-categories.*"],
        category: "Data Master",
        title: "Kategori Mata Pelajaran",
        shortSummary:
            "Mengelompokkan mata pelajaran ke dalam rumpun (misal: Keagamaan, Umum, Produktif/Kejuruan) untuk keperluan laporan analitik.",
        steps: [
            "Klik 'Tambah Kategori' untuk membuat rumpun mata pelajaran baru.",
            "Gunakan tombol Edit untuk mengubah nama rumpun.",
            "Setelah kategori dibuat, lanjutkan mengisi daftar pelajaran di menu 'Mata Pelajaran'.",
        ],
        features: [
            {
                name: "Dasar Analitik per Kategori",
                detail: "Memungkinkan admin membandingkan rata-rata skor pembelajaran antar rumpun mapel (misal Keagamaan vs Produktif).",
            },
        ],
        tips: [
            "Gunakan nama kategori yang singkat dan jelas agar rapi saat dicetak pada laporan PDF.",
        ],
    },
    {
        key: "admin.subjects",
        role: "admin",
        routeName: "admin.subjects.index",
        patterns: ["admin.subjects.*"],
        category: "Data Master",
        title: "Mata Pelajaran",
        shortSummary:
            "Mengelola seluruh daftar mata pelajaran yang diajarkan di madrasah beserta kategorinya.",
        steps: [
            "Klik 'Tambah Mata Pelajaran', masukkan nama mapel, lalu pilih Kategori Mapel-nya.",
            "Untuk memasukkan banyak mapel sekaligus, klik 'Impor' dan unggah file sesuai template.",
            "Gunakan pencarian untuk menemukan mata pelajaran tertentu dengan cepat.",
        ],
        features: [
            {
                name: "CRUD & Pencarian Mapel",
                detail: "Menambah, mengubah, menghapus, dan mencari daftar mata pelajaran.",
            },
            {
                name: "Impor Excel Mapel",
                detail: "Mendukung input massal dengan pencocokan kategori otomatis.",
            },
        ],
        tips: [
            "Pastikan nama Kategori di file Excel persis sama dengan yang terdaftar di menu 'Kategori Mapel' saat melakukan impor.",
        ],
    },
    {
        key: "admin.teachers",
        role: "admin",
        routeName: "admin.teachers.index",
        patterns: ["admin.teachers.*"],
        category: "Data Master",
        title: "Data Guru",
        shortSummary:
            "Mengelola profil guru (asatidz) sekaligus membuat akun login portal guru secara otomatis.",
        steps: [
            "Klik 'Tambah Guru', lalu isi Nama Lengkap, NIP, dan Email login guru.",
            "Sistem otomatis membuat akun login guru dengan kata sandi awal sama dengan NIP.",
            "Untuk menambah banyak guru sekaligus, gunakan tombol 'Impor' dengan file Excel.",
            "Bagikan email dan kata sandi awal kepada guru, lalu sarankan mereka mengganti sandi di menu Profil.",
        ],
        features: [
            {
                name: "Pembuatan Akun Login Otomatis",
                detail: "Setiap guru baru otomatis memiliki akses masuk ke Portal Guru menggunakan email terdaftar dan password awal NIP.",
            },
            {
                name: "Pencarian Nama / NIP",
                detail: "Memudahkan pencarian data guru tertentu secara cepat.",
            },
            {
                name: "Impor Massal Anti-Duplikat",
                detail: "Baris dengan NIP atau email yang sudah terdaftar otomatis dilewati dengan aman.",
            },
        ],
        tips: [
            "Karena registrasi publik dinonaktifkan, seluruh akun guru hanya dibuat melalui menu ini oleh Admin.",
        ],
    },
    {
        key: "admin.students",
        role: "admin",
        routeName: "admin.students.index",
        patterns: ["admin.students.*"],
        category: "Data Master",
        title: "Data Siswa",
        shortSummary:
            "Mengelola data siswa per kelas sekaligus membuat akun login responden evaluasi secara otomatis.",
        steps: [
            "Klik 'Tambah Siswa', isi Nama, NIS, Email, dan pilih Kelas siswa.",
            "Sistem otomatis membuat akun login siswa dengan kata sandi awal sama dengan NIS (huruf kecil).",
            "Gunakan fitur 'Impor' untuk mendaftarkan ratusan siswa sekaligus dari spreadsheet per kelas.",
            "Gunakan filter Kelas dan kotak pencarian untuk memeriksa daftar siswa tertentu.",
        ],
        features: [
            {
                name: "Akun Siswa Otomatis",
                detail: "Siswa langsung dapat login di halaman masuk menggunakan email terdaftar dan password awal NIS.",
            },
            {
                name: "Filter Kelas & Pencarian",
                detail: "Menyaring daftar siswa berdasarkan rombel kelas, nama, atau NIS.",
            },
            {
                name: "Impor Massal Siswa",
                detail: "Memasukkan seluruh rombel siswa sekali unggah tanpa membuat akun manual satu per satu.",
            },
        ],
        tips: [
            "Pastikan setiap siswa sudah ditempatkan di Kelas yang benar agar daftar guru pengajar muncul otomatis saat siswa login.",
        ],
    },
    {
        key: "admin.analytics",
        role: "admin",
        routeName: "admin.analytics.index",
        patterns: ["admin.analytics.*"],
        category: "Analitik & Laporan",
        title: "Analitik Multi-Dimensi",
        shortSummary:
            "Menganalisis skor evaluasi secara mendalam dari 6 sudut pandang: Guru, Kelas, Mata Pelajaran, Kategori, Tahun Akademik, dan Semester.",
        steps: [
            "Pilih dimensi pengelompokan pada menu 'Kelompokkan Berdasarkan' (misal: Guru, Kelas, atau Mapel).",
            "Gunakan filter Tahun Akademik, Semester, Kelas, atau Kategori untuk mempersempit analisis.",
            "Klik tombol Detail pada salah satu baris entitas untuk melihat grafik sebaran pilihan jawaban 1–5 per pertanyaan.",
        ],
        features: [
            {
                name: "6 Dimensi Pengelompokan",
                detail: "Bisa melihat rata-rata skor tertinggi, terendah, dan jumlah respons per Guru, Kelas, Mapel, Kategori, Tahun, atau Semester.",
            },
            {
                name: "Halaman Detail & Grafik Kuesioner",
                detail: "Menampilkan tingkat respons dinamis serta grafik batang distribusi skor STS–SS untuk setiap butir pertanyaan.",
            },
            {
                name: "Pencarian Cepat",
                detail: "Menemukan nama guru, kelas, atau mata pelajaran tertentu di tabel analitik.",
            },
        ],
        tips: [
            "Gunakan tampilan Detail untuk menemukan indikator pertanyaan mana yang nilainya paling rendah agar program perbaikan lebih tepat sasaran.",
        ],
    },
    {
        key: "admin.teacher-rankings",
        role: "admin",
        routeName: "admin.teacher-rankings.index",
        patterns: ["admin.teacher-rankings.*"],
        category: "Analitik & Laporan",
        title: "Peringkat Guru",
        shortSummary:
            "Melihat urutan peringkat kinerja guru berdasarkan 7 jenis klasemen (tertinggi, terendah, responden terbanyak, per mapel, kelas, dll.).",
        steps: [
            "Pilih Jenis Peringkat yang ingin dilihat (misal: Skor Tertinggi, Skor Terendah, atau Per Kategori Mapel).",
            "Sesuaikan filter Tahun Akademik, Semester, Kelas, atau Mata Pelajaran.",
            "Gunakan daftar urutan untuk bahan apresiasi guru terbaik maupun penentuan prioritas pembinaan.",
        ],
        features: [
            {
                name: "7 Tipe Peringkat",
                detail: "Menyediakan sudut pandang menyeluruh agar penilaian adil dan kontekstual.",
            },
            {
                name: "Filter Dinamis",
                detail: "Menyaring peringkat berdasarkan periode maupun kelas tertentu.",
            },
        ],
        tips: [
            "Perhatikan kolom 'Total Respons' di samping skor rata-rata untuk memastikan jumlah sampel responden sudah memadai.",
        ],
    },
    {
        key: "admin.reports",
        role: "admin",
        routeName: "admin.reports.teacher",
        patterns: ["admin.reports.*"],
        category: "Analitik & Laporan",
        title: "Laporan Evaluasi Resmi",
        shortSummary:
            "Menyusun dan mengunduh dokumen laporan evaluasi siap cetak (PDF) berdasarkan Guru, Kelas, Mapel, Kategori, atau Periode.",
        steps: [
            "Pilih jenis laporan yang dibutuhkan (Laporan Guru, Laporan Kelas, Mapel, Kategori, atau Periode).",
            "Atur filter Tahun Akademik, Semester, atau Periode Evaluasi sesuai kebutuhan rapat/akreditasi.",
            "Periksa pratinjau tabel di layar, lalu klik tombol 'Unduh PDF' untuk menyimpan dokumen siap cetak.",
        ],
        features: [
            {
                name: "5 Format Laporan Terstruktur",
                detail: "Mencakup rekapitulasi Guru, Kelas, Mata Pelajaran, Kategori Mapel, dan Periode Evaluasi.",
            },
            {
                name: "Unduh PDF Resmi",
                detail: "Menghasilkan dokumen PDF lengkap dengan kop MAKN Ende, ringkasan statistik, dan waktu cetak.",
            },
        ],
        tips: [
            "Semua aktivitas pengunduhan laporan PDF tercatat otomatis di Log Audit sistem.",
        ],
    },
    {
        key: "admin.exports",
        role: "admin",
        routeName: "admin.exports.index",
        patterns: ["admin.exports.*"],
        category: "Analitik & Laporan",
        title: "Ekspor Data (Excel & PDF)",
        shortSummary:
            "Mengunduh arsip data mentah maupun laporan ringkas dalam format Excel (.xlsx) dan PDF untuk 6 modul utama.",
        steps: [
            "Opsional: isi filter 'Tanggal Mulai' dan 'Tanggal Selesai' jika hanya ingin mengekspor data pada rentang tanggal tertentu.",
            "Pilih kartu modul yang diinginkan (Guru, Siswa, Kelas, Mata Pelajaran, Penugasan, atau Hasil Evaluasi).",
            "Klik tombol 'Excel' untuk file yang bisa diolah lagi di Microsoft Excel, atau 'PDF' untuk dokumen siap cetak.",
        ],
        features: [
            {
                name: "12 Pilihan Unduhan (6 Excel + 6 PDF)",
                detail: "Mencakup Data Guru, Data Siswa, Data Kelas, Mata Pelajaran, Penugasan Mengajar, dan Hasil Evaluasi.",
            },
            {
                name: "Filter Rentang Tanggal",
                detail: "Menyaring data ekspor berdasarkan tanggal pembuatan atau tanggal pengiriman evaluasi.",
            },
            {
                name: "Proteksi Anonim & Keamanan Excel",
                detail: "Jika periode bersifat anonim, kolom nama siswa otomatis tertulis 'Anonim' pada file ekspor hasil evaluasi.",
            },
        ],
        tips: [
            "Kosongkan kedua kolom tanggal jika ingin mengunduh seluruh data yang tersimpan.",
        ],
    },
    {
        key: "admin.imports",
        role: "admin",
        routeName: "admin.imports.show",
        patterns: ["admin.imports.*"],
        category: "Data Master",
        title: "Impor Data Massal",
        shortSummary:
            "Memasukkan banyak data sekaligus dari file Excel (.xlsx / .xls) atau CSV menggunakan template resmi sistem.",
        steps: [
            "Klik tombol 'Unduh Template' terlebih dahulu agar nama kolom persis sesuai aturan sistem.",
            "Isi data Anda di file template tersebut tanpa mengubah baris judul (header) di baris pertama.",
            "Unggah kembali file (maksimal 5 MB), lalu klik 'Mulai Impor'.",
            "Periksa pesan ringkasan berapa baris yang berhasil masuk dan berapa baris duplikat yang dilewati.",
        ],
        features: [
            {
                name: "Template Excel Otomatis",
                detail: "Menyediakan contoh format kolom yang benar untuk setiap jenis data.",
            },
            {
                name: "Validasi & Anti-Duplikat",
                detail: "Baris kosong diabaikan otomatis dan data yang sudah ada dilewati tanpa merusak data lain.",
            },
        ],
        tips: [
            "Urutan impor yang disarankan: Tahun Akademik → Semester → Tingkatan → Kelas → Kategori Mapel → Mapel → Guru → Siswa → Penugasan.",
        ],
    },
    {
        key: "admin.notifications",
        role: "admin",
        routeName: "admin.notifications.index",
        patterns: ["admin.notifications.*"],
        category: "Sistem",
        title: "Notifikasi Sistem",
        shortSummary:
            "Pusat pemberitahuan otomatis mengenai periode baru, tenggat waktu evaluasi, dan evaluasi yang selesai dikirim.",
        steps: [
            "Gunakan filter 'Belum Dibaca' untuk fokus pada pemberitahuan terbaru yang belum diperiksa.",
            "Klik 'Tandai Dibaca' pada item tertentu atau klik 'Tandai Semua Dibaca' untuk merapikan daftar.",
            "Gunakan tombol Hapus jika pemberitahuan lama sudah tidak diperlukan.",
        ],
        features: [
            {
                name: "Filter Status Baca",
                detail: "Memisahkan notifikasi yang belum dibaca dan sudah dibaca.",
            },
            {
                name: "Lonceng Notifikasi Real-time",
                detail: "Menampilkan angka jumlah notifikasi belum dibaca di pojok kanan atas header Admin.",
            },
        ],
        tips: [
            "Pada periode anonim, notifikasi evaluasi selesai tetap menjaga kerahasiaan nama siswa.",
        ],
    },
    {
        key: "admin.audit-logs",
        role: "admin",
        routeName: "admin.audit-logs.index",
        patterns: ["admin.audit-logs.*"],
        category: "Sistem",
        title: "Log Audit Aktivitas",
        shortSummary:
            "Catatan keamanan otomatis seluruh aktivitas penting di sistem: login, logout, tambah, ubah, hapus, ekspor, dan impor.",
        steps: [
            "Gunakan filter Jenis Aksi (Login, Tambah, Ubah, Hapus, Ekspor, Impor) untuk melacak kejadian tertentu.",
            "Isi rentang Tanggal Dari / Sampai atau cari nama pengguna untuk mempersempit riwayat.",
            "Periksa kolom Waktu, Pengguna, Aksi, dan Keterangan untuk keperluan pengawasan dan akuntabilitas.",
        ],
        features: [
            {
                name: "Rekam Jejak Otomatis",
                detail: "Setiap perubahan data dan unduhan laporan dicatat otomatis beserta alamat IP dan waktunya.",
            },
            {
                name: "Filter Multi-Kriteria",
                detail: "Mendukung filter berdasarkan aksi, tanggal awal/akhir, dan kata kunci aktivitas.",
            },
        ],
        tips: [
            "Log Audit bersifat baca-saja (tidak dapat diedit) demi menjaga integritas pelaporan penjaminan mutu.",
        ],
    },

    // =========================================================================
    // TEACHER (GURU) GUIDES
    // =========================================================================
    {
        key: "teacher.dashboard",
        role: "teacher",
        routeName: "teacher.dashboard",
        patterns: ["teacher.dashboard"],
        category: "Utama",
        title: "Beranda Guru",
        shortSummary:
            "Menampilkan ringkasan cepat jumlah siswa yang telah menilai Anda dan rata-rata skor pembelajaran pada periode aktif.",
        steps: [
            "Lihat kartu 'Total Evaluasi' untuk mengetahui berapa banyak siswa yang sudah mengirim penilaian pada periode aktif.",
            "Lihat kartu 'Rerata Skor' untuk mengetahui nilai rata-rata Anda (skala 1 sampai 5).",
            "Klik tombol 'Lihat Detail Hasil Evaluasi' untuk membuka rincian skor di setiap butir pertanyaan.",
        ],
        features: [
            {
                name: "Ringkasan Total Responden",
                detail: "Menghitung hanya evaluasi yang sudah resmi dikirim (submitted) oleh siswa pada periode berjalan.",
            },
            {
                name: "Rerata Skor Keseluruhan",
                detail: "Nilai rata-rata gabungan dari seluruh pertanyaan kuesioner (skala 1–5).",
            },
            {
                name: "Akses Cepat ke Detail Hasil",
                detail: "Tombol langsung menuju halaman rincian evaluasi per indikator pertanyaan dan arsip semester sebelumnya.",
            },
        ],
        tips: [
            "Hasil evaluasi hanya menampilkan data milik Anda sendiri dan identitas siswa penilai selalu dirahasiakan.",
        ],
    },
    {
        key: "teacher.evaluation-results",
        role: "teacher",
        routeName: "teacher.evaluation-results.index",
        patterns: ["teacher.evaluation-results.*"],
        category: "Evaluasi",
        title: "Hasil Evaluasi Saya",
        shortSummary:
            "Menampilkan rincian nilai rata-rata Anda pada setiap butir pertanyaan kuesioner beserta filter riwayat antar-semester.",
        steps: [
            "Pilih Tahun Akademik dan Semester di bagian filter atas jika ingin membandingkan hasil dengan semester sebelumnya.",
            "Periksa skor rata-rata keseluruhan dan total responden di kartu ringkasan atas.",
            "Baca tabel rincian per butir pertanyaan untuk mengetahui aspek mengajar yang sudah unggul dan yang masih bisa ditingkatkan.",
        ],
        features: [
            {
                name: "Filter Tahun Akademik & Semester",
                detail: "Memungkinkan guru memantau perkembangan skor mengajar dari semester ke semester.",
            },
            {
                name: "Rincian Skor per Pertanyaan",
                detail: "Menampilkan nilai rata-rata dan jumlah jawaban siswa pada masing-masing pernyataan kuesioner.",
            },
            {
                name: "Privasi Terjamin",
                detail: "Tidak menampilkan nama siswa penilai; hanya menyajikan agregasi angka yang objektif.",
            },
        ],
        tips: [
            "Jika skor masih 0, kemungkinan periode evaluasi baru dibuka atau belum ada siswa yang mengirim penilaian pada semester terpilih.",
        ],
    },

    // =========================================================================
    // STUDENT (SISWA) GUIDES
    // =========================================================================
    {
        key: "student.dashboard",
        role: "student",
        routeName: "student.dashboard",
        patterns: ["student.dashboard"],
        category: "Menu Siswa",
        title: "Beranda Evaluasi Siswa",
        shortSummary:
            "Menampilkan daftar seluruh guru yang mengajar di kelas Anda pada periode aktif, progres pengisian, serta tombol untuk mulai menilai.",
        steps: [
            "Perhatikan kotak Progres Pengisian di bagian atas untuk melihat berapa guru yang sudah selesai Anda nilai.",
            "Gunakan tab filter (Semua / Belum Mulai / Draft / Selesai) atau kolom pencarian untuk menemukan guru tertentu.",
            "Klik tombol hijau 'Isi Evaluasi' pada kartu guru yang berstatus Belum Mulai, atau 'Lanjutkan Draft' jika sebelumnya baru disimpan sementara.",
            "Ulangi hingga seluruh guru di kelas Anda berstatus 'Terkirim' (progres 100%).",
        ],
        features: [
            {
                name: "Bar Progres Pengisian",
                detail: "Menunjukkan jumlah guru yang sudah selesai dievaluasi dibandingkan total guru pengajar di kelas Anda.",
            },
            {
                name: "Tab Filter Status & Pencarian",
                detail: "Memudahkan Anda menyaring guru yang belum dinilai atau mencari berdasarkan nama guru/mata pelajaran.",
            },
            {
                name: "Jaminan Mode Anonim",
                detail: "Saat indikator 'Anonim' aktif, nama Anda otomatis dirahasiakan agar Anda dapat menilai dengan jujur dan tenang.",
            },
            {
                name: "Status Kartu Guru",
                detail: "Belum (belum dikerjakan), Draft (sudah sebagian diisi, bisa dilanjutkan), dan Terkirim (sudah final).",
            },
        ],
        tips: [
            "Jika daftar guru kosong, segera laporkan ke wali kelas atau admin madrasah agar penugasan kelas Anda dicek.",
        ],
    },
    {
        key: "student.evaluations",
        role: "student",
        routeName: "student.dashboard",
        patterns: ["student.evaluations.*"],
        category: "Menu Siswa",
        title: "Formulir Evaluasi Guru",
        shortSummary:
            "Halaman pengisian kuesioner penilaian pembelajaran guru dengan skala 1 sampai 5, dilengkapi fitur Simpan Draft dan Kirim Final.",
        steps: [
            "Baca setiap pernyataan dengan saksama, lalu pilih angka 1 sampai 5 yang paling menggambarkan pengalaman belajar Anda.",
            "Pantau indikator progres di bagian atas untuk memastikan seluruh pertanyaan sudah terjawab.",
            "Jika belum sempat menyelesaikan semuanya, klik 'Simpan Draft' — jawaban tersimpan aman dan bisa dilanjutkan nanti.",
            "Jika semua pertanyaan sudah dijawab, klik tombol hijau 'Kirim Evaluasi' dan konfirmasi pengiriman.",
        ],
        features: [
            {
                name: "Skala Penilaian 1 – 5",
                detail: "1 = Sangat Tidak Setuju, 2 = Tidak Setuju, 3 = Netral, 4 = Setuju, 5 = Sangat Setuju.",
            },
            {
                name: "Indikator Progres Jawaban",
                detail: "Menghitung otomatis berapa pertanyaan yang sudah Anda pilih agar tidak ada yang terlewat.",
            },
            {
                name: "Simpan Draft (Sementara)",
                detail: "Menyimpan pilihan sementara tanpa mengunci formulir. Masih bisa diubah kapan saja sebelum dikirim.",
            },
            {
                name: "Kirim Evaluasi (Final)",
                detail: "Mengirim seluruh jawaban secara resmi ke sistem. Setelah terkirim, jawaban tidak dapat diubah lagi.",
            },
        ],
        tips: [
            "Semua pertanyaan wajib diisi sebelum klik 'Kirim Evaluasi'. Berikan penilaian yang objektif dan sopan demi kebaikan pembelajaran bersama.",
        ],
    },

    // =========================================================================
    // SHARED PROFILE GUIDE
    // =========================================================================
    {
        key: "profile.edit",
        role: "all",
        routeName: "profile.edit",
        patterns: ["profile.*"],
        category: "Akun",
        title: "Profil & Kata Sandi",
        shortSummary:
            "Mengatur informasi nama, alamat email, serta mengganti kata sandi akun Anda agar lebih aman.",
        steps: [
            "Pada bagian Informasi Profil, perbarui nama atau email jika diperlukan lalu klik Simpan.",
            "Pada bagian Perbarui Kata Sandi, masukkan kata sandi lama Anda lalu ketik kata sandi baru sebanyak dua kali.",
            "Klik Simpan agar perubahan kata sandi langsung aktif pada sesi masuk berikutnya.",
        ],
        features: [
            {
                name: "Ubah Informasi Profil",
                detail: "Memperbarui nama tampilan dan alamat email login akun Anda.",
            },
            {
                name: "Ganti Kata Sandi",
                detail: "Sangat disarankan bagi siswa dan guru yang masih memakai sandi bawaan (NIS/NIP) agar segera menggantinya.",
            },
        ],
        tips: [
            "Gunakan kata sandi minimal 8 karakter yang mudah Anda ingat tetapi sulit ditebak orang lain.",
        ],
    },
];

/**
 * Cari panduan yang paling cocok dengan route yang sedang aktif saat ini.
 */
export function resolveActiveGuide(role) {
    const currentRouteFn =
        typeof route === "function" ? route() : null;

    if (currentRouteFn && typeof currentRouteFn.current === "function") {
        for (const guide of MENU_GUIDES) {
            if (guide.role !== "all" && guide.role !== role) {
                continue;
            }
            const matched = guide.patterns.some((pattern) =>
                currentRouteFn.current(pattern),
            );
            if (matched) {
                return guide;
            }
        }
    }

    // Fallback aman ke beranda sesuai role
    return (
        MENU_GUIDES.find(
            (g) => g.role === role && g.key.endsWith(".dashboard"),
        ) || MENU_GUIDES[0]
    );
}

/**
 * Ambil seluruh daftar panduan menu untuk role yang sedang login.
 */
export function getGuidesForRole(role) {
    return MENU_GUIDES.filter(
        (guide) => guide.role === role || guide.role === "all",
    );
}
