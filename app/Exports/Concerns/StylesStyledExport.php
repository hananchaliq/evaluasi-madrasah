<?php

namespace App\Exports\Concerns;

use Carbon\Carbon;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Worksheet\PageSetup;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

/**
 * Shared 60-30-10 MAKN Ende styling, institutional header block,
 * dynamic Excel formula summary row, AutoFilter, Freeze Panes,
 * and print-ready page setup for all downloadable Excel exports.
 */
trait StylesStyledExport
{
    public function startCell(): string
    {
        return 'A5';
    }

    public function title(): string
    {
        return mb_substr($this->sheetName(), 0, 31);
    }

    /**
     * @return array<string, string>
     */
    public function properties(): array
    {
        return [
            'creator' => 'Sistem Evaluasi Pembelajaran MAKN Ende',
            'title' => "Laporan {$this->exportTitle()} - MAKN Ende",
            'subject' => "Ekspor {$this->exportTitle()}",
            'company' => 'MAKN Ende',
        ];
    }

    abstract protected function exportTitle(): string;

    protected function sheetName(): string
    {
        return $this->exportTitle();
    }

    /**
     * @return array<string, float|int>
     */
    protected function columnWidths(): array
    {
        return [];
    }

    /**
     * @return array<int, string>
     */
    protected function centeredColumns(): array
    {
        return ['A'];
    }

    /**
     * @return array<int, string>
     */
    protected function rightColumns(): array
    {
        return [];
    }

    /**
     * Map of column letter => ['formula' => '=SUM(...)', 'format' => '#,##0', 'align' => 'center'|'right', 'accent' => bool]
     *
     * @return array<string, array<string, mixed>>
     */
    protected function summaryDefinitions(int $firstDataRow, int $lastDataRow): array
    {
        return [
            'B' => [
                'formula' => "=\"Total: \"&COUNTA(B{$firstDataRow}:B{$lastDataRow})&\" data\"",
                'align' => 'left',
            ],
        ];
    }

    protected function styleDataRow(Worksheet $sheet, int $row): void
    {
        // Optional per-export semantic row styling hook
    }

