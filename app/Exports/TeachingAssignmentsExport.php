<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Models\TeachingAssignment;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class TeachingAssignmentsExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    use AppliesDateRangeFilter;

    protected int $no = 0;

    public function collection()
    {
        return $this->applyDateRange(
            TeachingAssignment::query()->with([
                'teacher',
                'subject',
                'kelas',
                'academicYear',
                'semester',
            ])->orderByDesc('created_at')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Guru',
            'Mapel',
            'Kelas',
            'Tahun Ajaran',
            'Semester',
            'Tanggal Dibuat',
        ];
    }

    public function map($t): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($t->teacher?->nip ?? $t->teacher?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->subject?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->kelas?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->academicYear?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->semester?->nama ?? '-'),
            $t->created_at?->format('d/m/Y H:i'),
        ];
    }
}
