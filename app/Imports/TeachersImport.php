<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class TeachersImport implements ToCollection, WithHeadingRow, WithValidation, SkipsEmptyRows
{
   use TracksImportStats;

   public function prepareForValidation(array $data, int $index): array
   {
      return ImportSupport::stringifyFields($data, ['nama', 'email', 'nip']);
   }

   /**
    * Menggunakan ToCollection dengan transaksi per baris agar kegagalan satu baris
    * tidak meninggalkan user yatim atau membatalkan seluruh transaksi (aman di PostgreSQL & MySQL).
    */
   public function collection(Collection $rows)
   {
      foreach ($rows as $index => $row) {
         $rowNumber = $index + 2;

         if (!isset($row['email']) && !isset($row['nama']) && !isset($row['nip'])) {
            continue;
         }

         if (empty(array_filter($row->toArray(), fn($v) => $v !== null && trim((string) $v) !== ''))) {
            continue;
         }

         $email = isset($row['email']) ? trim(strtolower((string) $row['email'])) : null;
         $nama = isset($row['nama']) ? trim((string) $row['nama']) : null;
         $nip = isset($row['nip']) ? trim((string) $row['nip']) : null;

         if (empty($email) || empty($nama) || empty($nip)) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Nama, Email, atau NIP kosong.";
            continue;
         }

         if (User::where('email', $email)->exists()) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Email '{$email}' sudah terdaftar (Data dilewati).";
            continue;
         }

         if (Teacher::where('nip', $nip)->exists()) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: NIP '{$nip}' sudah terdaftar (Data dilewati).";
            continue;
         }

         try {
            DB::transaction(function () use ($nama, $email, $nip) {
               $user = User::create([
                  'name' => $nama,
                  'email' => $email,
                  'password' => Hash::make($nip),
                  'role' => 'teacher',
               ]);

               Teacher::create([
                  'user_id' => $user->id,
                  'nama' => $nama,
                  'nip' => $nip,
               ]);
            });

            $this->inserted++;
         } catch (\Exception $e) {
            $this->skipped++;
            $this->errorsList[] = "Baris {$rowNumber}: Gagal menyimpan karena masalah database.";
            Log::error("TeachersImport Error on row {$rowNumber}: " . $e->getMessage());
         }
      }
   }

   /**
    * Aturan validasi dasar sebelum masuk ke method collection
    */
   public function rules(): array
   {
      return [
         'nama' => ['required', 'string', 'max:255'],
         'email' => ['required', 'email', 'max:255'],
         'nip' => ['required', 'string', 'max:50'],
      ];
   }

   /**
    * Kustomisasi pesan error validasi bawaan Maatwebsite Excel
    */
   public function customValidationMessages()
   {
      return [
         'nama.required' => 'Kolom nama wajib diisi.',
         'email.required' => 'Kolom email wajib diisi.',
         'email.email' => 'Format email tidak valid.',
         'nip.required' => 'Kolom NIP wajib diisi.',
      ];
   }
}