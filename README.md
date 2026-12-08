# Sistem Informasi Evaluasi Pembelajaran — MAKN Ende

Platform penjaminan mutu pembelajaran resmi **Madrasah Aliyah Kejuruan Negeri (MAKN) Ende** berbasis **Laravel 13**, **Inertia.js v2**, **React 18**, **Tailwind CSS v4**, dan **MySQL/MariaDB**.

Dirancang dengan tiga ruang kerja terpisah (**Administrator**, **Guru/Asatidz**, dan **Siswa**), proteksi anonimitas berlapis, kuesioner interaktif skala Likert 1–5 berbentuk lingkaran ekspresi bergradasi warna, analitik 6 dimensi, impor massal Excel 2-sheet, laporan PDF berkop surat dual-logo resmi MAKN Ende, serta panduan fitur terintegrasi pada setiap menu.

---

## Pratinjau Visual Online (Demo Client)

Ingin melihat tampilan dan alur interaksi langsung tanpa instalasi lokal? Buka tautan pratinjau visual berikut (di-host melalui Vercel dari branch [`vercel-preview`](https://github.com/hananchaliq/evaluasi-madrasah/tree/vercel-preview)):

- **Live Demo URL:** **https://evaluasi-madrasah-preview.vercel.app**
- **Akun Login Demo:** `admin@maknende.sch.id` / `guru@maknende.sch.id` / `siswa@maknende.sch.id` *(kata sandi: `password123`, atau gunakan tombol **Akun Pratinjau Cepat 1-Klik** di pojok kanan bawah halaman login)*

> **Catatan:** Versi online di Vercel khusus untuk **pratinjau visual dan simulasi login** (aksi simpan/ubah/hapus data master dan ekspor file dinonaktifkan). Untuk operasional lengkap dengan database MySQL, ikuti panduan instalasi penuh di bawah ini dari branch **`main`**.

---

## Ringkasan Fitur Utama

- **Halaman Awal Promosi Interaktif**: Visual parallax halus, simulasi kuesioner Likert 1–5 live, switcher analitik, pratinjau 3 portal, FAQ, serta **Light & Dark Mode** (tanpa pendaftaran akun publik demi validitas responden).
- **Portal Siswa**: Daftar guru pengajar sesuai kelas, formulir evaluasi interaktif skala 1–5 (lingkaran ekspresi merah → oranye → abu-abu → hijau lembut → hijau terang), fitur **Simpan Draft**, dan jaminan **Mode Anonim**.
- **Portal Guru (Asatidz)**: Ringkasan rerata skor periode aktif, rincian skor per indikator pertanyaan, filter lintas tahun akademik & semester, dan isolasi data ketat per guru.
- **Panel Administrator**:
  - Manajemen penuh **Data Master** (Tahun Akademik, Semester, Tingkatan, Kelas, Kategori Mapel, Mata Pelajaran, Guru, Siswa, Penugasan Mengajar, Pertanyaan, Periode Evaluasi).
  - **Pemantauan Evaluasi Real-Time** per kelas (mode *Terkirim* & *Draft*) beserta detail sebaran jawaban per guru.
  - **Analitik 6 Dimensi** & **Peringkat Guru** (7 kategori).
  - **11 Template Impor Excel 2-Sheet** (`Data Import` + `Panduan & Contoh`, format teks otomatis NIP/NIS, dropdown validasi) & **6 Ekspor Excel Berformula Dinamis**.
  - **7 Template Laporan PDF Berkop Resmi** dual-logo MAKN Ende lengkap dengan blok tanda tangan Kepala Madrasah.
  - **Log Audit** & **Notifikasi Sistem** + **Panduan Fitur Kontekstual di 25 Menu**.

---

## Prasyarat Sistem (Requirements)

Pastikan server lokal (Laragon / XAMPP / Herd) atau VPS produksi sudah memiliki:

| Komponen | Versi Minimum | Keterangan |
| :--- | :--- | :--- |
| **PHP** | `8.3+` | Wajib ekstensi: `pdo_mysql`, `mbstring`, `xml`, `gd`, `zip`, `bcmath`, `fileinfo`, `openssl`, `tokenizer`, `ctype` |
| **Composer** | `2.6+` | Manajemen dependensi PHP / Laravel |
| **Node.js** | `20.x+` | Untuk kompilasi aset frontend Vite + React |
| **PNPM** *(atau NPM)* | `9.x+` | Disarankan menggunakan `pnpm` (bisa juga `npm`) |
| **Database** | MySQL `8.0+` / MariaDB `10.6+` | Database utama aplikasi |
| **Git** | `2.30+` | Untuk mengunduh (clone) repositori |

> **Tips untuk Windows:** Cara paling cepat dan stabil adalah menggunakan **[Laragon](https://laragon.org/)** dengan PHP 8.3 + MySQL aktif.

---

## Panduan Instalasi Lengkap (Lokal / Laragon / XAMPP)

Ikuti langkah-langkah berikut secara berurutan dari awal sampai aplikasi siap dipakai:

### 1. Clone Repositori dari GitHub

```bash
git clone https://github.com/hananchaliq/evaluasi-madrasah.git
cd evaluasi-madrasah
```

### 2. Install Dependensi Backend (PHP) & Frontend (React)

```bash
# Install paket PHP (Laravel, DomPDF, Maatwebsite Excel, Ziggy, dll.)
composer install

# Install paket Frontend (pilih salah satu: pnpm direkomendasikan)
pnpm install
# atau jika memakai npm:
# npm install
```

### 3. Salin dan Konfigurasi File `.env`

```bash
# Linux / macOS / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Lalu buat kunci enkripsi aplikasi:

```bash
php artisan key:generate
```

Buka file `.env` menggunakan editor teks (VS Code / Notepad++) lalu sesuaikan bagian aplikasi dan database MySQL berikut:

```env
APP_NAME="Evaluasi Pembelajaran MAKN Ende"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

APP_LOCALE=id
APP_FALLBACK_LOCALE=id

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=evaluasi_pembelajaran_madrasah
DB_USERNAME=root
DB_PASSWORD=

SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database
```

> Sesuaikan `DB_USERNAME` dan `DB_PASSWORD` dengan akun MySQL di komputer/server Anda (di Laragon/XAMPP default biasanya `root` dengan password kosong).

### 4. Buat Database MySQL

Buat database kosong bernama `evaluasi_pembelajaran_madrasah` melalui **phpMyAdmin**, **HeidiSQL**, atau terminal MySQL:

```sql
CREATE DATABASE evaluasi_pembelajaran_madrasah
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### 5. Jalankan Migrasi Tabel & Seeder Akun Default

```bash
php artisan migrate --seed
```

Perintah ini akan membuat seluruh tabel database beserta **3 akun default siap uji** (1 Admin, 1 Guru, 1 Siswa) tanpa data dummy lainnya, sehingga database bersih dan siap diisi data resmi madrasah.

### 6. Build Aset Frontend (Production Bundle)

```bash
# Jika memakai pnpm:
pnpm run build

# atau jika memakai npm:
# npm run build
```

### 7. Jalankan Aplikasi

```bash
php artisan serve
```

Buka browser dan akses: **`http://127.0.0.1:8000`**

*(Jika menggunakan Laragon Virtual Host, cukup klik **Start All** dan buka `http://evaluasi-madrasah.test` sesuai nama folder di `www/`.)*

---

## Akun Default Pengujian (Hasil Seeder)

Setelah menjalankan `php artisan migrate --seed`, tersedia 3 akun default (1 per peran):

| Peran | Nama Default | Email | Kata Sandi Default |
| :--- | :--- | :--- | :--- |
| **Administrator** | `Administrator MAKN Ende` | `admin@maknende.sch.id` | `password123` |
| **Guru (Asatidz)** | `Guru Default MAKN Ende` | `guru@maknende.sch.id` | `password123` |
| **Siswa** | `Siswa Default MAKN Ende` | `siswa@maknende.sch.id` | `password123` |

> **Penting untuk Keamanan Produksi:** Segera ubah kata sandi ketiga akun default di atas melalui menu **Profil & Kata Sandi** setelah proses instalasi selesai, dan hapus akun contoh Guru/Siswa jika data resmi madrasah sudah diimpor.

---

## Urutan Setup Data Awal oleh Administrator

Agar proses evaluasi berjalan mulus dari database kosong, input data melalui **Panel Admin** mengikuti urutan ketergantungan berikut (seluruh menu sudah dilengkapi tombol **Impor Excel** beserta template 2-sheet dan tombol **? Panduan**):

1. **Data Master → Tahun Akademik** *(buat & tandai 1 tahun aktif, misal `2026/2027`)*
2. **Data Master → Semester** *(buat `Ganjil` / `Genap` & tandai 1 aktif)*
3. **Data Master → Tingkatan** *(misal `X`, `XI`, `XII`)*
4. **Data Master → Kelas** *(misal `X PPLG 1`, `XI DKV 1`, dst.)*
5. **Data Master → Kategori Mapel** *(misal `Umum`, `Keagamaan`, `Kejuruan`)*
6. **Data Master → Mata Pelajaran** *(hubungkan ke kategori mapel)*
7. **Data Master → Guru** *(input manual atau impor massal template Excel — otomatis membuat akun login guru)*
8. **Data Master → Siswa** *(input manual atau impor massal template Excel — otomatis membuat akun login siswa & menghubungkan ke kelas)*
9. **Evaluasi → Penugasan Mengajar** *(pasangkan Guru + Mapel + Kelas + Tahun Akademik + Semester)*
10. **Evaluasi → Pertanyaan Evaluasi** *(susun butir pernyataan kuesioner skala 1–5 yang aktif)*
11. **Evaluasi → Periode Evaluasi** *(buat jadwal pelaksanaan, aktifkan **Mode Anonim**, lalu buka periode agar muncul di Portal Siswa)*

---

## Panduan Deploy ke Server Produksi (VPS / Shared Hosting)

Saat menaikkan aplikasi ke server produksi (Nginx/Apache + PHP 8.3-FPM + MySQL):

1. Arahkan **Document Root** web server ke folder **`public/`** (bukan root project).
2. Atur `.env` untuk mode produksi:
   ```env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://evaluasi.domain-madrasah.sch.id
   ```
3. Install dependensi tanpa paket dev & build aset:
   ```bash
   composer install --no-dev --optimize-autoloader
   pnpm install --frozen-lockfile && pnpm run build
   ```
4. Pastikan izin tulis folder penyimpanan aktif (Linux):
   ```bash
   chmod -R 775 storage bootstrap/cache
   ```
5. Jalankan migrasi & aktifkan cache optimasi Laravel:
   ```bash
   php artisan migrate --force
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

---

## Menjalankan Pengujian Otomatis (PHPUnit)

Aplikasi dilengkapi **73 pengujian otomatis** (otentikasi, hak akses role, alur evaluasi anonim, impor/ekspor Excel & PDF, analitik, dan guard database):

```bash
# Pastikan config tidak sedang di-cache sebelum menjalankan test
php artisan config:clear
php vendor/bin/phpunit
```

> **Catatan Keamanan Tes:** `tests/TestCase.php` dilengkapi proteksi keras yang hanya mengizinkan pengujian berjalan di SQLite `:memory:` dan otomatis menolak jika `bootstrap/cache/config.php` aktif, sehingga data MySQL produksi tidak akan pernah terhapus oleh test suite.

---

## Troubleshooting Umum

- **Halaman blank atau CSS tidak termuat:** Pastikan Anda sudah menjalankan `pnpm run build` (atau `npm run build`) dan folder `public/build/` terisi.
- **Error `SQLSTATE[HY000] [1049] Unknown database`:** Pastikan database `evaluasi_pembelajaran_madrasah` sudah dibuat di MySQL dan nama di `.env` sama persis.
- **Error saat Ekspor PDF / Impor Excel:** Pastikan ekstensi PHP `gd`, `zip`, `xml`, dan `mbstring` sudah aktif di `php.ini`.
- **Perubahan `.env` tidak berefek:** Jalankan `php artisan config:clear && php artisan cache:clear`.
- **Ingin reset ulang database bersih ke 3 akun default:** Jalankan `php artisan migrate:fresh --seed` *(peringatan: menghapus seluruh data lama)*.

---

## Lisensi & Institusi

Dikembangkan untuk **Madrasah Aliyah Kejuruan Negeri (MAKN) Ende — Kementerian Agama Republik Indonesia**.
