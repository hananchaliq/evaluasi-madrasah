<?php

namespace App\Concerns;

trait TracksImportStats
{
    public int $inserted = 0;

    public int $skipped = 0;

    public array $errorsList = [];

    protected function skipRow(int $rowNumber, string $reason): null
    {
        $this->skipped++;
        $this->errorsList[] = "Baris {$rowNumber}: {$reason}";

        return null;
    }

    protected function recordInsert(): void
    {
        $this->inserted++;
    }
}
