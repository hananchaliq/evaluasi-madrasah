@extends('reports.layouts.official')

@section('title', 'Laporan Data Guru — MAKN Ende')
@section('doc_title', 'LAPORAN DATA GURU')
@section('doc_subtitle', 'Daftar profil pendidik, akun akses portal guru, penugasan mengajar, dan jumlah evaluasi')

@section('summary')
    @php
        $totalTeachers = $teachers->count();
        $totalAssignments = $teachers->sum('teaching_assignments_count');
        $totalEvaluations = $teachers->sum('evaluations_count');
        $withAccounts = $teachers->filter(fn ($t) => ! empty($t->user?->email))->count();
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 28%;">
                <div class="kpi-label">Total Guru Terdaftar</div>
                <div class="kpi-value">{{ number_format($totalTeachers, 0, ',', '.') }}</div>
                <div class="kpi-sub">{{ number_format($withAccounts, 0, ',', '.') }} memiliki akun login</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Total Penugasan</div>
                <div class="kpi-value">{{ number_format($totalAssignments, 0, ',', '.') }}</div>
                <div class="kpi-sub">Kelas &amp; mapel diampu</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Evaluasi Diterima</div>
                <div class="kpi-value">{{ number_format($totalEvaluations, 0, ',', '.') }}</div>
                <div class="kpi-sub">Total respons evaluasi</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Rerata Penugasan</div>
                <div class="kpi-value">{{ $totalTeachers > 0 ? number_format($totalAssignments / $totalTeachers, 1, ',', '.') : '0,0' }}</div>
                <div class="kpi-sub">Penugasan per guru</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Daftar Lengkap Guru</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 34px;">No</th>
                <th style="width: 28%;">Nama Guru</th>
                <th style="width: 20%;">NIP</th>
                <th style="width: 26%;">Email Login</th>
                <th class="text-center" style="width: 11%;">Penugasan</th>
                <th class="text-center" style="width: 10%;">Evaluasi</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($teachers as $teacher)
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td class="font-bold">{{ $teacher->nama }}</td>
                    <td>{{ $teacher->nip ?: '-' }}</td>
                    <td>{{ $teacher->user?->email ?? '-' }}</td>
                    <td class="text-center font-bold">{{ number_format($teacher->teaching_assignments_count, 0, ',', '.') }}</td>
                    <td class="text-center score-good">{{ number_format($teacher->evaluations_count, 0, ',', '.') }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" class="empty-cell">Tidak ada data guru pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
