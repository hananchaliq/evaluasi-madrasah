<?php

namespace Tests\Feature\Teacher;

use App\Models\AcademicYear;
use App\Models\Evaluation;
use App\Models\EvaluationAnswer;
use App\Models\EvaluationPeriod;
use App\Models\Kelas;
use App\Models\Question;
use App\Models\Semester;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\Tingkatan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TeacherPortalTest extends TestCase
{
    use RefreshDatabase;

    public function test_teacher_dashboard_and_evaluation_results_are_accurate_and_isolated(): void
    {
        $ay = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);
        $sem = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay->id, 'is_active' => true]);
        $period = EvaluationPeriod::create([
            'nama' => 'Periode 2026',
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'start_date' => '2026-07-01',
            'end_date' => '2026-12-31',
            'is_active' => true,
        ]);

        $teacherUser1 = User::factory()->create(['role' => 'teacher']);
        $teacher1 = Teacher::create(['user_id' => $teacherUser1->id, 'nama' => 'Guru 1', 'nip' => '111']);

        $teacherUser2 = User::factory()->create(['role' => 'teacher']);
        $teacher2 = Teacher::create(['user_id' => $teacherUser2->id, 'nama' => 'Guru 2', 'nip' => '222']);

        $tingkatan = Tingkatan::create(['nama' => 'X']);
        $kelas = Kelas::create(['nama' => 'X A', 'tingkatan_id' => $tingkatan->id]);
        $student1 = Student::create(['nama' => 'Siswa 1', 'nis' => '1', 'kelas_id' => $kelas->id]);
        $student2 = Student::create(['nama' => 'Siswa 2', 'nis' => '2', 'kelas_id' => $kelas->id]);

        $q1 = Question::create(['pertanyaan' => 'Kejelasan materi', 'urutan' => 1, 'is_active' => true]);

        // Submitted evaluation for teacher1
        $evalSubmitted = Evaluation::create([
            'student_id' => $student1->id,
            'teacher_id' => $teacher1->id,
            'evaluation_period_id' => $period->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'status' => Evaluation::STATUS_SUBMITTED,
            'average_score' => 4.5,
            'submitted_at' => now(),
        ]);
        EvaluationAnswer::create(['evaluation_id' => $evalSubmitted->id, 'question_id' => $q1->id, 'score' => 5]);

        // Draft evaluation must NOT be counted
        $evalDraft = Evaluation::create([
            'student_id' => $student2->id,
            'teacher_id' => $teacher1->id,
            'evaluation_period_id' => $period->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'status' => Evaluation::STATUS_DRAFT,
            'average_score' => null,
        ]);
        EvaluationAnswer::create(['evaluation_id' => $evalDraft->id, 'question_id' => $q1->id, 'score' => 1]);

        // Dashboard
        $this->actingAs($teacherUser1)
            ->get(route('teacher.dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Teacher/Dashboard')
                ->where('stats.total_evaluations', 1)
                ->where('stats.average_score', 4.5)
                ->has('teachingSummary')
            );

        // Evaluation results index
        $this->actingAs($teacherUser1)
            ->get(route('teacher.evaluation-results.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Teacher/EvaluationResults/Index')
                ->where('stats.total_responses', 1)
                ->where('stats.average_score', 4.5)
                ->has('stats.questions', 1)
            );

        // Evaluation results show (own profile succeeds, other teacher's profile returns 403!)
        $this->actingAs($teacherUser1)
            ->get(route('teacher.evaluation-results.show', $teacher1))
            ->assertOk();

        $this->actingAs($teacherUser1)
            ->get(route('teacher.evaluation-results.show', $teacher2))
            ->assertForbidden();
    }

    public function test_teacher_without_profile_gets_403(): void
    {
        $orphanTeacherUser = User::factory()->create(['role' => 'teacher']);

        $this->actingAs($orphanTeacherUser)
            ->get(route('teacher.dashboard'))
            ->assertForbidden();
    }
}
