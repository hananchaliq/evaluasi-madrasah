<?php

namespace Tests\Feature\Admin;

use App\Models\AcademicYear;
use App\Models\EvaluationPeriod;
use App\Models\Question;
use App\Models\Semester;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class QuestionsAndPeriodsTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    public function test_questions_is_active_filter_returns_accurate_results(): void
    {
        Question::create(['pertanyaan' => 'Pertanyaan Aktif', 'urutan' => 1, 'is_active' => true]);
        Question::create(['pertanyaan' => 'Pertanyaan Nonaktif', 'urutan' => 2, 'is_active' => false]);

        $this->actingAs($this->admin)
            ->get(route('admin.questions.index', ['is_active' => '1']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Questions/Index')
                ->has('questions.data', 1)
                ->where('questions.data.0.pertanyaan', 'Pertanyaan Aktif')
            );

        $this->actingAs($this->admin)
            ->get(route('admin.questions.index', ['is_active' => '0']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Questions/Index')
                ->has('questions.data', 1)
                ->where('questions.data.0.pertanyaan', 'Pertanyaan Nonaktif')
            );
    }

    public function test_questions_move_up_and_down_reorders_correctly(): void
    {
        $q1 = Question::create(['pertanyaan' => 'Pertanyaan 1', 'urutan' => 1, 'is_active' => true]);
        $q2 = Question::create(['pertanyaan' => 'Pertanyaan 2', 'urutan' => 2, 'is_active' => true]);
        $q3 = Question::create(['pertanyaan' => 'Pertanyaan 3', 'urutan' => 3, 'is_active' => true]);

        // Move q2 UP -> becomes urutan 1, q1 becomes urutan 2
        $this->actingAs($this->admin)
            ->patch(route('admin.questions.move', $q2), ['direction' => 'up'])
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertSame(1, $q2->fresh()->urutan);
        $this->assertSame(2, $q1->fresh()->urutan);
        $this->assertSame(3, $q3->fresh()->urutan);

        // Moving top item UP fails gracefully with error flash
        $this->actingAs($this->admin)
            ->patch(route('admin.questions.move', $q2), ['direction' => 'up'])
            ->assertRedirect()
            ->assertSessionHas('error');

        // Move q2 DOWN -> swaps back with q1
        $this->actingAs($this->admin)
            ->patch(route('admin.questions.move', $q2), ['direction' => 'down'])
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertSame(1, $q1->fresh()->urutan);
        $this->assertSame(2, $q2->fresh()->urutan);
    }

    public function test_questions_bulk_actions_work(): void
    {
        $q1 = Question::create(['pertanyaan' => 'Q1', 'urutan' => 1, 'is_active' => true]);
        $q2 = Question::create(['pertanyaan' => 'Q2', 'urutan' => 2, 'is_active' => true]);

        $this->actingAs($this->admin)
            ->patch(route('admin.questions.bulk'), [
                'action' => 'deactivate',
                'ids' => [$q1->id, $q2->id],
            ])
            ->assertRedirect(route('admin.questions.index'));

        $this->assertFalse($q1->fresh()->is_active);
        $this->assertFalse($q2->fresh()->is_active);

        $this->actingAs($this->admin)
            ->patch(route('admin.questions.bulk'), [
                'action' => 'activate',
                'ids' => [$q1->id],
            ])
            ->assertRedirect(route('admin.questions.index'));

        $this->assertTrue($q1->fresh()->is_active);

        $this->actingAs($this->admin)
            ->patch(route('admin.questions.bulk'), [
                'action' => 'delete',
                'ids' => [$q2->id],
            ])
            ->assertRedirect(route('admin.questions.index'));

        $this->assertDatabaseMissing('questions', ['id' => $q2->id]);
    }

    public function test_evaluation_periods_crud_and_is_active_filter(): void
    {
        $ay = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);
        $sem = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay->id, 'is_active' => true]);

        $this->actingAs($this->admin)
            ->post(route('admin.evaluation-periods.store'), [
                'nama' => 'Periode Lama',
                'academic_year_id' => $ay->id,
                'semester_id' => $sem->id,
                'start_date' => '2026-07-01',
                'end_date' => '2026-08-01',
                'is_active' => true,
                'is_locked' => false,
                'is_anonymous' => true,
            ])
            ->assertRedirect(route('admin.evaluation-periods.index'));

        $this->actingAs($this->admin)
            ->post(route('admin.evaluation-periods.store'), [
                'nama' => 'Periode Baru',
                'academic_year_id' => $ay->id,
                'semester_id' => $sem->id,
                'start_date' => '2026-09-01',
                'end_date' => '2026-12-31',
                'is_active' => true,
                'is_locked' => false,
                'is_anonymous' => true,
            ])
            ->assertRedirect(route('admin.evaluation-periods.index'));

        // Filter is_active=1 returns ONLY Periode Baru
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-periods.index', ['is_active' => '1']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/EvaluationPeriods/Index')
                ->has('evaluationPeriods.data', 1)
                ->where('evaluationPeriods.data.0.nama', 'Periode Baru')
            );

        // Filter is_active=0 returns ONLY Periode Lama
        $this->actingAs($this->admin)
            ->get(route('admin.evaluation-periods.index', ['is_active' => '0']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/EvaluationPeriods/Index')
                ->has('evaluationPeriods.data', 1)
                ->where('evaluationPeriods.data.0.nama', 'Periode Lama')
            );

        $period = EvaluationPeriod::where('nama', 'Periode Lama')->firstOrFail();

        // Invalid date range rejected
        $this->actingAs($this->admin)
            ->put(route('admin.evaluation-periods.update', $period), [
                'nama' => 'Periode Lama',
                'academic_year_id' => $ay->id,
                'semester_id' => $sem->id,
                'start_date' => '2026-10-01',
                'end_date' => '2026-09-01',
            ])
            ->assertSessionHasErrors('end_date');

        $this->actingAs($this->admin)
            ->delete(route('admin.evaluation-periods.destroy', $period))
            ->assertRedirect(route('admin.evaluation-periods.index'));

        $this->assertDatabaseMissing('evaluation_periods', ['id' => $period->id]);
    }
}
