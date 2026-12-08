<?php

namespace Tests\Feature\Admin;

use App\Models\AcademicYear;
use App\Models\Evaluation;
use App\Models\EvaluationAnswer;
use App\Models\EvaluationPeriod;
use App\Models\Kelas;
use App\Models\Question;
use App\Models\Semester;
use App\Models\Student;
use App\Models\Subject;
use App\Models\SubjectCategory;
use App\Models\Teacher;
use App\Models\TeachingAssignment;
use App\Models\Tingkatan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AnalyticsMonitoringRankingsReportsTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    private function seedEvaluationDataset(): array
    {
        $ay1 = AcademicYear::create(['nama' => '2025/2026', 'is_active' => false]);
        $ay2 = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);

        $sem1 = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay1->id, 'is_active' => false]);
        $sem2 = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay2->id, 'is_active' => true]);

        $period1 = EvaluationPeriod::create([
            'nama' => 'Periode 2025',
            'academic_year_id' => $ay1->id,
            'semester_id' => $sem1->id,
            'start_date' => '2025-07-01',
            'end_date' => '2025-12-31',
            'is_active' => false,
        ]);

        $period2 = EvaluationPeriod::create([
            'nama' => 'Periode 2026',
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
            'start_date' => '2026-07-01',
            'end_date' => '2026-12-31',
            'is_active' => true,
        ]);

        $tingkatan = Tingkatan::create(['nama' => 'XI']);
        $kelas = Kelas::create(['nama' => 'XI RPL', 'tingkatan_id' => $tingkatan->id]);

        $cat = SubjectCategory::create(['nama' => 'Produktif']);
        $sub1 = Subject::create(['nama' => 'Pemrograman Web', 'subject_category_id' => $cat->id]);
        $sub2 = Subject::create(['nama' => 'Basis Data', 'subject_category_id' => $cat->id]);

        $teacher1 = Teacher::create(['nama' => 'Pak Guru Hebat', 'nip' => '1001']);
        $teacher2 = Teacher::create(['nama' => 'Bu Guru Baik', 'nip' => '1002']);

        // teacher1 teaches 2 subjects in the same kelas (still only 1 evaluation per student!)
        TeachingAssignment::create([
            'teacher_id' => $teacher1->id,
            'subject_id' => $sub1->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
        ]);
        TeachingAssignment::create([
            'teacher_id' => $teacher1->id,
            'subject_id' => $sub2->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
        ]);
        TeachingAssignment::create([
            'teacher_id' => $teacher2->id,
            'subject_id' => $sub1->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
        ]);

        // Historical assignment in ay1
        TeachingAssignment::create([
            'teacher_id' => $teacher1->id,
            'subject_id' => $sub1->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $ay1->id,
            'semester_id' => $sem1->id,
        ]);

        $student1 = Student::create(['nama' => 'Siswa 1', 'nis' => 'S001', 'kelas_id' => $kelas->id]);
        $student2 = Student::create(['nama' => 'Siswa 2', 'nis' => 'S002', 'kelas_id' => $kelas->id]);

        $q1 = Question::create(['pertanyaan' => 'Kejelasan materi', 'urutan' => 1, 'is_active' => true]);
        $q2 = Question::create(['pertanyaan' => 'Kedisiplinan', 'urutan' => 2, 'is_active' => true]);
        Question::create(['pertanyaan' => 'Pertanyaan Nonaktif', 'urutan' => 3, 'is_active' => false]);

        // ay2 submitted evaluation: student1 -> teacher1 (avg 5.0)
        $eval1 = Evaluation::create([
            'student_id' => $student1->id,
            'teacher_id' => $teacher1->id,
            'evaluation_period_id' => $period2->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
            'status' => Evaluation::STATUS_SUBMITTED,
            'average_score' => 5.0,
            'submitted_at' => now(),
        ]);
        EvaluationAnswer::create(['evaluation_id' => $eval1->id, 'question_id' => $q1->id, 'score' => 5]);
        EvaluationAnswer::create(['evaluation_id' => $eval1->id, 'question_id' => $q2->id, 'score' => 5]);

        // ay2 submitted evaluation: student1 -> teacher2 (avg 3.0)
        $eval2 = Evaluation::create([
            'student_id' => $student1->id,
            'teacher_id' => $teacher2->id,
            'evaluation_period_id' => $period2->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
            'status' => Evaluation::STATUS_SUBMITTED,
            'average_score' => 3.0,
            'submitted_at' => now(),
        ]);
        EvaluationAnswer::create(['evaluation_id' => $eval2->id, 'question_id' => $q1->id, 'score' => 3]);
        EvaluationAnswer::create(['evaluation_id' => $eval2->id, 'question_id' => $q2->id, 'score' => 3]);

        // ay2 draft evaluation: student2 -> teacher1 (average_score is NULL!)
        $evalDraft = Evaluation::create([
            'student_id' => $student2->id,
            'teacher_id' => $teacher1->id,
            'evaluation_period_id' => $period2->id,
            'academic_year_id' => $ay2->id,
            'semester_id' => $sem2->id,
            'status' => Evaluation::STATUS_DRAFT,
            'average_score' => null,
        ]);
        EvaluationAnswer::create(['evaluation_id' => $evalDraft->id, 'question_id' => $q1->id, 'score' => 4]);

        // ay1 historical submitted evaluation: student1 -> teacher1 (avg 1.0)
        $evalOld = Evaluation::create([
            'student_id' => $student1->id,
            'teacher_id' => $teacher1->id,
            'evaluation_period_id' => $period1->id,
            'academic_year_id' => $ay1->id,
            'semester_id' => $sem1->id,
            'status' => Evaluation::STATUS_SUBMITTED,
            'average_score' => 1.0,
            'submitted_at' => now()->subMonths(6),
        ]);
        EvaluationAnswer::create(['evaluation_id' => $evalOld->id, 'question_id' => $q1->id, 'score' => 1]);
        EvaluationAnswer::create(['evaluation_id' => $evalOld->id, 'question_id' => $q2->id, 'score' => 1]);

        return compact(
            'ay1',
            'ay2',
            'sem1',
            'sem2',
            'period1',
            'period2',
            'kelas',
            'cat',
            'sub1',
            'sub2',
            'teacher1',
            'teacher2',
            'student1',
            'student2',
            'q1',
            'q2',
        );
    }

    public function test_admin_dashboard_calculates_unique_expected_evaluations_and_completion(): void
    {
        $this->seedEvaluationDataset();

        // 2 students * 2 unique teachers = 4 expected (NOT 6 from 3 assignments!)
        // student1 submitted both teachers -> 1 of 2 students completed = 50.0%
        $this->actingAs($this->admin)
            ->get(route('admin.dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->where('insights.total_responses', 2)
                ->where('insights.total_expected', 4)
                ->where('insights.response_rate', 50)
                ->where('insights.completion_percentage', 50)
                ->where('insights.average_institution_score', 4)
                ->has('classProgress', 1)
                ->where('classProgress.0.submitted', 2)
                ->where('classProgress.0.expected', 4)
                ->where('classProgress.0.percentage', 50)
            );
    }

    public function test_evaluation_monitoring_submitted_and_draft_modes_work_cleanly(): void
    {
        $d = $this->seedEvaluationDataset();

        // Submitted mode
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-monitoring.index', [
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
                'status' => 'submitted',
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/EvaluationMonitoring/Index')
                ->where('stats.submitted', 2)
                ->where('stats.expected', 4)
            );

        // Draft mode: 2 active questions, 1 answered -> 1 unanswered (NOT 2 counting inactive question!)
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-monitoring.index', [
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
                'status' => 'draft',
                'kelas_id' => $d['kelas']->id,
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/EvaluationMonitoring/Index')
                ->has('tableData.data', 1)
                ->where('tableData.data.0.unanswered_questions', 1)
            );

        // Teacher detail in submitted mode (2 students in class -> 1/2 = 50% response rate!)
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-monitoring.show', [
                'teacher' => $d['teacher1']->id,
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
                'status' => 'submitted',
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/EvaluationMonitoring/TeacherDetail')
                ->where('stats.total_responses', 1)
                ->where('stats.response_rate', 50)
            );

        // Teacher detail in draft mode (average_score is NULL -> must NOT trigger deprecation/crash!)
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-monitoring.show', [
                'teacher' => $d['teacher1']->id,
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
                'status' => 'draft',
            ]))
            ->assertOk();
    }

    public function test_analytics_all_six_group_by_dimensions_and_detail_respects_filters(): void
    {
        $d = $this->seedEvaluationDataset();

        foreach (['teacher', 'class', 'subject', 'category', 'academic_year', 'semester'] as $groupBy) {
            $this->actingAs($this->admin)
                ->get(route('admin.analytics.index', [
                    'group_by' => $groupBy,
                    'academic_year_id' => $d['ay2']->id,
                    'semester_id' => $d['sem2']->id,
                ]))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('Admin/Analytics/Index')
                    ->where('groupBy', $groupBy)
                );
        }

        // Analytics detail for teacher1 in ay2 MUST ONLY count ay2 answers (score 5.0, NOT mixed with ay1 score 1.0!)
        // AND response_rate for 2 students in class with 1 response MUST be 50% (NOT 25% from double-counted subjects!)
        $this->actingAs($this->admin)
            ->get(route('admin.analytics.show', [
                'id' => $d['teacher1']->id,
                'group_by' => 'teacher',
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Analytics/AnalyticsDetail')
                ->where('stats.average_score', 5)
                ->where('stats.total_responses', 1)
                ->where('stats.response_rate', 50)
                ->where('stats.questions.0.avg_score', 5)
                ->where('stats.questions.0.total', 1)
            );

        // Class detail response_rate uses unique teachers * students (2 teachers * 2 students = 4 expected -> 2/4 = 50%)
        $this->actingAs($this->admin)
            ->get(route('admin.analytics.show', [
                'id' => $d['kelas']->id,
                'group_by' => 'class',
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Analytics/AnalyticsDetail')
                ->where('stats.total_responses', 2)
                ->where('stats.response_rate', 50)
            );

        // Entity with 0 evaluations returns valid zeroed stats (never null)
        $emptyTeacher = Teacher::create(['nama' => 'Guru Tanpa Evaluasi', 'nip' => '999999']);
        $this->actingAs($this->admin)
            ->get(route('admin.analytics.show', [
                'id' => $emptyTeacher->id,
                'group_by' => 'teacher',
                'academic_year_id' => $d['ay2']->id,
                'semester_id' => $d['sem2']->id,
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Analytics/AnalyticsDetail')
                ->where('entity.name', 'Guru Tanpa Evaluasi')
                ->where('stats.total_responses', 0)
                ->where('stats.response_rate', 0)
            );

        // Non-numeric and nonexistent entity IDs return 404 (not 500)
        $this->actingAs($this->admin)
            ->get('/admin/analytics/abc')
            ->assertNotFound();

        $this->actingAs($this->admin)
            ->get(route('admin.analytics.show', ['id' => 999999, 'group_by' => 'teacher']))
            ->assertNotFound();
    }

    public function test_teacher_rankings_all_seven_types_work(): void
    {
        $d = $this->seedEvaluationDataset();

        $cases = [
            ['ranking_type' => 'best'],
            ['ranking_type' => 'lowest'],
            ['ranking_type' => 'average'],
            ['ranking_type' => 'subject', 'subject_id' => $d['sub1']->id],
            ['ranking_type' => 'class', 'kelas_id' => $d['kelas']->id],
            ['ranking_type' => 'academic_year', 'academic_year_id' => $d['ay2']->id],
            ['ranking_type' => 'semester', 'semester_id' => $d['sem2']->id],
        ];

        foreach ($cases as $params) {
            $this->actingAs($this->admin)
                ->get(route('admin.teacher-rankings.index', $params))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('Admin/TeacherRankings/Index')
                    ->where('rankingType', $params['ranking_type'])
                );
        }
    }

    public function test_all_five_reports_web_and_pdf_work_without_error(): void
    {
        $d = $this->seedEvaluationDataset();

        $webRoutes = [
            'admin.reports.teacher',
            'admin.reports.class',
            'admin.reports.subject',
            'admin.reports.category',
            'admin.reports.evaluation-period',
        ];

        foreach ($webRoutes as $routeName) {
            $this->actingAs($this->admin)
                ->get(route($routeName, [
                    'academic_year_id' => $d['ay2']->id,
                    'semester_id' => $d['sem2']->id,
                ]))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component('Admin/Reports/Index'));
        }

        $pdfRoutes = [
            'admin.reports.teacher.pdf',
            'admin.reports.class.pdf',
            'admin.reports.subject.pdf',
            'admin.reports.category.pdf',
            'admin.reports.evaluation-period.pdf',
        ];

        foreach ($pdfRoutes as $routeName) {
            $response = $this->actingAs($this->admin)
                ->get(route($routeName, [
                    'academic_year_id' => $d['ay2']->id,
                    'semester_id' => $d['sem2']->id,
                    'teacher_id' => $d['teacher1']->id,
                ]));

            $response->assertOk();
            $this->assertStringContainsString('application/pdf', (string) $response->headers->get('content-type'));
        }
    }
}
