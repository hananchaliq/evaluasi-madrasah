<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Models\Evaluation;
use App\Models\EvaluationPeriod;
use App\Models\TeachingAssignment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $teacher = $request->user()->teacher;

        if (! $teacher) {
            abort(403, 'Profil guru tidak ditemukan.');
        }

        $activePeriod = EvaluationPeriod::query()
            ->with(['academicYear:id,nama', 'semester:id,nama'])
            ->where('is_active', true)
            ->first();

        $stats = [
            'total_evaluations' => 0,
            'average_score' => 0,
        ];

        $teachingSummary = [
            'classes' => [],
            'subjects' => [],
            'total_assignments' => 0,
            'total_classes' => 0,
            'total_subjects' => 0,
        ];

        if ($activePeriod) {
            $evaluations = Evaluation::where('teacher_id', $teacher->id)
                ->where('evaluation_period_id', $activePeriod->id)
                ->where('status', Evaluation::STATUS_SUBMITTED);

            $stats['total_evaluations'] = $evaluations->count();
            $stats['average_score'] = $evaluations->avg('average_score')
                ? round($evaluations->avg('average_score'), 2)
                : 0;

            $assignments = TeachingAssignment::query()
                ->with(['kelas:id,nama', 'subject:id,nama'])
                ->where('teacher_id', $teacher->id)
                ->where('academic_year_id', $activePeriod->academic_year_id)
                ->where('semester_id', $activePeriod->semester_id)
                ->get();

            $classes = $assignments
                ->pluck('kelas.nama')
                ->filter()
                ->unique()
                ->sort()
                ->values()
                ->all();

            $subjects = $assignments
                ->pluck('subject.nama')
                ->filter()
                ->unique()
                ->sort()
                ->values()
                ->all();

            $teachingSummary = [
                'classes' => $classes,
                'subjects' => $subjects,
                'total_assignments' => $assignments->count(),
                'total_classes' => count($classes),
                'total_subjects' => count($subjects),
            ];
        }

        return Inertia::render('Teacher/Dashboard', [
            'teacher' => $teacher,
            'activePeriod' => $activePeriod,
            'stats' => $stats,
            'teachingSummary' => $teachingSummary,
        ]);
    }
}
