<?php

use App\Imports\AcademicYearsImport;
use App\Imports\ClassesImport;
use App\Imports\EvaluationPeriodsImport;
use App\Imports\QuestionsImport;
use App\Imports\SemestersImport;
use App\Imports\StudentsImport;
use App\Imports\SubjectCategoriesImport;
use App\Imports\SubjectsImport;
use App\Imports\TeachersImport;
use App\Imports\TeachingAssignmentsImport;
use App\Imports\TingkatansImport;

return [
    'teachers' => [
        'class' => TeachersImport::class,
        'title' => 'Guru',
        'redirect' => 'admin.teachers.index',
        'template' => ['nama', 'email', 'nip'],
    ],
    'students' => [
        'class' => StudentsImport::class,
        'title' => 'Siswa',
        'redirect' => 'admin.students.index',
        'template' => ['nama', 'email', 'kelas', 'nis'],
    ],
    'subjects' => [
        'class' => SubjectsImport::class,
        'title' => 'Mata Pelajaran',
        'redirect' => 'admin.subjects.index',
        'template' => ['nama_mapel', 'kategori'],
    ],
    'kelas' => [
        'class' => ClassesImport::class,
        'title' => 'Kelas',
        'redirect' => 'admin.kelas.index',
        'template' => ['nama_kelas', 'tingkatan'],
    ],
    'tingkatans' => [
        'class' => TingkatansImport::class,
        'title' => 'Tingkatan',
        'redirect' => 'admin.tingkatans.index',
        'template' => ['nama'],
    ],
    'subject-categories' => [
        'class' => SubjectCategoriesImport::class,
        'title' => 'Kategori Mata Pelajaran',
        'redirect' => 'admin.subject-categories.index',
        'template' => ['nama'],
    ],
    'academic-years' => [
        'class' => AcademicYearsImport::class,
        'title' => 'Tahun Akademik',
        'redirect' => 'admin.academic-years.index',
        'template' => ['nama', 'is_active'],
    ],
    'semesters' => [
        'class' => SemestersImport::class,
        'title' => 'Semester',
        'redirect' => 'admin.semesters.index',
        'template' => ['nama', 'tahun_ajaran', 'is_active'],
    ],
    'questions' => [
        'class' => QuestionsImport::class,
        'title' => 'Pertanyaan Evaluasi',
        'redirect' => 'admin.questions.index',
        'template' => ['pertanyaan', 'urutan', 'is_active'],
    ],
    'evaluation-periods' => [
        'class' => EvaluationPeriodsImport::class,
        'title' => 'Periode Evaluasi',
        'redirect' => 'admin.evaluation-periods.index',
        'template' => ['nama', 'tahun_ajaran', 'semester', 'tanggal_mulai', 'tanggal_selesai', 'is_active', 'is_locked', 'is_anonymous'],
    ],
    'teaching-assignments' => [
        'class' => TeachingAssignmentsImport::class,
        'title' => 'Penugasan Mengajar',
        'redirect' => 'admin.teaching-assignments.index',
        'template' => ['nip_guru', 'nama_mapel', 'kelas', 'tahun_ajaran', 'semester'],
    ],
];
