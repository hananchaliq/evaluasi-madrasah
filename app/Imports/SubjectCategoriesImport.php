<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\SubjectCategory;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class SubjectCategoriesImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nama = ImportSupport::trim($row['nama'] ?? null);

        if (! $nama) {
            return null;
        }

        if (SubjectCategory::where('nama', $nama)->exists()) {
            $this->skipped++;

            return null;
        }

        $this->recordInsert();

        return new SubjectCategory(['nama' => $nama]);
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
