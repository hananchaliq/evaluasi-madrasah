@extends('reports.layouts.official')

@section('title', 'Laporan Data Siswa — MAKN Ende')
@section('doc_title', 'LAPORAN DATA SISWA')
@section('doc_subtitle', 'Daftar peserta didik, penempatan kelas, akun portal siswa, dan partisipasi evaluasi')

@section('summary')
    @php
        $totalStudents = $students->count();
        $totalClasses = $students->pluck('kelas_id')->filter()->unique()->count();
        $totalEvaluations = $students->sum('evaluations_count');
        $withAccounts = $students->filter(fn ($s) => ! empty($s->user?->email))->count();
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 28%;">
                <div class="kpi-label">Total Siswa</div>
                <div class="kpi-value">{{ number_format($totalStudents, 0, ',', '.') }}</div>
                <div class="kpi-sub">{{ number_format($withAccounts, 0, ',', '.') }} memiliki akun aktif</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Rombongan Belajar</div>
                <div class="kpi-value">{{ number_format($totalClasses, 0, ',', '.') }}</div>
                <div class="kpi-sub">Kelas tercakup</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Total Evaluasi Diisi</div>
                <div class="kpi-value">{{ number_format($totalEvaluations, 0, ',', '.') }}</div>
                <div class="kpi-sub">Seluruh formulir evaluasi</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Cakupan Akun</div>
                <div class="kpi-value">{{ $totalStudents > 0 ? number_format(($withAccounts / $totalStudents) * 100, 1, ',', '.') : '0,0' }}%</div>
                <div class="kpi-sub">Siap masuk portal siswa</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Daftar Lengkap Siswa</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 34px;">No</th>
                <th style="width: 27%;">Nama Siswa</th>
                <th style="width: 16%;">NIS</th>
                <th style="width: 28%;">Email Login</th>
                <th class="text-center" style="width: 14%;">Kelas</th>
                <th class="text-center" style="width: 10%;">Evaluasi</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($students as $student)
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td class="font-bold">{{ $student->nama }}</td>
                    <td>{{ $student->nis ?: '-' }}</td>
                    <td>{{ $student->user?->email ?? '-' }}</td>
                    <td class="text-center">
                        <span class="badge badge-neutral">{{ $student->kelas?->nama ?? '-' }}</span>
                    </td>
                    <td class="text-center score-good">{{ number_format($student->evaluations_count ?? 0, 0, ',', '.') }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" class="empty-cell">Tidak ada data siswa pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
