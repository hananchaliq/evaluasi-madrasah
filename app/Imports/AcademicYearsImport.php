<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\AcademicYear;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class AcademicYearsImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nama = ImportSupport::trim($row['nama'] ?? null);

        if (! $nama) {
            return null;
        }

        if (AcademicYear::where('nama', $nama)->exists()) {
            $this->skipped++;

            return null;
        }

        $isActive = ImportSupport::parseBoolean($row['is_active'] ?? null);

        if ($isActive) {
            AcademicYear::query()->update(['is_active' => false]);
        }

        $this->recordInsert();

        return new AcademicYear([
            'nama' => $nama,
            'is_active' => $isActive,
        ]);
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
