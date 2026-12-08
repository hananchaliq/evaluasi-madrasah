<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\AcademicYear;
use App\Models\Kelas;
use App\Models\Semester;
use App\Models\Subject;
use App\Models\Teacher;
use App\Models\TeachingAssignment;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class TeachingAssignmentsImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $nip = ImportSupport::trim($row['nip_guru'] ?? null);
        $namaMapel = ImportSupport::trim($row['nama_mapel'] ?? null);
        $namaKelas = ImportSupport::trim($row['kelas'] ?? null);
        $tahunAjaran = ImportSupport::trim($row['tahun_ajaran'] ?? null);
        $namaSemester = ImportSupport::trim($row['semester'] ?? null);

        $teacher = Teacher::where('nip', $nip)->first();
        $subject = Subject::where('nama', $namaMapel)->first();
        $kelas = Kelas::where('nama', $namaKelas)->first();
        $academicYear = AcademicYear::where('nama', $tahunAjaran)->first();

        $semester = null;
        if ($academicYear) {
            $semester = Semester::where('nama', $namaSemester)
                ->where('academic_year_id', $academicYear->id)
                ->first();
        }

        if (! $teacher || ! $subject || ! $kelas || ! $academicYear || ! $semester) {
            $this->skipped++;

            return null;
        }

        $exists = TeachingAssignment::where('teacher_id', $teacher->id)
            ->where('subject_id', $subject->id)
            ->where('kelas_id', $kelas->id)
            ->where('academic_year_id', $academicYear->id)
            ->where('semester_id', $semester->id)
            ->exists();

        if ($exists) {
            $this->skipped++;

            return null;
        }

        $this->recordInsert();

        return new TeachingAssignment([
            'teacher_id' => $teacher->id,
            'subject_id' => $subject->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $academicYear->id,
            'semester_id' => $semester->id,
        ]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, [
            'nip_guru',
            'nama_mapel',
            'kelas',
            'tahun_ajaran',
            'semester',
        ]);
    }

    public function rules(): array
    {
        return [
            'nip_guru' => ['required', 'string'],
            'nama_mapel' => ['required', 'string'],
            'kelas' => ['required', 'string'],
            'tahun_ajaran' => ['required', 'string'],
            'semester' => ['required', 'string'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'nip_guru.required' => 'Kolom NIP Guru wajib diisi.',
            'nama_mapel.required' => 'Kolom Nama Mapel wajib diisi.',
            'kelas.required' => 'Kolom Kelas wajib diisi.',
            'tahun_ajaran.required' => 'Kolom Tahun Ajaran wajib diisi.',
            'semester.required' => 'Kolom Semester wajib diisi.',
        ];
    }
}
