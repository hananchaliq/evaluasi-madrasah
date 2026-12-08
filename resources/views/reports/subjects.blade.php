@extends('reports.layouts.official')

@section('title', 'Laporan Data Mata Pelajaran — MAKN Ende')
@section('doc_title', 'LAPORAN DATA MATA PELAJARAN')
@section('doc_subtitle', 'Daftar mata pelajaran madrasah beserta kelompok kategori dan total penugasan mengajar')

@section('summary')
    @php
        $totalSubjects = $subjects->count();
        $totalCategories = $subjects->pluck('subject_category_id')->filter()->unique()->count();
        $totalAssignments = $subjects->sum('teaching_assignments_count');
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 36%;">
                <div class="kpi-label">Total Mata Pelajaran</div>
                <div class="kpi-value">{{ number_format($totalSubjects, 0, ',', '.') }}</div>
                <div class="kpi-sub">Mapel terdaftar di kurikulum</div>
            </td>
            <td style="width: 32%;">
                <div class="kpi-label">Kategori Rumpun</div>
                <div class="kpi-value">{{ number_format($totalCategories, 0, ',', '.') }}</div>
                <div class="kpi-sub">Kelompok kategori mapel</div>
            </td>
            <td style="width: 32%;">
                <div class="kpi-label">Total Penugasan</div>
                <div class="kpi-value">{{ number_format($totalAssignments, 0, ',', '.') }}</div>
                <div class="kpi-sub">Distribusi mengajar aktif</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Daftar Mata Pelajaran</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 40px;">No</th>
                <th>Nama Mata Pelajaran</th>
                <th class="text-center" style="width: 26%;">Kategori</th>
                <th class="text-center" style="width: 18%;">Penugasan</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($subjects as $subject)
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td class="font-bold">{{ $subject->nama }}</td>
                    <td class="text-center">
                        <span class="badge badge-neutral">{{ $subject->subjectCategory?->nama ?? '-' }}</span>
                    </td>
                    <td class="text-center score-good">{{ number_format($subject->teaching_assignments_count ?? 0, 0, ',', '.') }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="4" class="empty-cell">Tidak ada data mata pelajaran pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
