<?php

namespace App\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

trait AppliesDateRangeFilter
{
    protected ?string $startDate = null;

    protected ?string $endDate = null;

    protected string $dateColumn = 'created_at';

    public function __construct(?string $startDate = null, ?string $endDate = null)
    {
        $this->startDate = $startDate;
        $this->endDate = $endDate;
    }

    protected function applyDateRange(Builder $query): Builder
    {
        if ($this->startDate) {
            $query->whereDate($this->dateColumn, '>=', $this->startDate);
        }

        if ($this->endDate) {
            $query->whereDate($this->dateColumn, '<=', $this->endDate);
        }

        return $query;
    }

    private const ALLOWED_DATE_COLUMNS = [
        'submitted_at',
        'created_at',
        'updated_at',
    ];

    protected function applyCoalescedDateRange(Builder $query, string $primaryColumn, string $fallbackColumn): Builder
    {
        if (
            ! in_array($primaryColumn, self::ALLOWED_DATE_COLUMNS, true)
            || ! in_array($fallbackColumn, self::ALLOWED_DATE_COLUMNS, true)
        ) {
            throw new \InvalidArgumentException('Kolom filter tanggal tidak valid.');
        }

        if ($this->startDate) {
            $query->whereDate(DB::raw("COALESCE({$primaryColumn}, {$fallbackColumn})"), '>=', $this->startDate);
        }

        if ($this->endDate) {
            $query->whereDate(DB::raw("COALESCE({$primaryColumn}, {$fallbackColumn})"), '<=', $this->endDate);
        }

        return $query;
    }

    /**
     * Neutralize Excel/CSV formula injection on exported string cells while keeping '-' placeholders intact.
     */
    protected function sanitizeSpreadsheetCell(mixed $value): mixed
    {
        if (! is_string($value) || $value === '' || $value === '-') {
            return $value;
        }

        if (preg_match('/^([=+@\t\r]|-.+)/', $value) === 1) {
            return "'".$value;
        }

        return $value;
    }
}
