@extends('reports.layouts.official')

@section('title', 'Laporan Penugasan Mengajar — MAKN Ende')
@section('doc_title', 'LAPORAN PENUGASAN MENGAJAR')
@section('doc_subtitle', 'Distribusi guru pengampu mata pelajaran per kelas, tahun akademik, dan semester')

@section('summary')
    @php
        $totalAssignments = $assignments->count();
        $totalTeachers = $assignments->pluck('teacher_id')->filter()->unique()->count();
        $totalSubjects = $assignments->pluck('subject_id')->filter()->unique()->count();
        $totalClasses = $assignments->pluck('kelas_id')->filter()->unique()->count();
    @endphp
    <table class="kpi-table">
        <tr>
            <td class="kpi-lead" style="width: 28%;">
                <div class="kpi-label">Total Penugasan</div>
                <div class="kpi-value">{{ number_format($totalAssignments, 0, ',', '.') }}</div>
                <div class="kpi-sub">Jadwal pengampu terdaftar</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Guru Pengampu</div>
                <div class="kpi-value">{{ number_format($totalTeachers, 0, ',', '.') }}</div>
                <div class="kpi-sub">Pendidik terlibat</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Mata Pelajaran</div>
                <div class="kpi-value">{{ number_format($totalSubjects, 0, ',', '.') }}</div>
                <div class="kpi-sub">Mapel aktif diampu</div>
            </td>
            <td style="width: 24%;">
                <div class="kpi-label">Kelas Tercakup</div>
                <div class="kpi-value">{{ number_format($totalClasses, 0, ',', '.') }}</div>
                <div class="kpi-sub">Rombel penerima evaluasi</div>
            </td>
        </tr>
    </table>
@endsection

@section('content')
    <div class="section-heading">Rincian Penugasan Guru</div>
    <table class="data-table">
        <thead>
            <tr>
                <th class="text-center" style="width: 34px;">No</th>
                <th style="width: 27%;">Guru</th>
                <th style="width: 24%;">Mata Pelajaran</th>
                <th class="text-center" style="width: 14%;">Kelas</th>
                <th class="text-center" style="width: 15%;">Tahun Ajaran</th>
                <th class="text-center" style="width: 12%;">Semester</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($assignments as $t)
                <tr>
                    <td class="text-center muted">{{ $loop->iteration }}</td>
                    <td>
                        <div class="font-bold">{{ $t->teacher?->nama ?? '-' }}</div>
                        @if ($t->teacher?->nip)
                            <div class="muted" style="font-size: 7.5px;">NIP {{ $t->teacher->nip }}</div>
                        @endif
                    </td>
                    <td>{{ $t->subject?->nama ?? '-' }}</td>
                    <td class="text-center">
                        <span class="badge badge-neutral">{{ $t->kelas?->nama ?? '-' }}</span>
                    </td>
                    <td class="text-center">{{ $t->academicYear?->nama ?? '-' }}</td>
                    <td class="text-center">{{ $t->semester?->nama ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" class="empty-cell">Tidak ada data penugasan mengajar pada rentang filter ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
