<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\AcademicYear;
use App\Models\Semester;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class SemestersImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nama = ImportSupport::trim($row['nama'] ?? null);
        $tahunAjaran = ImportSupport::trim($row['tahun_ajaran'] ?? null);

        if (! $nama || ! $tahunAjaran) {
            return null;
        }

        $academicYear = AcademicYear::where('nama', $tahunAjaran)->first();

        if (! $academicYear) {
            $this->skipped++;

            return null;
        }

        if (Semester::where('nama', $nama)->where('academic_year_id', $academicYear->id)->exists()) {
            $this->skipped++;

            return null;
        }

        $isActive = ImportSupport::parseBoolean($row['is_active'] ?? null);

        if ($isActive) {
            Semester::query()->update(['is_active' => false]);
        }

        $this->recordInsert();

        return new Semester([
            'nama' => $nama,
            'academic_year_id' => $academicYear->id,
            'is_active' => $isActive,
        ]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['nama', 'tahun_ajaran']);
    }

    public function rules(): array
    {
        return [
            'nama' => ['required', 'string', 'max:255'],
            'tahun_ajaran' => ['required', 'string', 'max:255'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'nama.required' => 'Kolom nama wajib diisi.',
            'tahun_ajaran.required' => 'Kolom tahun_ajaran wajib diisi.',
        ];
    }
}
