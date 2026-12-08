<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\Subject;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;

class SubjectsExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $no = 0;

    protected function exportTitle(): string
    {
        return 'Data Mata Pelajaran';
    }

    public function collection()
    {
        return $this->applyDateRange(
            Subject::query()
                ->with('subjectCategory')
                ->withCount('teachingAssignments')
                ->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Mapel',
            'Kategori',
            'Jumlah Penugasan',
            'Tanggal Dibuat',
        ];
    }

    public function map($subject): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($subject->nama),
            $this->sanitizeSpreadsheetCell($subject->subjectCategory?->nama ?? '-'),
            $subject->teaching_assignments_count ?? 0,
            $subject->created_at?->format('d/m/Y H:i'),
        ];
    }

    public function columnFormats(): array
    {
        return [
            'D' => '#,##0',
        ];
    }

    protected function columnWidths(): array
    {
        return [
            'A' => 12,
            'B' => 34,
            'C' => 24,
            'D' => 19,
            'E' => 20,
        ];
    }

    protected function centeredColumns(): array
    {
        return ['A', 'C', 'D', 'E'];
    }

    protected function summaryDefinitions(int $firstDataRow, int $lastDataRow): array
    {
        return [
            'B' => [
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" mapel\"",
                'align' => 'left',
            ],
            'D' => [
                'formula' => "=SUM(D{$firstDataRow}:D{$lastDataRow})",
                'format' => '#,##0',
                'align' => 'center',
                'accent' => true,
            ],
        ];
    }
}
