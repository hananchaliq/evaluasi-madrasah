<?php

namespace App\Http\Controllers\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

trait HandlesExcelExport
{
    /**
     * @return array{start_date: ?string, end_date: ?string}
     */
    protected function validatedDateRange(Request $request): array
    {
        $endDateRules = ['nullable', 'date'];

        if ($request->filled('start_date')) {
            $endDateRules[] = 'after_or_equal:start_date';
        }

        $validated = $request->validate([
            'start_date' => ['nullable', 'date'],
            'end_date' => $endDateRules,
        ]);

        return [
            'start_date' => $validated['start_date'] ?? null,
            'end_date' => $validated['end_date'] ?? null,
        ];
    }

    protected function applyDateRangeToQuery(
        Builder $query,
        ?string $startDate,
        ?string $endDate,
        string $column = 'created_at',
    ): Builder {
        if ($startDate) {
            $query->whereDate($column, '>=', $startDate);
        }

        if ($endDate) {
            $query->whereDate($column, '<=', $endDate);
        }

        return $query;
    }

    protected function applyEvaluationDateRange(
        Builder $query,
        ?string $startDate,
        ?string $endDate,
    ): Builder {
        if ($startDate) {
            $query->whereDate(DB::raw('COALESCE(submitted_at, created_at)'), '>=', $startDate);
        }

        if ($endDate) {
            $query->whereDate(DB::raw('COALESCE(submitted_at, created_at)'), '<=', $endDate);
        }

        return $query;
    }
}
