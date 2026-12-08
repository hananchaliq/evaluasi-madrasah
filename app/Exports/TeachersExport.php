<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\Teacher;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class TeachersExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $rowNumber = 0;

    protected function exportTitle(): string
    {
        return 'Data Guru';
    }

    public function collection()
    {
        return $this->applyDateRange(
            Teacher::query()
                ->with('user')
                ->withCount(['teachingAssignments', 'evaluations'])
                ->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Guru',
            'NIP',
            'Email Login',
            'Jumlah Penugasan',
            'Jumlah Evaluasi',
            'Tanggal Dibuat',
        ];
    }

    public function map($teacher): array
    {
        return [
            ++$this->rowNumber,
            $this->sanitizeSpreadsheetCell($teacher->nama),
            $this->sanitizeSpreadsheetCell($teacher->nip),
            $this->sanitizeSpreadsheetCell($teacher->user?->email ?? '-'),
            $teacher->teaching_assignments_count,
            $teacher->evaluations_count,
            $teacher->created_at?->format('d/m/Y H:i'),
        ];
    }

    public function columnFormats(): array
    {
        return [
            'C' => NumberFormat::FORMAT_TEXT,
            'E' => '#,##0',
            'F' => '#,##0',
        ];
    }

    protected function columnWidths(): array
    {
        return [
            'A' => 12,
            'B' => 30,
            'C' => 24,
            'D' => 30,
            'E' => 19,
            'F' => 18,
            'G' => 19,
        ];
    }

    protected function centeredColumns(): array
    {
        return ['A', 'E', 'F', 'G'];
    }

    protected function summaryDefinitions(int $firstDataRow, int $lastDataRow): array
    {
        return [
            'B' => [
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" guru\"",
                'align' => 'left',
            ],
            'E' => [
                'formula' => "=SUM(E{$firstDataRow}:E{$lastDataRow})",
                'format' => '#,##0',
                'align' => 'center',
                'accent' => true,
            ],
            'F' => [
                'formula' => "=SUM(F{$firstDataRow}:F{$lastDataRow})",
                'format' => '#,##0',
                'align' => 'center',
                'accent' => true,
            ],
        ];
    }
}
