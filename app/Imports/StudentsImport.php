<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Student;
use App\Models\User;
use App\Models\Kelas;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class StudentsImport implements ToCollection, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['nama', 'email', 'nis', 'kelas']);
    }

    /**
     * Menggunakan ToCollection dengan transaksi per baris agar aman di MySQL, PostgreSQL, dan SQLite.
     */
    public function collection(Collection $rows)
    {
        foreach ($rows as $index => $row) {
            $rowNumber = $index + 2;

            if (!isset($row['email']) && !isset($row['nama']) && !isset($row['nis']) && !isset($row['kelas'])) {
                continue;
            }

            if (empty(array_filter($row->toArray(), fn($v) => $v !== null && trim((string) $v) !== ''))) {
                continue;
            }

            $email = isset($row['email']) ? trim(strtolower((string)$row['email'])) : null;
            $nama = isset($row['nama']) ? trim((string)$row['nama']) : null;
            $nis = isset($row['nis']) ? trim((string)$row['nis']) : null;
            $namaKelas = isset($row['kelas']) ? trim((string)$row['kelas']) : null;

            if (empty($email) || empty($nama) || empty($nis)) {
                $this->skipped++;
                $this->errorsList[] = "Baris {$rowNumber}: Nama, Email, atau NIS ada yang kosong.";
                continue;
            }

            if (User::where('email', $email)->exists()) {
                $this->skipped++;
                $this->errorsList[] = "Baris {$rowNumber}: Email '{$email}' sudah terdaftar (Data dilewati).";
                continue;
            }

            if (Student::where('nis', $nis)->exists()) {
                $this->skipped++;
                $this->errorsList[] = "Baris {$rowNumber}: NIS '{$nis}' sudah terdaftar (Data dilewati).";
                continue;
            }

            $kelas = Kelas::where('nama', $namaKelas)->first();

            if (!$kelas) {
                $this->skipped++;
                $this->errorsList[] = "Baris {$rowNumber}: Kelas '{$namaKelas}' tidak ditemukan di sistem (Data dilewati).";
                continue;
            }

            try {
                DB::transaction(function () use ($nama, $email, $nis, $kelas) {
                    $user = User::create([
                        'name' => $nama,
                        'email' => $email,
                        'password' => Hash::make(strtolower($nis)),
                        'role' => 'student',
                    ]);

                    Student::create([
                        'user_id' => $user->id,
                        'kelas_id' => $kelas->id,
                        'nama' => $nama,
                        'nis' => $nis,
                    ]);
                });

                $this->inserted++;
            } catch (\Exception $e) {
                $this->skipped++;
                $this->errorsList[] = "Baris {$rowNumber}: Gagal menyimpan karena masalah database.";
                Log::error("StudentsImport Error on row {$rowNumber}: " . $e->getMessage());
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
            'nis' => ['required', 'string', 'max:50'],
            'kelas' => ['required', 'string', 'max:50'],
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
            'nis.required' => 'Kolom NIS wajib diisi.',
            'kelas.required' => 'Kolom kelas wajib diisi.',
        ];
    }
}