<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;

class TemplateGuideSheet implements FromArray, WithEvents, WithTitle
{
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
        return 'Panduan & Contoh';
    }

    /**
     * @return array<int, array<int, mixed>>
     */
    public function array(): array
    {
        return [];
    }

    /**
     * @return array<class-string, callable>
     */
    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event): void {
                $sheet = $event->sheet->getDelegate();
                $sheet->getTabColor()->setRGB('111113');

                $columns = $this->meta['columns'] ?? [];
                $sampleRows = $this->meta['sample_rows'] ?? [];
                $notes = $this->meta['notes'] ?? [
                    'Isi data pada tab "Data Import" mulai baris ke-2.',
                    'Jangan mengubah atau menghapus nama kolom pada baris ke-1.',
                    'Simpan berkas dalam format .xlsx lalu unggah kembali melalui halaman Import.',
                ];
                $description = $this->meta['description']
                    ?? "Panduan resmi pengisian template import data {$this->title}.";

                $totalCols = max(5, count($this->headings));
                $lastCol = Coordinate::stringFromColumnIndex($totalCols);

                // Row 1: Institutional Black Banner (30%)
                $sheet->mergeCells("A1:{$lastCol}1");
                $sheet->setCellValue('A1', 'MAKN ENDE  ·  PANDUAN TEMPLATE IMPORT DATA '.mb_strtoupper($this->title));
                $sheet->getRowDimension(1)->setRowHeight(30);
                $sheet->getStyle("A1:{$lastCol}1")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 12,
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

                // Row 2: Green Accent Subtitle Bar (10%)
                $sheet->mergeCells("A2:{$lastCol}2");
                $sheet->setCellValue('A2', 'Sistem Evaluasi Pembelajaran Madrasah  ·  '.$description);
                $sheet->getRowDimension(2)->setRowHeight(22);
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

                // Row 3: Quick Callout
                $sheet->mergeCells("A3:{$lastCol}3");
                $sheet->setCellValue('A3', 'Petunjuk: Isi data Anda di tab pertama ("Data Import") mulai baris ke-2. Tab ini hanya sebagai referensi & contoh.');
                $sheet->getRowDimension(3)->setRowHeight(21);
                $sheet->getStyle("A3:{$lastCol}3")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'italic' => true,
                        'size' => 9.5,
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

                $row = 5;

                // Section 1: Column Reference Table
                $sheet->mergeCells("A{$row}:E{$row}");
                $sheet->setCellValue("A{$row}", '1. STRUKTUR KOLOM & ATURAN PENGISIAN');
                $sheet->getRowDimension($row)->setRowHeight(22);
                $sheet->getStyle("A{$row}:E{$row}")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 10.5,
                        'color' => ['rgb' => '09090B'],
                    ],
                    'alignment' => ['vertical' => Alignment::VERTICAL_CENTER],
                ]);
                $row++;

                $guideHeaders = ['Nama Kolom (Baris 1)', 'Label', 'Status', 'Format / Contoh', 'Keterangan'];
                foreach ($guideHeaders as $i => $hText) {
                    $col = Coordinate::stringFromColumnIndex($i + 1);
                    $sheet->setCellValue("{$col}{$row}", $hText);
                }
                $sheet->getRowDimension($row)->setRowHeight(24);
                $sheet->getStyle("A{$row}:E{$row}")->applyFromArray([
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
                        'bottom' => [
                            'borderStyle' => Border::BORDER_MEDIUM,
                            'color' => ['rgb' => '15803D'],
                        ],
                    ],
                ]);
                $row++;

                $colSpecStart = $row;
                $colList = ! empty($columns)
                    ? $columns
                    : array_map(fn (string $key) => [
                        'key' => $key,
                        'label' => $key,
                        'required' => true,
                        'example' => '-',
                        'help' => 'Isi sesuai format data.',
                    ], $this->headings);

                foreach ($colList as $idx => $col) {
                    $isRequired = (bool) ($col['required'] ?? true);
                    $sheet->setCellValueExplicit("A{$row}", (string) $col['key'], \PhpOffice\PhpSpreadsheet\Cell\DataType::TYPE_STRING);
                    $sheet->setCellValue("B{$row}", (string) ($col['label'] ?? $col['key']));
                    $sheet->setCellValue("C{$row}", $isRequired ? 'Wajib' : 'Opsional');
                    $sheet->setCellValueExplicit("D{$row}", (string) ($col['example'] ?? '-'), \PhpOffice\PhpSpreadsheet\Cell\DataType::TYPE_STRING);
                    $sheet->setCellValue("E{$row}", (string) ($col['help'] ?? '-'));

                    $sheet->getRowDimension($row)->setRowHeight(24);
                    $sheet->getStyle("A{$row}")->getFont()->setBold(true);
                    $sheet->getStyle("C{$row}")->getFont()
                        ->setBold(true)
                        ->getColor()->setRGB($isRequired ? '15803D' : '71717A');
                    $sheet->getStyle("C{$row}")->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);

                    if ($idx % 2 === 1) {
                        $sheet->getStyle("A{$row}:E{$row}")->getFill()
                            ->setFillType(Fill::FILL_SOLID)
                            ->getStartColor()->setRGB('FAFAFA');
                    }
                    $row++;
                }

                $colSpecEnd = $row - 1;
                $sheet->getStyle("A{$colSpecStart}:E{$colSpecEnd}")->applyFromArray([
                    'font' => ['name' => 'Arial', 'size' => 9.5],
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

                // Section 2: Sample Rows (Visual Reference)
                if (! empty($sampleRows)) {
                    $row++;
                    $sampleLastCol = Coordinate::stringFromColumnIndex(max(1, count($this->headings)));
                    $sheet->mergeCells("A{$row}:{$lastCol}{$row}");
                    $sheet->setCellValue("A{$row}", '2. CONTOH PENGISIAN DATA (REFERENSI — SALIN FORMAT KE TAB "DATA IMPORT")');
                    $sheet->getRowDimension($row)->setRowHeight(22);
                    $sheet->getStyle("A{$row}")->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'bold' => true,
                            'size' => 10.5,
                            'color' => ['rgb' => '09090B'],
                        ],
                        'alignment' => ['vertical' => Alignment::VERTICAL_CENTER],
                    ]);
                    $row++;

                    foreach ($this->headings as $i => $hKey) {
                        $col = Coordinate::stringFromColumnIndex($i + 1);
                        $sheet->setCellValue("{$col}{$row}", $hKey);
                    }
                    $sheet->getRowDimension($row)->setRowHeight(24);
                    $sheet->getStyle("A{$row}:{$sampleLastCol}{$row}")->applyFromArray([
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
                        'alignment' => ['vertical' => Alignment::VERTICAL_CENTER],
                        'borders' => [
                            'bottom' => [
                                'borderStyle' => Border::BORDER_MEDIUM,
                                'color' => ['rgb' => '15803D'],
                            ],
                        ],
                    ]);
                    $row++;

                    $sampleStart = $row;
                    foreach ($sampleRows as $sRow) {
                        foreach ($sRow as $i => $val) {
                            $col = Coordinate::stringFromColumnIndex($i + 1);
                            $sheet->setCellValueExplicit(
                                "{$col}{$row}",
                                (string) $val,
                                \PhpOffice\PhpSpreadsheet\Cell\DataType::TYPE_STRING,
                            );
                        }
                        $sheet->getRowDimension($row)->setRowHeight(22);
                        $row++;
                    }
                    $sampleEnd = $row - 1;
                    $sheet->getStyle("A{$sampleStart}:{$sampleLastCol}{$sampleEnd}")->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'size' => 9.5,
                            'color' => ['rgb' => '18181B'],
                        ],
                        'fill' => [
                            'fillType' => Fill::FILL_SOLID,
                            'startColor' => ['rgb' => 'F7F7F7'],
                        ],
                        'alignment' => [
                            'vertical' => Alignment::VERTICAL_CENTER,
                            'wrapText' => true,
                        ],
                        'borders' => [
                            'allBorders' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => ['rgb' => 'D4D4D8'],
                            ],
                        ],
                    ]);
                }

                // Section 3: Important Notes
                $row++;
                $sectionNum = ! empty($sampleRows) ? '3' : '2';
                $sheet->mergeCells("A{$row}:{$lastCol}{$row}");
                $sheet->setCellValue("A{$row}", "{$sectionNum}. CATATAN PENTING SEBELUM UNGGAH");
                $sheet->getRowDimension($row)->setRowHeight(22);
                $sheet->getStyle("A{$row}")->applyFromArray([
                    'font' => [
                        'name' => 'Arial',
                        'bold' => true,
                        'size' => 10.5,
                        'color' => ['rgb' => '09090B'],
                    ],
                    'alignment' => ['vertical' => Alignment::VERTICAL_CENTER],
                ]);
                $row++;

                foreach ($notes as $idx => $note) {
                    $sheet->mergeCells("A{$row}:{$lastCol}{$row}");
                    $sheet->setCellValue("A{$row}", ($idx + 1).'.  '.$note);
                    $sheet->getRowDimension($row)->setRowHeight(21);
                    $sheet->getStyle("A{$row}:{$lastCol}{$row}")->applyFromArray([
                        'font' => [
                            'name' => 'Arial',
                            'size' => 9.5,
                            'color' => ['rgb' => '3F3F46'],
                        ],
                        'alignment' => [
                            'vertical' => Alignment::VERTICAL_CENTER,
                            'wrapText' => true,
                        ],
                    ]);
                    $row++;
                }

                // Column widths for crisp readability
                $sheet->getColumnDimension('A')->setWidth(26);
                $sheet->getColumnDimension('B')->setWidth(26);
                $sheet->getColumnDimension('C')->setWidth(15);
                $sheet->getColumnDimension('D')->setWidth(30);
                $sheet->getColumnDimension('E')->setWidth(52);
                for ($c = 6; $c <= $totalCols; $c++) {
                    $sheet->getColumnDimension(Coordinate::stringFromColumnIndex($c))->setWidth(18);
                }

                $sheet->setShowGridlines(false);
                $pageSetup = $sheet->getPageSetup();
                $pageSetup->setPaperSize(\PhpOffice\PhpSpreadsheet\Worksheet\PageSetup::PAPERSIZE_A4);
                $pageSetup->setOrientation(\PhpOffice\PhpSpreadsheet\Worksheet\PageSetup::ORIENTATION_LANDSCAPE);
                $pageSetup->setFitToWidth(1);
                $pageSetup->setFitToHeight(0);
            },
        ];
    }
}
