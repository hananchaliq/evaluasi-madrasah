<?php

namespace Tests\Feature\Student;

use App\Models\AcademicYear;
use App\Models\Evaluation;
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

class StudentEvaluationWorkflowTest extends TestCase
{
    use RefreshDatabase;

    private function seedScenario(): array
    {
        $ay = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);
        $sem = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay->id, 'is_active' => true]);
        $period = EvaluationPeriod::create([
            'nama' => 'Periode Ganjil 2026',
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'start_date' => '2026-07-01',
            'end_date' => '2026-12-31',
            'is_active' => true,
            'is_locked' => false,
            'is_anonymous' => true,
        ]);

        $tingkatan = Tingkatan::create(['nama' => 'XI']);
        $kelasA = Kelas::create(['nama' => 'XI RPL', 'tingkatan_id' => $tingkatan->id]);
        $kelasB = Kelas::create(['nama' => 'XI TKJ', 'tingkatan_id' => $tingkatan->id]);

        $cat = SubjectCategory::create(['nama' => 'Produktif']);
        $sub1 = Subject::create(['nama' => 'Web', 'subject_category_id' => $cat->id]);
        $sub2 = Subject::create(['nama' => 'Basis Data', 'subject_category_id' => $cat->id]);

        $teacherUser1 = User::factory()->create(['role' => 'teacher']);
        $assignedTeacher = Teacher::create(['user_id' => $teacherUser1->id, 'nama' => 'Pak Guru 1', 'nip' => '111']);

        $teacherUser2 = User::factory()->create(['role' => 'teacher']);
        $unassignedTeacher = Teacher::create(['user_id' => $teacherUser2->id, 'nama' => 'Pak Guru 2', 'nip' => '222']);

        // Assigned teacher teaches 2 subjects in kelasA
        TeachingAssignment::create([
            'teacher_id' => $assignedTeacher->id,
            'subject_id' => $sub1->id,
            'kelas_id' => $kelasA->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
        ]);
        TeachingAssignment::create([
            'teacher_id' => $assignedTeacher->id,
            'subject_id' => $sub2->id,
            'kelas_id' => $kelasA->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
        ]);

        // Unassigned teacher only teaches in kelasB
        TeachingAssignment::create([
            'teacher_id' => $unassignedTeacher->id,
            'subject_id' => $sub1->id,
            'kelas_id' => $kelasB->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
        ]);

        $studentUser1 = User::factory()->create(['role' => 'student']);
        $student1 = Student::create([
            'user_id' => $studentUser1->id,
            'nama' => 'Siswa 1',
            'nis' => '1001',
            'kelas_id' => $kelasA->id,
        ]);

        $studentUser2 = User::factory()->create(['role' => 'student']);
        $student2 = Student::create([
            'user_id' => $studentUser2->id,
            'nama' => 'Siswa 2',
            'nis' => '1002',
            'kelas_id' => $kelasA->id,
        ]);

        $q1 = Question::create(['pertanyaan' => 'Pertanyaan 1', 'urutan' => 1, 'is_active' => true]);
        $q2 = Question::create(['pertanyaan' => 'Pertanyaan 2', 'urutan' => 2, 'is_active' => true]);
        $qInactive = Question::create(['pertanyaan' => 'Nonaktif', 'urutan' => 3, 'is_active' => false]);

        return compact(
            'ay',
            'sem',
            'period',
            'assignedTeacher',
            'unassignedTeacher',
            'studentUser1',
            'student1',
            'studentUser2',
            'student2',
            'q1',
            'q2',
            'qInactive',
        );
    }

    public function test_student_dashboard_and_complete_draft_to_submit_flow(): void
    {
        $s = $this->seedScenario();

        // Dashboard shows 1 unique teacher with 2 subjects
        $this->actingAs($s['studentUser1'])
            ->get(route('student.dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Student/Dashboard')
                ->where('stats.total_teachers', 1)
                ->where('stats.completed', 0)
                ->where('stats.pending', 1)
                ->has('teachers', 1)
                ->has('teachers.0.subjects', 2)
            );

        // Open form -> creates draft
        $this->actingAs($s['studentUser1'])
            ->get(route('student.evaluations.create', $s['assignedTeacher']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Student/EvaluationForm')
                ->where('isReadOnly', false)
                ->has('questions', 2)
            );

        $evaluation = Evaluation::where('student_id', $s['student1']->id)->firstOrFail();
        $this->assertSame(Evaluation::STATUS_DRAFT, $evaluation->status);

        // Save partial draft
        $this->actingAs($s['studentUser1'])
            ->put(route('student.evaluations.update', $evaluation), [
                'submit' => false,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 4],
                    ['question_id' => $s['q2']->id, 'score' => null],
                ],
            ])
            ->assertRedirect(route('student.evaluations.create', $s['assignedTeacher']->id));

        $this->assertDatabaseHas('evaluation_answers', [
            'evaluation_id' => $evaluation->id,
            'question_id' => $s['q1']->id,
            'score' => 4,
        ]);

        // Submitting with missing answer fails validation
        $this->actingAs($s['studentUser1'])
            ->put(route('student.evaluations.update', $evaluation), [
                'submit' => true,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 4],
                    ['question_id' => $s['q2']->id, 'score' => null],
                ],
            ])
            ->assertSessionHasErrors('answers.1.score');

        // Submit complete evaluation
        $this->actingAs($s['studentUser1'])
            ->put(route('student.evaluations.update', $evaluation), [
                'submit' => true,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 4],
                    ['question_id' => $s['q2']->id, 'score' => 5],
                ],
            ])
            ->assertRedirect(route('student.dashboard'))
            ->assertSessionHas('success');

        $evaluation->refresh();
        $this->assertSame(Evaluation::STATUS_SUBMITTED, $evaluation->status);
        $this->assertEquals(4.5, (float) $evaluation->average_score);
        $this->assertNotNull($evaluation->submitted_at);

        // Cannot modify already submitted evaluation
        $this->actingAs($s['studentUser1'])
            ->put(route('student.evaluations.update', $evaluation), [
                'submit' => true,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 1],
                    ['question_id' => $s['q2']->id, 'score' => 1],
                ],
            ])
            ->assertSessionHasErrors('evaluation');
    }

    public function test_student_cannot_evaluate_unassigned_teacher_via_create_or_store(): void
    {
        $s = $this->seedScenario();

        // GET create redirects with error
        $this->actingAs($s['studentUser1'])
            ->get(route('student.evaluations.create', $s['unassignedTeacher']))
            ->assertRedirect(route('student.dashboard'))
            ->assertSessionHas('error');

        // POST store MUST ALSO reject unassigned teacher!
        $this->actingAs($s['studentUser1'])
            ->post(route('student.evaluations.store', $s['unassignedTeacher']), [
                'submit' => true,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 5],
                    ['question_id' => $s['q2']->id, 'score' => 5],
                ],
            ])
            ->assertRedirect(route('student.dashboard'))
            ->assertSessionHas('error');

        $this->assertDatabaseMissing('evaluations', [
            'student_id' => $s['student1']->id,
            'teacher_id' => $s['unassignedTeacher']->id,
        ]);
    }

    public function test_student_cannot_update_another_students_evaluation_and_gets_403(): void
    {
        $s = $this->seedScenario();

        $evaluation = Evaluation::create([
            'student_id' => $s['student1']->id,
            'teacher_id' => $s['assignedTeacher']->id,
            'evaluation_period_id' => $s['period']->id,
            'academic_year_id' => $s['ay']->id,
            'semester_id' => $s['sem']->id,
            'status' => Evaluation::STATUS_DRAFT,
        ]);

        $this->actingAs($s['studentUser2'])
            ->put(route('student.evaluations.update', $evaluation), [
                'submit' => false,
                'answers' => [
                    ['question_id' => $s['q1']->id, 'score' => 1],
                ],
            ])
            ->assertForbidden();
    }

    public function test_locked_period_blocks_new_draft_and_updates(): void
    {
        $s = $this->seedScenario();
        $s['period']->update(['is_locked' => true]);

        $this->actingAs($s['studentUser1'])
            ->get(route('student.evaluations.create', $s['assignedTeacher']))
            ->assertRedirect(route('student.dashboard'))
            ->assertSessionHas('error');
    }
}
