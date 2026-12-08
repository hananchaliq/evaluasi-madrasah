<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Cell\DataValidation;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class TemplateDataSheet implements FromArray, WithEvents, WithHeadings, WithProperties, WithTitle
{
    private const INPUT_ROW_COUNT = 100;

    /**
     * @param  array<int, string>  $headings
     * @param  array<string, mixed>  $meta
     */
    public function __construct(
        private readonly string $title,
        private readonly array $headings,
        private readonly array $meta = [],
    ) {}

    public function title(): string
    {
        return 'Data Import';
    }

    /**
     * @return array<int, string>
     */
    public function headings(): array
    {
        return $this->headings;
    }

    /**
     * @return array<int, array<int, mixed>>
     */
    public function array(): array
    {
        return [];
    }

    /**
     * @return array<string, string>
     */
    public function properties(): array
    {
        return [
            'creator' => 'Sistem Evaluasi Pembelajaran MAKN Ende',
            'title' => "Template Import {$this->title} - MAKN Ende",
            'subject' => "Template Import Data {$this->title}",
            'company' => 'MAKN Ende',
        ];
    }

    /**
     * @return array<class-string, callable>
     */
    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event): void {
                $sheet = $event->sheet->getDelegate();
                $colCount = max(1, count($this->headings));
                $lastCol = Coordinate::stringFromColumnIndex($colCount);
                $lastInputRow = 1 + self::INPUT_ROW_COUNT;

                // Tab color: 10% Madrasah Green
                $sheet->getTabColor()->setRGB('15803D');

                // Default typography across sheet
                $sheet->getParent()->getDefaultStyle()->getFont()
                    ->setName('Arial')
                    ->setSize(10)
                    ->getColor()->setRGB('09090B');

                // Row 1: Machine-readable headers in 30% Matte Black + 10% Green bottom bar
                $headerRange = "A1:{$lastCol}1";
                $sheet->getRowDimension(1)->setRowHeight(28);
                $sheet->getStyle($headerRange)->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 10.5,
                        'color' => ['rgb' => 'FFFFFF'],
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['rgb' => '111113'],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_LEFT,
                        'vertical' => Alignment::VERTICAL_CENTER,
                        'indent' => 1,
                    ],
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => '27272A'],
                        ],
                        'bottom' => [
                            'borderStyle' => Border::BORDER_MEDIUM,
                            'color' => ['rgb' => '15803D'],
                        ],
                    ],
                ]);

                // Prepare clean 100-row input grid (rows 2..101)
                $inputRange = "A2:{$lastCol}{$lastInputRow}";
                $sheet->getStyle($inputRange)->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'size' => 10,
                        'color' => ['rgb' => '09090B'],
                    ],
                    'alignment' => [
                        'vertical' => Alignment::VERTICAL_CENTER,
                        'wrapText' => true,
                    ],
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => 'E4E4E7'],
                        ],
                        'outline' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => 'D4D4D8'],
                        ],
                    ],
                ]);

                // Subtle alternating row shading for comfortable data entry
                for ($row = 2; $row <= $lastInputRow; $row++) {
                    $sheet->getRowDimension($row)->setRowHeight(22);
                    if ($row % 2 === 1) {
                        $sheet->getStyle("A{$row}:{$lastCol}{$row}")->getFill()
                            ->setFillType(Fill::FILL_SOLID)
                            ->getStartColor()->setRGB('FAFAFA');
                    }
                }

                // Per-column widths, formats, comments, and data validation prompts/dropdowns
                $columnsByKey = [];
                foreach ($this->meta['columns'] ?? [] as $colMeta) {
                    if (isset($colMeta['key'])) {
                        $columnsByKey[$colMeta['key']] = $colMeta;
                    }
                }

                foreach ($this->headings as $idx => $headingKey) {
                    $colLetter = Coordinate::stringFromColumnIndex($idx + 1);
                    $colMeta = $columnsByKey[$headingKey] ?? null;
                    $type = $colMeta['type'] ?? 'text';
                    $width = (int) ($colMeta['width'] ?? max(20, strlen($headingKey) + 8));

                    $sheet->getColumnDimension($colLetter)->setWidth($width);

                    $colRange = "{$colLetter}2:{$colLetter}{$lastInputRow}";

                    // Apply explicit cell number format so NIP/NIS/dates never corrupt in Excel
                    if ($type === 'id_text') {
                        $sheet->getStyle($colRange)
                            ->getNumberFormat()
                            ->setFormatCode(NumberFormat::FORMAT_TEXT);
                    } elseif ($type === 'date') {
                        $sheet->getStyle($colRange)
                            ->getNumberFormat()
                            ->setFormatCode('yyyy-mm-dd');
                        $sheet->getStyle($colRange)
                            ->getAlignment()
                            ->setHorizontal(Alignment::HORIZONTAL_CENTER);
                    } elseif ($type === 'integer' || $type === 'boolean') {
                        $sheet->getStyle($colRange)
                            ->getNumberFormat()
                            ->setFormatCode('0');
                        $sheet->getStyle($colRange)
                            ->getAlignment()
                            ->setHorizontal(Alignment::HORIZONTAL_CENTER);
                    } elseif ($type === 'enum') {
                        $sheet->getStyle($colRange)
                            ->getAlignment()
                            ->setHorizontal(Alignment::HORIZONTAL_CENTER);
                    }

                    // Header cell comment with clear guidance
                    if ($colMeta) {
                        $statusLabel = ($colMeta['required'] ?? true) ? 'WAJIB' : 'OPSIONAL';
                        $commentText = sprintf(
                            "%s (%s)\n%s\nContoh: %s",
                            $colMeta['label'] ?? $headingKey,
                            $statusLabel,
                            $colMeta['help'] ?? '',
                            $colMeta['example'] ?? '-',
                        );

                        $comment = $sheet->getComment("{$colLetter}1");
                        $comment->setAuthor('MAKN Ende');
                        $comment->getText()->createTextRun($commentText);
                        $comment->setWidth('240pt');
                        $comment->setHeight('78pt');

                        // Data validation tooltip + dropdown options on input cells
                        $validation = new DataValidation();
                        $validation->setAllowBlank(! ($colMeta['required'] ?? true));
                        $validation->setShowInputMessage(true);
                        $validation->setPromptTitle(
                            mb_substr(($colMeta['label'] ?? $headingKey).' ('.$statusLabel.')', 0, 32),
                        );
                        $validation->setPrompt(
                            mb_substr(
                                trim(($colMeta['help'] ?? '').' Contoh: '.($colMeta['example'] ?? '-')),
                                0,
                                250,
                            ),
                        );

                        $options = $colMeta['options'] ?? null;
                        if (is_array($options) && count($options) > 0) {
                            $validation->setType(DataValidation::TYPE_LIST);
                            $validation->setErrorStyle(DataValidation::STYLE_INFORMATION);
                            $validation->setShowDropDown(true);
                            $validation->setShowErrorMessage(true);
                            $validation->setErrorTitle('Pilihan Disarankan');
                            $validation->setError('Gunakan salah satu nilai: '.implode(', ', $options));
                            $validation->setFormula1('"'.implode(',', $options).'"');
                        } else {
                            $validation->setType(DataValidation::TYPE_NONE);
                        }

                        $sheet->setDataValidation($colRange, $validation);
                    }
                }

                // Freeze top heading row & enable AutoFilter
                $sheet->freezePane('A2');
                $sheet->setAutoFilter($headerRange);

                // Clean print setup
                $pageSetup = $sheet->getPageSetup();
                $pageSetup->setPaperSize(\PhpOffice\PhpSpreadsheet\Worksheet\PageSetup::PAPERSIZE_A4);
                $pageSetup->setOrientation(
                    $colCount >= 4
                        ? \PhpOffice\PhpSpreadsheet\Worksheet\PageSetup::ORIENTATION_LANDSCAPE
                        : \PhpOffice\PhpSpreadsheet\Worksheet\PageSetup::ORIENTATION_PORTRAIT,
                );
                $pageSetup->setFitToWidth(1);
                $pageSetup->setFitToHeight(0);
                $pageSetup->setRowsToRepeatAtTopByStartAndEnd(1, 1);
                $sheet->setShowGridlines(true);
                $sheet->setSelectedCell('A2');
            },
        ];
    }
}
