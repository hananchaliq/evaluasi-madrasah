@extends('reports.layouts.official')

@section('title', 'Laporan Data Kelas — MAKN Ende')
@section('doc_title', 'LAPORAN DATA KELAS')
@section('doc_subtitle', 'Rekapitulasi rombongan belajar, tingkatan kelas, dan jumlah peserta didik per kelas')

@section('summary')
    @php
        $totalClasses = $classes->count();
        $totalLevels = $classes->pluck('tingkatan_id')->filter()->unique()->count();
        $totalStudents = $classes->sum('students_count');
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 36%;">
                <div class="kpi-label">Total Rombongan Belajar</div>
                <div class="kpi-value">{{ number_format($totalClasses, 0, ',', '.') }}</div>
                <div class="kpi-sub">Kelas terdaftar di sistem</div>
            </td>
            <td style="width: 32%;">
                <div class="kpi-label">Jumlah Tingkatan</div>
                <div class="kpi-value">{{ number_format($totalLevels, 0, ',', '.') }}</div>
                <div class="kpi-sub">Kelompok tingkat kelas</div>
            </td>
            <td style="width: 32%;">
                <div class="kpi-label">Total Siswa</div>
                <div class="kpi-value">{{ number_format($totalStudents, 0, ',', '.') }}</div>
                <div class="kpi-sub">Tersebar di seluruh rombel</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Daftar Rombongan Belajar</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 40px;">No</th>
                <th>Nama Kelas</th>
                <th class="text-center" style="width: 22%;">Tingkatan</th>
                <th class="text-center" style="width: 22%;">Jumlah Siswa</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($classes as $class)
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td class="font-bold">{{ $class->nama }}</td>
                    <td class="text-center">
                        <span class="badge badge-neutral">{{ $class->tingkatan?->nama ?? '-' }}</span>
                    </td>
                    <td class="text-center score-good">{{ number_format($class->students_count ?? 0, 0, ',', '.') }} Siswa</td>
                </tr>
            @empty
                <tr>
                    <td colspan="4" class="empty-cell">Tidak ada data kelas pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
