<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class TemplateExport implements WithMultipleSheets
{
    /**
     * @param  array<int, string>  $headings
     * @param  array<string, mixed>  $meta
     */
    public function __construct(
        protected string $title,
        protected array $headings,
        protected array $meta = [],
    ) {}

    /**
     * @return array<int, object>
     */
    public function sheets(): array
    {
        return [
            new TemplateDataSheet($this->title, $this->headings, $this->meta),
            new TemplateGuideSheet($this->title, $this->headings, $this->meta),
        ];
    }
}
