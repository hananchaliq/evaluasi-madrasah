<?php

namespace App\Exports;

use App\Concerns\AppliesDateRangeFilter;
use App\Models\Evaluation;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class EvaluationResultsExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    use AppliesDateRangeFilter;

    protected int $no = 0;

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
            'Mapel',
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
            ->when($e->student?->kelas_id, fn($c) => $c->where('kelas_id', $e->student->kelas_id))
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
            $e->average_score ?? 0,
            $e->status,
            ($e->submitted_at ?? $e->created_at)?->format('d/m/Y H:i'),
        ];
    }
}
