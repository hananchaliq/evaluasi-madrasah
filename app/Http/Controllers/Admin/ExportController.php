<?php

namespace App\Http\Controllers\Admin;

use App\Exports\ClassesExport;
use App\Exports\EvaluationResultsExport;
use App\Exports\StudentsExport;
use App\Exports\SubjectsExport;
use App\Exports\TeachersExport;
use App\Exports\TeachingAssignmentsExport;
use App\Http\Controllers\Concerns\HandlesExcelExport;
use App\Http\Controllers\Controller;
use App\Models\Evaluation;
use App\Models\Kelas;
use App\Models\Student;
use App\Models\Subject;
use App\Models\Teacher;
use App\Models\TeachingAssignment;
use App\Services\AuditLogService;
use App\Services\PdfService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    use HandlesExcelExport;

    public function __construct(
        private readonly AuditLogService $auditLogService,
        private readonly PdfService $pdfService,
    ) {}

    public function index(): Response
    {
        $exports = [
            [
                'title' => 'Data Guru',
                'description' => 'Export data guru ke Excel atau PDF.',
                'module' => 'teachers',
            ],
            [
                'title' => 'Data Siswa',
                'description' => 'Export data siswa ke Excel atau PDF.',
                'module' => 'students',
            ],
            [
                'title' => 'Data Kelas',
                'description' => 'Export data kelas ke Excel atau PDF.',
                'module' => 'kelas',
            ],
            [
                'title' => 'Data Mata Pelajaran',
                'description' => 'Export data mata pelajaran ke Excel atau PDF.',
                'module' => 'subjects',
            ],
            [
                'title' => 'Penugasan Mengajar',
                'description' => 'Export data penugasan mengajar.',
                'module' => 'assignments',
            ],
            [
                'title' => 'Hasil Evaluasi',
                'description' => 'Export laporan hasil evaluasi.',
                'module' => 'evaluations',
            ],
        ];

        return Inertia::render('Admin/Exports/Index', [
            'exports' => $exports,
        ]);
    }

    public function teachersExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Guru (Excel)', $request);

        return Excel::download(
            new TeachersExport($dates['start_date'], $dates['end_date']),
            'data-guru.xlsx',
        );
    }

    public function teachersPdf(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $teachers = $this->applyDateRangeToQuery(
            Teacher::query()
                ->with('user')
                ->withCount(['teachingAssignments', 'evaluations'])
                ->orderBy('nama'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Guru (PDF)', $request);

        return $this->pdfService->download('reports.teachers', [
            'teachers' => $teachers,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-guru.pdf', 'portrait');
    }

    public function studentsExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Siswa (Excel)', $request);

        return Excel::download(
            new StudentsExport($dates['start_date'], $dates['end_date']),
            'data-siswa.xlsx',
        );
    }

    public function studentsPdf(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $students = $this->applyDateRangeToQuery(
            Student::query()
                ->with(['user', 'kelas'])
                ->withCount(['evaluations'])
                ->orderBy('nama'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Siswa (PDF)', $request);

        return $this->pdfService->download('reports.students', [
            'students' => $students,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-siswa.pdf', 'portrait');
    }

    public function kelasExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Kelas (Excel)', $request);

        return Excel::download(
            new ClassesExport($dates['start_date'], $dates['end_date']),
            'data-kelas.xlsx',
        );
    }

    public function kelasPdf(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $classes = $this->applyDateRangeToQuery(
            Kelas::query()
                ->with('tingkatan')
                ->withCount('students')
                ->orderBy('nama'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Kelas (PDF)', $request);

        return $this->pdfService->download('reports.kelas', [
            'classes' => $classes,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-kelas.pdf', 'portrait');
    }

    public function subjectsExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Mata Pelajaran (Excel)', $request);

        return Excel::download(
            new SubjectsExport($dates['start_date'], $dates['end_date']),
            'data-mata-pelajaran.xlsx',
        );
    }

    public function subjectsPdf(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $subjects = $this->applyDateRangeToQuery(
            Subject::query()
                ->with('subjectCategory')
                ->withCount('teachingAssignments')
                ->orderBy('nama'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Mata Pelajaran (PDF)', $request);

        return $this->pdfService->download('reports.subjects', [
            'subjects' => $subjects,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-mata-pelajaran.pdf', 'portrait');
    }

    public function assignmentsExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Penugasan Mengajar (Excel)', $request);

        return Excel::download(
            new TeachingAssignmentsExport($dates['start_date'], $dates['end_date']),
            'data-penugasan-mengajar.xlsx',
        );
    }

    public function assignmentsPdf(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $assignments = $this->applyDateRangeToQuery(
            TeachingAssignment::query()
                ->with(['teacher', 'subject', 'kelas', 'academicYear', 'semester'])
                ->orderByDesc('created_at'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Penugasan Mengajar (PDF)', $request);

        return $this->pdfService->download('reports.teaching-assignments', [
            'assignments' => $assignments,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-penugasan-mengajar.pdf', 'portrait');
    }

    public function evaluationsExcel(Request $request)
    {
        $dates = $this->validatedDateRange($request);

        $this->auditLogService->logExport($request->user(), 'Hasil Evaluasi (Excel)', $request);

        return Excel::download(
            new EvaluationResultsExport($dates['start_date'], $dates['end_date']),
            'data-evaluasi.xlsx',
        );
    }

    public function evaluationsPdf(Request $request)
    {
        ini_set('memory_limit', '1024M');
        set_time_limit(300);

        $dates = $this->validatedDateRange($request);

        $evaluations = $this->applyEvaluationDateRange(
            Evaluation::query()
                ->with([
                    'student.kelas',
                    'teacher.teachingAssignments.subject',
                    'evaluationPeriod:id,is_anonymous',
                ])
                ->orderByDesc('created_at'),
            $dates['start_date'],
            $dates['end_date'],
        )->get();

        $this->auditLogService->logExport($request->user(), 'Hasil Evaluasi (PDF)', $request);

        return $this->pdfService->download('reports.evaluations', [
            'evaluations' => $evaluations,
            'printedAt' => now(),
            'startDate' => $dates['start_date'],
            'endDate' => $dates['end_date'],
        ], 'laporan-data-evaluasi.pdf', 'portrait');
    }
}
