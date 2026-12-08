<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Tingkatan;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class TingkatansImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nama = ImportSupport::trim($row['nama'] ?? null);

        if (! $nama) {
            return null;
        }

        if (Tingkatan::where('nama', $nama)->exists()) {
            $this->skipped++;

            return null;
        }

        $this->recordInsert();

        return new Tingkatan(['nama' => $nama]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['nama']);
    }

    public function rules(): array
    {
        return [
            'nama' => ['required', 'string', 'max:255'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'nama.required' => 'Kolom nama wajib diisi.',
        ];
    }
}
