<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Exports\Concerns\StylesStyledExport;
use App\Models\Evaluation;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class EvaluationResultsExport implements FromCollection, WithColumnFormatting, WithCustomStartCell, WithEvents, WithHeadings, WithMapping, WithProperties, WithTitle
{
    use AppliesDateRangeFilter;
    use StylesStyledExport;

    protected int $no = 0;

    protected function exportTitle(): string
    {
        return 'Hasil Evaluasi Pembelajaran';
    }

    protected function sheetName(): string
    {
        return 'Hasil Evaluasi';
    }

    public function collection()
    {
        return $this->applyCoalescedDateRange(
            Evaluation::query()->with([
                'student.kelas',
                'teacher.teachingAssignments.subject',
                'evaluationPeriod:id,is_anonymous',
            ])->orderByDesc('created_at'),
            'submitted_at',
            'created_at',
        )->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Siswa',
            'Guru',
            'Mata Pelajaran',
            'Rata-rata Nilai',
            'Status',
            'Tanggal Submit',
        ];
    }

    public function map($e): array
    {
        $subjects = $e->teacher?->teachingAssignments
            ?->where('academic_year_id', $e->academic_year_id)
            ->where('semester_id', $e->semester_id)
            ->when($e->student?->kelas_id, fn ($c) => $c->where('kelas_id', $e->student->kelas_id))
            ->pluck('subject.nama')
            ->filter()
            ->unique()
            ->join(', ') ?: '-';

        $studentLabel = $e->evaluationPeriod?->is_anonymous
            ? 'Anonim'
            : ($e->student?->nama ?? '-');

        return [
            ++$this->no,
            $this->sanitizeSpreadsheetCell($studentLabel),
            $this->sanitizeSpreadsheetCell($e->teacher?->nama ?? '-'),
            $this->sanitizeSpreadsheetCell($subjects),
            $e->average_score !== null ? (float) $e->average_score : 0.0,
            $e->status,
            ($e->submitted_at ?? $e->created_at)?->format('d/m/Y H:i'),
        ];
    }

    public function columnFormats(): array
    {
        return [
            'E' => '0.00',
        ];
    }

    protected function columnWidths(): array
    {
        return [
            'A' => 13,
            'B' => 25,
            'C' => 28,
            'D' => 30,
            'E' => 18,
            'F' => 15,
            'G' => 19,
        ];
    }

    protected function centeredColumns(): array
    {
        return ['A', 'F', 'G'];
    }

    protected function rightColumns(): array
    {
        return ['E'];
    }

    protected function styleDataRow(Worksheet $sheet, int $row): void
    {
        $status = strtolower((string) $sheet->getCell("F{$row}")->getValue());
        $score = (float) $sheet->getCell("E{$row}")->getValue();

        if ($status === 'submitted') {
            $sheet->getStyle("F{$row}")->getFont()->setBold(true)->getColor()->setRGB('15803D');
        } elseif ($status === 'draft') {
            $sheet->getStyle("F{$row}")->getFont()->setBold(true)->getColor()->setRGB('B45309');
        }

        if ($score >= 4.0) {
            $sheet->getStyle("E{$row}")->getFont()->setBold(true)->getColor()->setRGB('15803D');
        } elseif ($score > 0 && $score < 3.0) {
            $sheet->getStyle("E{$row}")->getFont()->setBold(true)->getColor()->setRGB('B91C1C');
        } else {
            $sheet->getStyle("E{$row}")->getFont()->setBold(true);
        }
    }

    protected function summaryDefinitions(int $firstDataRow, int $lastDataRow): array
    {
        return [
            'B' => [
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" evaluasi\"",
                'align' => 'left',
            ],
            'D' => [
                'formula' => '="Rata-rata Skor Terkirim:"',
                'align' => 'right',
            ],
            'E' => [
                'formula' => "=IFERROR(AVERAGEIF(F{$firstDataRow}:F{$lastDataRow},\"submitted\",E{$firstDataRow}:E{$lastDataRow}),0)",
                'format' => '0.00',
                'align' => 'right',
                'accent' => true,
            ],
        ];
    }
}
