<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Models\Kelas;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class ClassesExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    use AppliesDateRangeFilter;

    protected int $no = 0;

    public function collection()
    {
        return $this->applyDateRange(
            Kelas::query()->with('tingkatan')->orderBy('nama')
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Kelas',
            'Tingkatan',
            'Tanggal Dibuat',
        ];
    }

    public function map($kelas): array
    {
        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($kelas->nama),
            $this->sanitizeSpreadsheetCell($kelas->tingkatan?->nama ?? '-'),
            $kelas->created_at?->format('d/m/Y H:i'),
        ];
    }
}