    /**
     * @return array<class-string, callable>
     */
    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event): void {
                $sheet = $event->sheet->getDelegate();
                $colCount = max(1, count($this->headings()));
                $lastCol = Coordinate::stringFromColumnIndex($colCount);
                $headerRow = 5;
                $firstDataRow = 6;
                $highestRow = $sheet->getHighestRow();
                $hasData = $highestRow >= $firstDataRow && trim((string) $sheet->getCell("A{$firstDataRow}")->getValue()) !== '';
                $dataCount = $hasData ? ($highestRow - $firstDataRow + 1) : 0;

                // Tab color & default font
                $sheet->getTabColor()->setRGB('15803D');
                $sheet->getParent()->getDefaultStyle()->getFont()
                    ->setName('Arial')
                    ->setSize(10)
                    ->getColor()->setRGB('09090B');

                // Row 1: Matte Black Institution Banner (30%)
                $sheet->mergeCells("A1:{$lastCol}1");
                $sheet->setCellValue('A1', 'MADRASAH ALIYAH KEJURUAN NEGERI (MAKN) ENDE');
                $sheet->getRowDimension(1)->setRowHeight(28);
                $sheet->getStyle("A1:{$lastCol}1")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 12.5,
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
                ]);

                // Row 2: Crisp Madrasah Green Title Strip (10%)
                $sheet->mergeCells("A2:{$lastCol}2");
                $sheet->setCellValue('A2', 'LAPORAN '.mb_strtoupper($this->exportTitle()).'  ·  SISTEM EVALUASI PEMBELAJARAN MADRASAH');
                $sheet->getRowDimension(2)->setRowHeight(21);
                $sheet->getStyle("A2:{$lastCol}2")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 9.5,
                        'color' => ['rgb' => 'FFFFFF'],
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['rgb' => '15803D'],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_LEFT,
                        'vertical' => Alignment::VERTICAL_CENTER,
                        'indent' => 1,
                    ],
                ]);

                // Row 3: Metadata Bar
                $printedLabel = Carbon::now()->locale('id')->translatedFormat('d F Y, H:i').' WITA';
                $periodLabel = $this->formatDateRangeLabel();
                $sheet->mergeCells("A3:{$lastCol}3");
                $sheet->setCellValue(
                    'A3',
                    "Tanggal Cetak: {$printedLabel}    |    Filter Periode: {$periodLabel}    |    Jumlah Data: {$dataCount} baris",
                );
                $sheet->getRowDimension(3)->setRowHeight(19);
                $sheet->getStyle("A3:{$lastCol}3")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'size' => 9,
                        'color' => ['rgb' => '3F3F46'],
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['rgb' => 'F7F7F7'],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_LEFT,
                        'vertical' => Alignment::VERTICAL_CENTER,
                        'indent' => 1,
                    ],
                    'borders' => [
                        'bottom' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => 'E4E4E7'],
                        ],
                    ],
                ]);

                // Row 4: Breathing Spacer
                $sheet->getRowDimension(4)->setRowHeight(7);

                // Row 5: Table Header Row (Matte Black + Green Bottom Accent)
                $headerRange = "A{$headerRow}:{$lastCol}{$headerRow}";
                $sheet->getRowDimension($headerRow)->setRowHeight(26);
                $sheet->getStyle($headerRange)->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 9.5,
                        'color' => ['rgb' => 'FFFFFF'],
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['rgb' => '18181B'],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_LEFT,
                        'vertical' => Alignment::VERTICAL_CENTER,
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

                // Align centered / right headers
                foreach ($this->centeredColumns() as $colLetter) {
                    $sheet->getStyle("{$colLetter}{$headerRow}")->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);
                }
                foreach ($this->rightColumns() as $colLetter) {
                    $sheet->getStyle("{$colLetter}{$headerRow}")->getAlignment()->setHorizontal(Alignment::HORIZONTAL_RIGHT);
                }

                if ($hasData) {
                    $dataRange = "A{$firstDataRow}:{$lastCol}{$highestRow}";
                    $sheet->getStyle($dataRange)->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'size' => 9.5,
                            'color' => ['rgb' => '18181B'],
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
                        ],
                    ]);

                    // Zebra striping + comfortable row height + optional semantic styling
                    for ($r = $firstDataRow; $r <= $highestRow; $r++) {
                        $sheet->getRowDimension($r)->setRowHeight(21);
                        if ($r % 2 === 1) {
                            $sheet->getStyle("A{$r}:{$lastCol}{$r}")->getFill()
                                ->setFillType(Fill::FILL_SOLID)
                                ->getStartColor()->setRGB('FAFAFA');
                        }
                        $this->styleDataRow($sheet, $r);
                    }

                    foreach ($this->centeredColumns() as $colLetter) {
                        $sheet->getStyle("{$colLetter}{$firstDataRow}:{$colLetter}{$highestRow}")
                            ->getAlignment()
                            ->setHorizontal(Alignment::HORIZONTAL_CENTER);
                    }
                    foreach ($this->rightColumns() as $colLetter) {
                        $sheet->getStyle("{$colLetter}{$firstDataRow}:{$colLetter}{$highestRow}")
                            ->getAlignment()
                            ->setHorizontal(Alignment::HORIZONTAL_RIGHT);
                    }

                    // Dynamic Formula Summary Footer Row
                    $summaryRow = $highestRow + 1;
                    $sheet->getRowDimension($summaryRow)->setRowHeight(24);
                    $sheet->setCellValue("A{$summaryRow}", 'RINGKASAN');
                    $sheet->getStyle("A{$summaryRow}:{$lastCol}{$summaryRow}")->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'bold' => true,
                            'size' => 9.5,
                            'color' => ['rgb' => '09090B'],
                        ],
                        'fill' => [
                            'fillType' => Fill::FILL_SOLID,
                            'startColor' => ['rgb' => 'F2F2F3'],
                        ],
                        'alignment' => [
                            'vertical' => Alignment::VERTICAL_CENTER,
                        ],
                        'borders' => [
                            'top' => [
                                'borderStyle' => Border::BORDER_MEDIUM,
                                'color' => ['rgb' => '111113'],
                            ],
                            'bottom' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => ['rgb' => 'D4D4D8'],
                            ],
                            'left' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => ['rgb' => 'E4E4E7'],
                            ],
                            'right' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => ['rgb' => 'E4E4E7'],
                            ],
                        ],
                    ]);
                    $sheet->getStyle("A{$summaryRow}")->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);

                    foreach ($this->summaryDefinitions($firstDataRow, $highestRow) as $colLetter => $def) {
                        $cellCoord = "{$colLetter}{$summaryRow}";
                        $sheet->setCellValue($cellCoord, $def['formula']);
                        if (! empty($def['format'])) {
                            $sheet->getStyle($cellCoord)->getNumberFormat()->setFormatCode($def['format']);
                        }
                        if (($def['align'] ?? null) === 'center') {
                            $sheet->getStyle($cellCoord)->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);
                        } elseif (($def['align'] ?? null) === 'right') {
                            $sheet->getStyle($cellCoord)->getAlignment()->setHorizontal(Alignment::HORIZONTAL_RIGHT);
                        }
                        if (! empty($def['accent'])) {
                            $sheet->getStyle($cellCoord)->getFont()->getColor()->setRGB('15803D');
                        }
                    }
                } else {
                    // Clean empty state row (no broken #DIV/0! formulas)
                    $sheet->mergeCells("A{$firstDataRow}:{$lastCol}{$firstDataRow}");
                    $sheet->setCellValue("A{$firstDataRow}", 'Belum ada data pada rentang filter yang dipilih.');
                    $sheet->getRowDimension($firstDataRow)->setRowHeight(28);
                    $sheet->getStyle("A{$firstDataRow}:{$lastCol}{$firstDataRow}")->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'italic' => true,
                            'size' => 9.5,
                            'color' => ['rgb' => '71717A'],
                        ],
                        'alignment' => [
                            'horizontal' => Alignment::HORIZONTAL_CENTER,
                            'vertical' => Alignment::VERTICAL_CENTER,
                        ],
                        'borders' => [
                            'allBorders' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => ['rgb' => 'E4E4E7'],
                            ],
                        ],
                    ]);
                }

                // Explicit column widths so headers and values never truncate
                foreach ($this->columnWidths() as $colLetter => $width) {
                    $sheet->getColumnDimension($colLetter)->setWidth($width);
                }

                // Freeze pane below table header + AutoFilter
                $sheet->freezePane('A6');
                $sheet->setAutoFilter($headerRange);

                // Print setup
                $pageSetup = $sheet->getPageSetup();
                $pageSetup->setPaperSize(PageSetup::PAPERSIZE_A4);
                $pageSetup->setOrientation(
                    $colCount >= 6 ? PageSetup::ORIENTATION_LANDSCAPE : PageSetup::ORIENTATION_PORTRAIT,
                );
                $pageSetup->setFitToWidth(1);
                $pageSetup->setFitToHeight(0);
                $pageSetup->setRowsToRepeatAtTopByStartAndEnd(1, 5);
                $sheet->setShowGridlines(true);
            },
        ];
    }

    private function formatDateRangeLabel(): string
    {
        $start = $this->startDate ?? null;
        $end = $this->endDate ?? null;

        if ($start && $end) {
            return Carbon::parse($start)->format('d/m/Y').' s.d. '.Carbon::parse($end)->format('d/m/Y');
        }

        if ($start) {
            return 'Mulai '.Carbon::parse($start)->format('d/m/Y');
        }

        if ($end) {
            return 'Sampai '.Carbon::parse($end)->format('d/m/Y');
        }

        return 'Semua Periode';
    }
}
