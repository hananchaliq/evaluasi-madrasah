<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\AcademicYear;
use App\Models\EvaluationPeriod;
use App\Models\Semester;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class EvaluationPeriodsImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nama = ImportSupport::trim($row['nama'] ?? null);
        $tahunAjaran = ImportSupport::trim($row['tahun_ajaran'] ?? null);
        $namaSemester = ImportSupport::trim($row['semester'] ?? null);
        $startDate = ImportSupport::parseDate($row['tanggal_mulai'] ?? null);
        $endDate = ImportSupport::parseDate($row['tanggal_selesai'] ?? null);

        if (! $nama || ! $tahunAjaran || ! $namaSemester || ! $startDate || ! $endDate || $endDate < $startDate) {
            $this->skipped++;

            return null;
        }

        $academicYear = AcademicYear::where('nama', $tahunAjaran)->first();

        if (! $academicYear) {
            $this->skipped++;

            return null;
        }

        $semester = Semester::where('nama', $namaSemester)
            ->where('academic_year_id', $academicYear->id)
            ->first();

        if (! $semester) {
            $this->skipped++;

            return null;
        }

        if (EvaluationPeriod::where('nama', $nama)
            ->where('academic_year_id', $academicYear->id)
            ->where('semester_id', $semester->id)
            ->exists()) {
            $this->skipped++;

            return null;
        }

        $isActive = ImportSupport::parseBoolean($row['is_active'] ?? null);

        if ($isActive) {
            EvaluationPeriod::query()->update(['is_active' => false]);
        }

        $this->recordInsert();

        return new EvaluationPeriod([
            'nama' => $nama,
            'academic_year_id' => $academicYear->id,
            'semester_id' => $semester->id,
            'start_date' => $startDate,
            'end_date' => $endDate,
            'is_active' => $isActive,
            'is_locked' => ImportSupport::parseBoolean($row['is_locked'] ?? null),
            'is_anonymous' => ImportSupport::parseBoolean($row['is_anonymous'] ?? null),
        ]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['nama', 'tahun_ajaran', 'semester']);
    }

    public function rules(): array
    {
        return [
            'nama' => ['required', 'string', 'max:255'],
            'tahun_ajaran' => ['required', 'string', 'max:255'],
            'semester' => ['required', 'string', 'max:255'],
            'tanggal_mulai' => ['required'],
            'tanggal_selesai' => ['required'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'nama.required' => 'Kolom nama wajib diisi.',
            'tahun_ajaran.required' => 'Kolom tahun_ajaran wajib diisi.',
            'semester.required' => 'Kolom semester wajib diisi.',
            'tanggal_mulai.required' => 'Kolom tanggal_mulai wajib diisi.',
            'tanggal_selesai.required' => 'Kolom tanggal_selesai wajib diisi.',
        ];
    }
}
