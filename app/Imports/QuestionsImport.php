<?php

namespace App\Imports;

use App\Concerns\TracksImportStats;
use App\Models\Question;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class QuestionsImport implements ToModel, WithHeadingRow, WithValidation, SkipsEmptyRows
{
    use TracksImportStats;

    public function model(array $row)
    {
        $pertanyaan = ImportSupport::trim($row['pertanyaan'] ?? null);

        if (! $pertanyaan) {
            return null;
        }

        $urutan = isset($row['urutan']) ? (int) $row['urutan'] : 0;

        if (Question::where('pertanyaan', $pertanyaan)->exists()) {
            $this->skipped++;

            return null;
        }

        $this->recordInsert();

        return new Question([
            'pertanyaan' => $pertanyaan,
            'urutan' => $urutan,
            'is_active' => ImportSupport::parseBoolean($row['is_active'] ?? null, true),
        ]);
    }

    public function prepareForValidation(array $data, int $index): array
    {
        return ImportSupport::stringifyFields($data, ['pertanyaan']);
    }

    public function rules(): array
    {
        return [
            'pertanyaan' => ['required', 'string', 'max:1000'],
            'urutan' => ['nullable', 'integer', 'min:0'],
        ];
    }

    public function customValidationMessages(): array
    {
        return [
            'pertanyaan.required' => 'Kolom pertanyaan wajib diisi.',
        ];
    }
}
