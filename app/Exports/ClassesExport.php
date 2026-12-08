<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\Kelas;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;

class ClassesExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $no = 0;

    protected function exportTitle(): string
    {
        return 'Data Kelas';
    }

    public function collection()
    {
        return $this->applyDateRange(
            Kelas::query()
                ->with('tingkatan')
                ->withCount('students')
                ->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Kelas',
            'Tingkatan',
            'Jumlah Siswa',
            'Tanggal Dibuat',
        ];
    }

    public function map($kelas): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($kelas->nama),
            $this->sanitizeSpreadsheetCell($kelas->tingkatan?->nama ?? '-'),
            $kelas->students_count ?? 0,
            $kelas->created_at?->format('d/m/Y H:i'),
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
            'B' => 26,
            'C' => 18,
            'D' => 16,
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
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" kelas\"",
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
