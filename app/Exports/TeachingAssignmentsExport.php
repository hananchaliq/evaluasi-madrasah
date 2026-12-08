<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\TeachingAssignment;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class TeachingAssignmentsExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $no = 0;

    protected function exportTitle(): string
    {
        return 'Penugasan Mengajar';
    }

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
            'Nama Guru',
            'NIP Guru',
            'Mata Pelajaran',
            'Kelas',
            'Tahun Akademik',
            'Semester',
            'Tanggal Dibuat',
        ];
    }

    public function map($t): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($t->teacher?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->teacher?->nip ?? '-'),
            $this->sanitizeSpreadsheetCell($t->subject?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->kelas?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->academicYear?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($t->semester?->nama ?? '-'),
            $t->created_at?->format('d/m/Y H:i'),
        ];
    }

    public function columnFormats(): array
    {
        return [
            'C' => NumberFormat::FORMAT_TEXT,
            'F' => NumberFormat::FORMAT_TEXT,
        ];
    }

    protected function columnWidths(): array
    {
        return [
            'A' => 12,
            'B' => 28,
            'C' => 22,
            'D' => 26,
            'E' => 16,
            'F' => 17,
            'G' => 14,
            'H' => 19,
        ];
    }

    protected function centeredColumns(): array
    {
        return ['A', 'E', 'F', 'G', 'H'];
    }

    protected function summaryDefinitions(int $firstDataRow, int $lastDataRow): array
    {
        return [
            'B' => [
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" penugasan\"",
                'align' => 'left',
            ],
        ];
    }
}
