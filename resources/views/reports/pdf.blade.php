@extends('reports.layouts.official')

@php
    $printedAt = $report['generatedAt'] ?? now();
    $labelHeader = match ($reportType) {
        'teacher' => 'Guru',
        'class' => 'Kelas',
        'subject' => 'Mata Pelajaran',
        'category' => 'Kategori Mapel',
        default => 'Entitas',
    };

    $fmtScore = fn ($value) => $value === null ? '-' : number_format((float) $value, 2, ',', '.');
    $fmtNumber = fn ($value) => $value === null ? '-' : number_format((float) $value, 0, ',', '.');
    $fmtPercent = fn ($value) => $value === null ? '-' : number_format((float) $value, 1, ',', '.') . '%';
    $fmtRange = fn ($from, $to) => sprintf('%s s.d. %s', $from, $to);

    $getPredicate = function ($score): array {
        if ($score === null || (float) $score <= 0) {
            return ['label' => 'Belum ada data', 'badge' => 'badge-neutral', 'scoreClass' => 'muted'];
        }
        $val = (float) $score;
        if ($val >= 4.25) {
            return ['label' => 'Sangat Baik', 'badge' => 'badge-green', 'scoreClass' => 'score-good'];
        }
        if ($val >= 3.5) {
            return ['label' => 'Baik', 'badge' => 'badge-green', 'scoreClass' => 'score-good'];
        }
        if ($val >= 2.75) {
            return ['label' => 'Cukup', 'badge' => 'badge-amber', 'scoreClass' => 'score-mid'];
        }

        return ['label' => 'Perlu Pembinaan', 'badge' => 'badge-red', 'scoreClass' => 'score-low'];
    };

    $overallPred = $getPredicate($summary['average_score'] ?? null);
@endphp

@section('title', $report['title'] . ' — MAKN Ende')
@section('doc_title', mb_strtoupper($report['title']))
@section('doc_subtitle', $report['description'])

@section('custom_meta')
    <div>Institusi: <strong>{{ $report['institution'] }}</strong></div>
    <div>Skala Penilaian: <strong>1,00 (STS) &ndash; 5,00 (SS)</strong></div>
@endsection

@section('filters')
    @if (! empty($filterLabels))
        <div class="filter-strip">
            <strong>Filter Aktif:</strong>
            @foreach ($filterLabels as $filter)
                @if (! $loop->first)
                    <span class="filter-sep">&middot;</span>
                @endif
                <span>{{ $filter['label'] }}: <strong>{{ $filter['value'] }}</strong></span>
            @endforeach
        </div>
    @endif
@endsection

@section('summary')
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 28%;">
                <div class="kpi-label">Rata-rata Skor</div>
                <div class="kpi-value">{{ $fmtScore($summary['average_score']) }} <span style="font-size: 9px; font-weight: 400; color: #a1a1aa;">/ 5,00</span></div>
                <div class="kpi-sub">Predikat: {{ $overallPred['label'] }}</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Skor Tertinggi</div>
                <div class="kpi-value" style="color: #15803d;">{{ $fmtScore($summary['highest_score']) }}</div>
                <div class="kpi-sub">Capaian terbaik</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Skor Terendah</div>
                <div class="kpi-value">{{ $fmtScore($summary['lowest_score']) }}</div>
                <div class="kpi-sub">Area peningkatan</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Total Respons</div>
                <div class="kpi-value">{{ $fmtNumber($summary['total_responses']) }}</div>
                <div class="kpi-sub">Evaluasi berstatus terkirim</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">
        @if ($reportType === 'evaluation_period')
            Rincian Per Periode Evaluasi
        @else
            Rincian Evaluasi Per {{ $labelHeader }}
        @endif
    </div>

    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 32px;">No</th>
                @if ($reportType === 'evaluation_period')
                    <th style="width: 22%;">Periode</th>
                    <th style="width: 15%;">Tahun / Semester</th>
                    <th style="width: 17%;">Rentang Tanggal</th>
                    <th class="text-center" style="width: 13%;">Status</th>
                    <th class="text-right" style="width: 9%;">Rata-rata</th>
                    <th class="text-right" style="width: 11%;">Respons</th>
                    <th class="text-right" style="width: 9%;">Tingkat</th>
                @else
                    <th>{{ $labelHeader }}</th>
                    <th class="text-right" style="width: 13%;">Rata-rata Skor</th>
                    <th class="text-center" style="width: 14%;">Predikat</th>
                    <th class="text-right" style="width: 12%;">Skor Tertinggi</th>
                    <th class="text-right" style="width: 12%;">Skor Terendah</th>
                    <th class="text-right" style="width: 12%;">Total Respons</th>
                @endif
            </tr>
        </thead>
        <tbody>
            @forelse ($statistics as $index => $row)
                @php
                    $rowPred = $getPredicate($row['average_score'] ?? null);
                @endphp
                <tr>
                    <td class="text-center muted">{{ $index + 1 }}</td>
                    @if ($reportType === 'evaluation_period')
                        <td class="font-bold">{{ $row['label'] }}</td>
                        <td>{{ $row['academic_year'] }} / {{ $row['semester'] }}</td>
                        <td class="muted">{{ $fmtRange($row['start_date'], $row['end_date']) }}</td>
                        <td class="text-center">
                            <span class="badge {{ $row['is_active'] ? 'badge-green' : 'badge-neutral' }}">
                                {{ $row['is_active'] ? 'Aktif' : 'Nonaktif' }}
                            </span>
                            @if ($row['is_locked'])
                                <span class="badge badge-amber">Terkunci</span>
                            @endif
                        </td>
                        <td class="text-right {{ $rowPred['scoreClass'] }}">{{ $fmtScore($row['average_score']) }}</td>
                        <td class="text-right">
                            {{ $fmtNumber($row['total_responses']) }} / {{ $fmtNumber($row['expected_responses']) }}
                        </td>
                        <td class="text-right font-bold">{{ $fmtPercent($row['response_rate']) }}</td>
                    @else
                        <td class="font-bold">{{ $row['label'] }}</td>
                        <td class="text-right {{ $rowPred['scoreClass'] }}">{{ $fmtScore($row['average_score']) }}</td>
                        <td class="text-center">
                            <span class="badge {{ $rowPred['badge'] }}">{{ $rowPred['label'] }}</span>
                        </td>
                        <td class="text-right">{{ $fmtScore($row['highest_score']) }}</td>
                        <td class="text-right">{{ $fmtScore($row['lowest_score']) }}</td>
                        <td class="text-right font-bold">{{ $fmtNumber($row['total_responses']) }}</td>
                    @endif
                </tr>
            @empty
                <tr>
                    <td colspan="{{ $reportType === 'evaluation_period' ? 8 : 7 }}" class="empty-cell">
                        Belum ada data laporan evaluasi untuk filter ini.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection

@section('closing_note', 'Predikat skor: Sangat Baik (>= 4,25), Baik (3,50–4,24), Cukup (2,75–3,49), Perlu Pembinaan (< 2,75). Seluruh data dihitung dari respons evaluasi siswa berstatus terkirim final.')
