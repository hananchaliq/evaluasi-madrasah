@extends('reports.layouts.official')

@section('title', 'Laporan Hasil Evaluasi — MAKN Ende')
@section('doc_title', 'LAPORAN HASIL EVALUASI PEMBELAJARAN')
@section('doc_subtitle', 'Rekapitulasi respons evaluasi pembelajaran siswa dengan perlindungan identitas anonim')

@section('summary')
    @php
        $totalEvaluations = $evaluations->count();
        $submittedItems = $evaluations->where('status', 'submitted');
        $submittedCount = $submittedItems->count();
        $draftCount = $evaluations->where('status', 'draft')->count();
        $avgScore = $submittedCount > 0 ? round((float) $submittedItems->avg('average_score'), 2) : null;

        $predicate = 'Belum ada data';
        if ($avgScore !== null) {
            $predicate = $avgScore >= 4.25
                ? 'Sangat Baik'
                : ($avgScore >= 3.5 ? 'Baik' : ($avgScore >= 2.75 ? 'Cukup' : 'Perlu Pembinaan'));
        }
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 28%;">
                <div class="kpi-label">Rata-rata Skor Terkirim</div>
                <div class="kpi-value">{{ $avgScore !== null ? number_format($avgScore, 2, ',', '.') : '-' }} <span style="font-size: 9px; font-weight: 400; color: #a1a1aa;">/ 5,00</span></div>
                <div class="kpi-sub">Predikat: {{ $predicate }}</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Total Evaluasi</div>
                <div class="kpi-value">{{ number_format($totalEvaluations, 0, ',', '.') }}</div>
                <div class="kpi-sub">Seluruh catatan periode</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Terkirim (Submitted)</div>
                <div class="kpi-value" style="color: #15803d;">{{ number_format($submittedCount, 0, ',', '.') }}</div>
                <div class="kpi-sub">Masuk perhitungan skor</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Draft Tertunda</div>
                <div class="kpi-value" style="color: {{ $draftCount > 0 ? '#b45309' : '#09090b' }};">{{ number_format($draftCount, 0, ',', '.') }}</div>
                <div class="kpi-sub">Belum dikirim final</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Rincian Catatan Evaluasi</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 30px;">No</th>
                <th style="width: 15%;">Responden</th>
                <th style="width: 23%;">Guru</th>
                <th style="width: 23%;">Mata Pelajaran</th>
                <th class="text-right" style="width: 10%;">Skor</th>
                <th class="text-center" style="width: 11%;">Status</th>
                <th class="text-center" style="width: 13%;">Tanggal</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($evaluations as $e)
                @php
                    $subjects = $e->teacher?->teachingAssignments
                        ?->where('academic_year_id', $e->academic_year_id)
                        ->where('semester_id', $e->semester_id)
                        ->when($e->student?->kelas_id, fn ($c) => $c->where('kelas_id', $e->student->kelas_id))
                        ->pluck('subject.nama')
                        ->filter()
                        ->unique()
                        ->join(', ') ?: '-';

                    $studentLabel = $e->evaluationPeriod?->is_anonymous
                        ? 'Anonim'
                        : ($e->student?->nama ?? '-');

                    $score = $e->average_score !== null ? (float) $e->average_score : null;
                    $scoreClass = $score === null
                        ? 'muted'
                        : ($score >= 4.0 ? 'score-good' : ($score >= 3.0 ? 'score-mid' : 'score-low'));
                @endphp
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td>
                        @if ($e->evaluationPeriod?->is_anonymous)
                            <span class="badge badge-neutral">Anonim</span>
                        @else
                            {{ $studentLabel }}
                        @endif
                    </td>
                    <td class="font-bold">{{ $e->teacher?->nama ?? '-' }}</td>
                    <td>{{ $subjects }}</td>
                    <td class="text-right {{ $scoreClass }}">
                        {{ $score !== null ? number_format($score, 2, ',', '.') : '-' }}
                    </td>
                    <td class="text-center">
                        <span class="badge {{ $e->status === 'submitted' ? 'badge-green' : 'badge-amber' }}">
                            {{ $e->status === 'submitted' ? 'Terkirim' : 'Draft' }}
                        </span>
                    </td>
                    <td class="text-center muted">
                        {{ ($e->submitted_at ?? $e->created_at)?->format('d/m/Y H:i') ?? '-' }}
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="7" class="empty-cell">Tidak ada data evaluasi pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection

@section('closing_note', 'Pada periode dengan mode anonim aktif, identitas siswa disembunyikan secara otomatis sebagai "Anonim" untuk menjamin objektivitas dan kerahasiaan responden.')
