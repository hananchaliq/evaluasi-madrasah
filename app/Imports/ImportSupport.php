<?php

namespace App\Imports;

use Illuminate\Support\Collection;

class ImportSupport
{
    public static function parseBoolean(mixed $value, bool $default = false): bool
    {
        if ($value === null || $value === '') {
            return $default;
        }

        if (is_bool($value)) {
            return $value;
        }

        $normalized = strtolower(trim((string) $value));

        return in_array($normalized, ['1', 'true', 'ya', 'yes', 'aktif', 'y'], true);
    }

    public static function trim(mixed $value): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        $trimmed = trim((string) $value);

        return $trimmed === '' ? null : $trimmed;
    }

    public static function rowNumber(int $index, int $startRow = 2): int
    {
        return $index + $startRow;
    }

    public static function isEmptyRow(array|Collection $row, array $keys): bool
    {
        $values = $row instanceof Collection ? $row->toArray() : $row;

        foreach ($keys as $key) {
            if (self::trim($values[$key] ?? null) !== null) {
                return false;
            }
        }

        return true;
    }

    public static function parseDate(mixed $value): ?string
    {
        if (is_numeric($value)) {
            try {
                return \PhpOffice\PhpSpreadsheet\Shared\Date::excelToDateTimeObject((float) $value)
                    ->format('Y-m-d');
            } catch (\Exception) {
                return null;
            }
        }

        $trimmed = self::trim($value);

        if ($trimmed === null) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($trimmed)->format('Y-m-d');
        } catch (\Exception) {
            return null;
        }
    }

    /**
     * Cast specified row fields to trimmed strings so numeric Excel cells validate string length properly.
     *
     * @param  array<string, mixed>  $data
     * @param  array<int, string>  $fields
     * @return array<string, mixed>
     */
    public static function stringifyFields(array $data, array $fields): array
    {
        foreach ($fields as $field) {
            if (array_key_exists($field, $data) && $data[$field] !== null) {
                $data[$field] = trim((string) $data[$field]);
            }
        }

        return $data;
    }
}
