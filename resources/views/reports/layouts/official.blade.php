<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>@yield('title', 'Laporan Resmi — MAKN Ende')</title>
    <style>
        @page {
            margin: 16mm 14mm 18mm 14mm;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'DejaVu Sans', Arial, Helvetica, sans-serif;
            font-size: 9.5px;
            line-height: 1.45;
            color: #18181b;
            background: #ffffff;
        }

        /* ── Running Footer (DomPDF fixed) ── */
        .page-footer {
            position: fixed;
            bottom: -11mm;
            left: 0;
            right: 0;
            border-top: 1px solid #e4e4e7;
            padding-top: 4px;
            font-size: 7.5px;
            color: #71717a;
        }

        .page-footer table {
            width: 100%;
            border-collapse: collapse;
        }

        .page-footer td {
            border: none;
            padding: 0;
        }

        /* ── Official Kop Surat MAKN Ende ── */
        .kop-wrap {
            border-bottom: 2.5px solid #111113;
            padding-bottom: 8px;
            margin-bottom: 2px;
        }

        .kop-accent-line {
            height: 2px;
            background: #15803d;
            margin-bottom: 14px;
        }

        .kop-table {
            width: 100%;
            border-collapse: collapse;
        }

        .kop-table td {
            vertical-align: middle;
            border: none;
            padding: 0;
        }

        .kop-logo-left {
            width: 60px;
            text-align: left;
        }

        .kop-logo-right {
            width: 60px;
            text-align: right;
        }

        .kop-logo-img {
            height: 48px;
            width: auto;
        }

        .kop-center {
            text-align: center;
            padding: 0 10px;
        }

        .kop-ministry {
            font-size: 8.5px;
            font-weight: 700;
            letter-spacing: 0.08em;
            color: #3f3f46;
            text-transform: uppercase;
        }

        .kop-school {
            font-size: 13.5px;
            font-weight: 700;
            color: #111113;
            letter-spacing: -0.01em;
            margin-top: 2px;
        }

        .kop-system {
            font-size: 8px;
            font-weight: 700;
            letter-spacing: 0.05em;
            color: #15803d;
            text-transform: uppercase;
            margin-top: 2px;
        }

        /* ── Document Title & Metadata Band ── */
        .doc-head-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12px;
        }

        .doc-head-table td {
            vertical-align: top;
            border: none;
            padding: 0;
        }

        .doc-title-box {
            border-left: 3.5px solid #15803d;
            padding-left: 10px;
        }

        .doc-title {
            font-size: 14px;
            font-weight: 700;
            color: #09090b;
            letter-spacing: -0.01em;
        }

        .doc-subtitle {
            font-size: 9px;
            color: #52525b;
            margin-top: 2px;
        }

        .doc-meta-box {
            text-align: right;
            font-size: 8.5px;
            color: #52525b;
            line-height: 1.55;
        }

        .doc-meta-box strong {
            color: #09090b;
        }

        /* ── Filter Pill Strip ── */
        .filter-strip {
            background: #f7f7f7;
            border: 1px solid #e4e4e7;
            border-radius: 4px;
            padding: 6px 10px;
            margin-bottom: 12px;
            font-size: 8.5px;
            color: #3f3f46;
        }

        .filter-strip strong {
            color: #09090b;
        }

        .filter-sep {
            color: #a1a1aa;
            margin: 0 6px;
        }

        /* ── 60-30-10 KPI Summary Band (Lead Black + Hairline White Cells) ── */
        .kpi-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 14px;
            border: 1px solid #e4e4e7;
        }

        .kpi-table td {
            padding: 9px 11px;
            vertical-align: top;
            border-right: 1px solid #e4e4e7;
            background: #ffffff;
        }

        .kpi-table td:last-child {
            border-right: none;
        }

        .kpi-table td.kpi-lead {
            background: #111113;
            color: #ffffff;
            border-right: 2px solid #15803d;
        }

        .kpi-label {
            font-size: 7.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #71717a;
            margin-bottom: 3px;
        }

        .kpi-lead .kpi-label {
            color: #a1a1aa;
        }

        .kpi-value {
            font-size: 15px;
            font-weight: 700;
            color: #09090b;
            line-height: 1.15;
        }

        .kpi-lead .kpi-value {
            color: #ffffff;
        }

        .kpi-sub {
            font-size: 7.5px;
            color: #71717a;
            margin-top: 3px;
        }

        .kpi-lead .kpi-sub {
            color: #4ade80;
            font-weight: 700;
        }

        /* ── Section Heading ── */
        .section-heading {
            font-size: 10px;
            font-weight: 700;
            color: #09090b;
            margin-bottom: 6px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }

        /* ── Crisp Data Table ── */
        .data-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8.8px;
        }

        .data-table thead {
            display: table-header-group;
        }

        .data-table tr {
            page-break-inside: avoid;
        }

        .data-table th {
            background: #111113;
            color: #ffffff;
            font-weight: 700;
            font-size: 8px;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            padding: 7px 8px;
            border: 1px solid #27272a;
            border-bottom: 2px solid #15803d;
            text-align: left;
            vertical-align: middle;
        }

        .data-table td {
            padding: 6px 8px;
            border: 1px solid #e4e4e7;
            vertical-align: top;
            color: #18181b;
        }

        .data-table tbody tr:nth-child(even) td {
            background: #fafafa;
        }

        .text-center {
            text-align: center !important;
        }

        .text-right {
            text-align: right !important;
        }

        .font-bold {
            font-weight: 700;
        }

        .muted {
            color: #71717a;
        }

        .score-good {
            font-weight: 700;
            color: #15803d;
        }

        .score-mid {
            font-weight: 700;
            color: #09090b;
        }

        .score-low {
            font-weight: 700;
            color: #b91c1c;
        }

        /* ── Status Badges ── */
        .badge {
            display: inline-block;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 7.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.03em;
        }

        .badge-green {
            background: #dcfce7;
            color: #166534;
            border: 1px solid #bbf7d0;
        }

        .badge-amber {
            background: #fef3c7;
            color: #92400e;
            border: 1px solid #fde68a;
        }

        .badge-neutral {
            background: #f4f4f5;
            color: #3f3f46;
            border: 1px solid #e4e4e7;
        }

        .badge-red {
            background: #fee2e2;
            color: #991b1b;
            border: 1px solid #fecaca;
        }

        .empty-cell {
            text-align: center;
            padding: 20px 10px !important;
            color: #71717a;
            font-style: italic;
        }

        /* ── Closing Signature & Notes Block ── */
        .closing-block {
            margin-top: 20px;
            page-break-inside: avoid;
        }

        .closing-table {
            width: 100%;
            border-collapse: collapse;
        }

        .closing-table td {
            border: none;
            vertical-align: top;
            padding: 0;
        }

        .note-box {
            width: 60%;
            padding-right: 16px;
        }

        .note-inner {
            background: #f7f7f7;
            border: 1px solid #e4e4e7;
            border-left: 3px solid #15803d;
            border-radius: 3px;
            padding: 8px 10px;
            font-size: 8px;
            color: #52525b;
            line-height: 1.5;
        }

        .note-inner strong {
            color: #09090b;
        }

        .sign-box {
            width: 40%;
            text-align: center;
            font-size: 8.8px;
            color: #18181b;
        }

        .sign-space {
            height: 44px;
        }

        .sign-line {
            display: inline-block;
            min-width: 165px;
            border-bottom: 1px solid #111113;
            padding-bottom: 2px;
            font-weight: 700;
            color: #09090b;
        }

        .sign-nip {
            font-size: 8px;
            color: #52525b;
            margin-top: 2px;
        }
    </style>
    @yield('extra_styles')
