<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Subject;
use App\Models\SubjectCategory;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class SubjectsImport implements ToCollection, WithHeadingRow, WithValidation, SkipsEmptyRows
{
   use TracksImportStats;

   public function prepareForValidation(array $data, int $index): array
   {
      return ImportSupport::stringifyFields($data, ['nama_mapel', 'kategori']);
   }

   /**
    * Menggunakan ToCollection agar proses bisa dibungkus dalam Database Transaction.
    */
   public function collection(Collection $rows)
   {
      foreach ($rows as $index => $row) {
         // Baris excel dihitung dari 2 karena baris 1 adalah heading
         $rowNumber = $index + 2;

         // 1. Skip jika baris benar-benar kosong
         if (!isset($row['nama_mapel']) && !isset($row['kategori'])) {
            continue;
         }

         if (empty(array_filter($row->toArray(), fn ($v) => trim((string) $v) !== ''))) {
            continue;
         }

         // 2. Normalisasi data input dengan aman
         $namaMapel = isset($row['nama_mapel']) ? trim((string) $row['nama_mapel']) : null;
         $namaKategori = isset($row['kategori']) ? trim((string) $row['kategori']) : null;

         // Jika kolom kritikal kosong setelah ditrim, skip
         if (empty($namaMapel) || empty($namaKategori)) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Nama Mapel atau Kategori ada yang kosong.";
            continue;
         }

         // 3. Cek Relasi: Cari ID Kategori berdasarkan nama di tabel subject_categories
         $category = SubjectCategory::where('nama', $namaKategori)->first();

         if (!$category) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Kategori '{$namaKategori}' tidak ditemukan di sistem (Data dilewati).";
            continue;
         }

         // 4. Validasi Duplikasi: Cek apakah nama mapel dengan kategori ini sudah terdaftar
         if (Subject::where('nama', $namaMapel)->where('subject_category_id', $category->id)->exists()) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Mapel '{$namaMapel}' dengan kategori '{$namaKategori}' sudah terdaftar (Data dilewati).";
            continue;
         }

         try {
            DB::transaction(function () use ($namaMapel, $category) {
               // 5. Simpan data mapel baru sesuai struktur DB (nama, subject_category_id)
               Subject::create([
                  'nama' => $namaMapel,
                  'subject_category_id' => $category->id,
               ]);
            });

            $this->inserted++;
         } catch (\Exception $e) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Gagal menyimpan karena masalah database.";
            Log::error("SubjectsImport Error on row {$rowNumber}: " . $e->getMessage());
         }
      }
   }

   /**
    * Aturan validasi dasar sebelum masuk ke method collection
    */
   public function rules(): array
   {
      return [
         'nama_mapel' => ['required', 'string', 'max:255'],
         'kategori' => ['required', 'string', 'max:100'],
      ];
   }

   /**
    * Kustomisasi pesan error validasi bawaan Maatwebsite Excel
    */
   public function customValidationMessages()
   {
      return [
         'nama_mapel.required' => 'Kolom nama_mapel wajib diisi.',
         'kategori.required' => 'Kolom kategori wajib diisi.',
      ];
   }
}