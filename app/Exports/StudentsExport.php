<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\Student;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class StudentsExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $rowNumber = 0;

    protected function exportTitle(): string
    {
        return 'Data Siswa';
    }

    public function collection()
    {
        return $this->applyDateRange(
            Student::query()
                ->select('id', 'user_id', 'nama', 'nis', 'kelas_id', 'created_at')
                ->with(['user:id,email', 'kelas:id,nama'])
                ->withCount('evaluations')
                ->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Siswa',
            'NIS',
            'Email Login',
            'Kelas',
            'Jumlah Evaluasi',
            'Tanggal Dibuat',
        ];
    }

    public function map($student): array
    {
        return [
            ++$this->rowNumber,
            $this->sanitizeSpreadsheetCell($student->nama),
            $this->sanitizeSpreadsheetCell($student->nis),
            $this->sanitizeSpreadsheetCell($student->user?->email ?? '-'),
            $this->sanitizeSpreadsheetCell($student->kelas?->nama ?? '-'),
            $student->evaluations_count ?? 0,
            $student->created_at?->format('d/m/Y H:i'),
        ];
    }

    public function columnFormats(): array
    {
        return [
            'C' => NumberFormat::FORMAT_TEXT,
            'F' => '#,##0',
        ];
    }

    protected function columnWidths(): array
    {
        return [
            'A' => 12,
            'B' => 28,
            'C' => 20,
            'D' => 30,
            'E' => 16,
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
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" siswa\"",
                'align' => 'left',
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
