<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Kelas;
use App\Models\Tingkatan;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class ClassesImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $namaKelas = ImportSupport::trim($row['nama_kelas'] ?? null);
        $namaTingkatan = ImportSupport::trim($row['tingkatan'] ?? null);

        if (! $namaKelas) {
            return null;
        }

        $tingkatan = Tingkatan::where('nama', $namaTingkatan)->first();

        if (! $tingkatan) {
            $this->skipped++;

            return null;
        }

        if (Kelas::where('nama', $namaKelas)->where('tingkatan_id', $tingkatan->id)->exists()) {
            $this->skipped++;

            return null;
        }

        $this->recordInsert();

        return new Kelas([
            'nama' => $namaKelas,
            'tingkatan_id' => $tingkatan->id,
        ]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['nama_kelas', 'tingkatan']);
    }

    public function rules(): array
    {
        return [
            'nama_kelas' => ['required', 'string', 'max:255'],
            'tingkatan' => ['required', 'string', 'max:100'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'nama_kelas.required' => 'Kolom nama_kelas wajib diisi.',
            'tingkatan.required' => 'Kolom tingkatan wajib diisi.',
        ];
    }
}