</head>
<body>
    @php
        $logoMadrasahPath = public_path('images/logo-madrasah-pdf.png');
        $logoLembagaPath = public_path('images/logo-lembaga-pdf.png');

        $logoMadrasahSrc = is_file($logoMadrasahPath)
            ? 'data:image/png;base64,' . base64_encode(file_get_contents($logoMadrasahPath))
            : null;
        $logoLembagaSrc = is_file($logoLembagaPath)
            ? 'data:image/png;base64,' . base64_encode(file_get_contents($logoLembagaPath))
            : null;

        $printedCarbon = isset($printedAt)
            ? \Carbon\Carbon::parse($printedAt)->locale('id')
            : \Carbon\Carbon::now()->locale('id');

        $periodFilterText = 'Semua Periode';
        if (! empty($startDate) && ! empty($endDate)) {
            $periodFilterText = \Carbon\Carbon::parse($startDate)->format('d/m/Y') . ' s.d. ' . \Carbon\Carbon::parse($endDate)->format('d/m/Y');
        } elseif (! empty($startDate)) {
            $periodFilterText = 'Mulai ' . \Carbon\Carbon::parse($startDate)->format('d/m/Y');
        } elseif (! empty($endDate)) {
            $periodFilterText = 'Sampai ' . \Carbon\Carbon::parse($endDate)->format('d/m/Y');
        }
    @endphp

    {{-- Running Footer --}}
    <div class="page-footer">
        <table>
            <tr>
                <td>MAKN Ende &mdash; Sistem Evaluasi Pembelajaran Madrasah</td>
                <td class="text-right">Dicetak {{ $printedCarbon->translatedFormat('d F Y, H:i') }} WITA</td>
            </tr>
        </table>
    </div>

    {{-- Official Dual-Logo MAKN Ende Kop Surat --}}
    <div class="kop-wrap">
        <table class="kop-table">
            <tr>
                <td class="kop-logo-left">
                    @if ($logoMadrasahSrc)
                        <img src="{{ $logoMadrasahSrc }}" alt="Logo MAKN Ende" class="kop-logo-img">
                    @endif
                </td>
                <td class="kop-center">
                    <div class="kop-ministry">Kementerian Agama Republik Indonesia</div>
                    <div class="kop-school">Madrasah Aliyah Kejuruan Negeri (MAKN) Ende</div>
                    <div class="kop-system">Sistem Evaluasi Pembelajaran Madrasah &middot; Penjaminan Mutu Akademik</div>
                </td>
                <td class="kop-logo-right">
                    @if ($logoLembagaSrc)
                        <img src="{{ $logoLembagaSrc }}" alt="Logo Lembaga" class="kop-logo-img">
                    @endif
                </td>
            </tr>
        </table>
    </div>
    <div class="kop-accent-line"></div>

    {{-- Document Title & Print Meta --}}
    <table class="doc-head-table">
        <tr>
            <td style="width: 64%;">
                <div class="doc-title-box">
                    <div class="doc-title">@yield('doc_title')</div>
                    @hasSection('doc_subtitle')
                        <div class="doc-subtitle">@yield('doc_subtitle')</div>
                    @endif
                </div>
            </td>
            <td style="width: 36%;" class="doc-meta-box">
                <div>Tanggal Cetak: <strong>{{ $printedCarbon->translatedFormat('d F Y, H:i') }} WITA</strong></div>
                @hasSection('custom_meta')
                    @yield('custom_meta')
                @else
                    <div>Rentang Filter: <strong>{{ $periodFilterText }}</strong></div>
                @endif
            </td>
        </tr>
    </table>

    @yield('filters')
    @yield('summary')
    @yield('content')

    {{-- Closing Notes & Signature Block --}}
    <div class="closing-block">
        <table class="closing-table">
            <tr>
                <td class="note-box">
                    <div class="note-inner">
                        <strong>Catatan Dokumen:</strong>
                        @yield('closing_note', 'Dokumen ini dihasilkan secara otomatis dari Sistem Evaluasi Pembelajaran MAKN Ende dan sah digunakan untuk keperluan administrasi serta penjaminan mutu internal madrasah.')
                    </div>
                </td>
                <td class="sign-box">
                    <div>Ende, {{ $printedCarbon->translatedFormat('d F Y') }}</div>
                    <div>Mengetahui, Kepala MAKN Ende</div>
                    <div class="sign-space"></div>
                    <div class="sign-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                    <div class="sign-nip">NIP. ........................................</div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
