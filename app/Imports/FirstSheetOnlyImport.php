<?php

namespace App\Imports;

use Maatwebsite\Excel\Concerns\WithMultipleSheets;

/**
 * Wraps any single-sheet import so multi-sheet templates (Data Import + Panduan & Contoh)
 * only process sheet 0 while keeping CSV/XLS single-sheet uploads 100% compatible.
 */
class FirstSheetOnlyImport implements WithMultipleSheets
{
    public function __construct(
        private readonly object $import,
    ) {}

    /**
     * @return array<int, object>
     */
    public function sheets(): array
    {
        return [
            0 => $this->import,
        ];
    }
}
