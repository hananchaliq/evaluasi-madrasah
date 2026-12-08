<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Models\Subject;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class SubjectsExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    use AppliesDateRangeFilter;

    protected int $no = 0;

    public function collection()
    {
        return $this->applyDateRange(
            Subject::query()->with('subjectCategory')->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Mapel',
            'Kategori',
            'Tanggal Dibuat',
        ];
    }

    public function map($subject): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($subject->nama),
            $this->sanitizeSpreadsheetCell($subject->subjectCategory?->nama ?? '-'),
            $subject->created_at?->format('d/m/Y H:i'),
        ];
    }
}
