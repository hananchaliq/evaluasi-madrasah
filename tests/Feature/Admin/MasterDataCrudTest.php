<?php

namespace Tests\Feature\Admin;

use App\Models\AcademicYear;
use App\Models\Evaluation;
use App\Models\EvaluationPeriod;
use App\Models\Kelas;
use App\Models\Semester;
use App\Models\Student;
use App\Models\Subject;
use App\Models\SubjectCategory;
use App\Models\Teacher;
use App\Models\TeachingAssignment;
use App\Models\Tingkatan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class MasterDataCrudTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    public function test_tingkatan_full_crud_and_referential_integrity(): void
    {
        $this->actingAs($this->admin)
            ->get(route('admin.tingkatans.index'))
            ->assertOk();

        $this->actingAs($this->admin)
            ->get(route('admin.tingkatans.create'))
            ->assertOk();

        $this->actingAs($this->admin)
            ->post(route('admin.tingkatans.store'), ['nama' => 'X'])
            ->assertRedirect(route('admin.tingkatans.index'));

        $tingkatan = Tingkatan::where('nama', 'X')->firstOrFail();

        // Duplicate validation
        $this->actingAs($this->admin)
            ->post(route('admin.tingkatans.store'), ['nama' => 'X'])
            ->assertSessionHasErrors('nama');

        // Edit & update
        $this->actingAs($this->admin)
            ->get(route('admin.tingkatans.edit', $tingkatan))
            ->assertOk();

        $this->actingAs($this->admin)
            ->put(route('admin.tingkatans.update', $tingkatan), ['nama' => 'X Updated'])
            ->assertRedirect(route('admin.tingkatans.index'));

        $this->assertDatabaseHas('tingkatans', ['id' => $tingkatan->id, 'nama' => 'X Updated']);

        // Cannot delete tingkatan that still has kelas
        $kelas = Kelas::create(['nama' => 'X RPL', 'tingkatan_id' => $tingkatan->id]);
        $this->actingAs($this->admin)
            ->delete(route('admin.tingkatans.destroy', $tingkatan))
            ->assertRedirect(route('admin.tingkatans.index'))
            ->assertSessionHas('error');

        $this->assertDatabaseHas('tingkatans', ['id' => $tingkatan->id]);

        // Delete succeeds once unused
        $kelas->delete();
        $this->actingAs($this->admin)
            ->delete(route('admin.tingkatans.destroy', $tingkatan))
            ->assertRedirect(route('admin.tingkatans.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('tingkatans', ['id' => $tingkatan->id]);
    }

    public function test_kelas_full_crud_and_protection(): void
    {
        $tingkatan = Tingkatan::create(['nama' => 'XI']);

        $this->actingAs($this->admin)
            ->post(route('admin.kelas.store'), [
                'nama' => 'XI RPL 1',
                'tingkatan_id' => $tingkatan->id,
            ])
            ->assertRedirect(route('admin.kelas.index'));

        $kelas = Kelas::where('nama', 'XI RPL 1')->firstOrFail();

        // Search & filter
        $this->actingAs($this->admin)
            ->get(route('admin.kelas.index', ['search' => 'RPL', 'tingkatan_id' => $tingkatan->id]))
            ->assertOk();

        // Edit & Update (verifying {kela} route model binding)
        $this->actingAs($this->admin)
            ->get(route('admin.kelas.edit', $kelas))
            ->assertOk();

        $this->actingAs($this->admin)
            ->put(route('admin.kelas.update', $kelas), [
                'nama' => 'XI RPL 2',
                'tingkatan_id' => $tingkatan->id,
            ])
            ->assertRedirect(route('admin.kelas.index'));

        $this->assertDatabaseHas('kelas', ['id' => $kelas->id, 'nama' => 'XI RPL 2']);

        // Protect when student attached
        $studentUser = User::factory()->create(['role' => 'student']);
        $student = Student::create([
            'user_id' => $studentUser->id,
            'nama' => 'Siswa Uji',
            'nis' => '10001',
            'kelas_id' => $kelas->id,
        ]);

        $this->actingAs($this->admin)
            ->delete(route('admin.kelas.destroy', $kelas))
            ->assertSessionHas('error');
        $this->assertDatabaseHas('kelas', ['id' => $kelas->id]);

        $student->delete();
        $this->actingAs($this->admin)
            ->delete(route('admin.kelas.destroy', $kelas))
            ->assertSessionHas('success');
        $this->assertDatabaseMissing('kelas', ['id' => $kelas->id]);
    }

    public function test_subject_category_and_subject_crud(): void
    {
        $this->actingAs($this->admin)
            ->post(route('admin.subject-categories.store'), ['nama' => 'Keagamaan'])
            ->assertRedirect(route('admin.subject-categories.index'));

        $cat = SubjectCategory::where('nama', 'Keagamaan')->firstOrFail();

        $this->actingAs($this->admin)
            ->put(route('admin.subject-categories.update', $cat), ['nama' => 'Keagamaan Inti'])
            ->assertRedirect(route('admin.subject-categories.index'));

        $this->actingAs($this->admin)
            ->post(route('admin.subjects.store'), [
                'nama' => 'Fikih',
                'subject_category_id' => $cat->id,
            ])
            ->assertRedirect(route('admin.subjects.index'));

        $subject = Subject::where('nama', 'Fikih')->firstOrFail();

        // Category cannot be deleted while it has subjects
        $this->actingAs($this->admin)
            ->delete(route('admin.subject-categories.destroy', $cat))
            ->assertSessionHas('error');

        // Update subject
        $this->actingAs($this->admin)
            ->put(route('admin.subjects.update', $subject), [
                'nama' => 'Fikih Ibadah',
                'subject_category_id' => $cat->id,
            ])
            ->assertRedirect(route('admin.subjects.index'));

        $this->assertDatabaseHas('subjects', ['id' => $subject->id, 'nama' => 'Fikih Ibadah']);

        // Delete subject then category
        $this->actingAs($this->admin)
            ->delete(route('admin.subjects.destroy', $subject))
            ->assertSessionHas('success');

        $this->actingAs($this->admin)
            ->delete(route('admin.subject-categories.destroy', $cat))
            ->assertSessionHas('success');
    }

    public function test_academic_year_and_semester_active_uniqueness_and_crud(): void
    {
        $this->actingAs($this->admin)
            ->post(route('admin.academic-years.store'), ['nama' => '2025/2026', 'is_active' => true])
            ->assertRedirect(route('admin.academic-years.index'));

        $year1 = AcademicYear::where('nama', '2025/2026')->firstOrFail();
        $this->assertTrue($year1->is_active);

        $this->actingAs($this->admin)
            ->post(route('admin.academic-years.store'), ['nama' => '2026/2027', 'is_active' => true])
            ->assertRedirect(route('admin.academic-years.index'));

        $year2 = AcademicYear::where('nama', '2026/2027')->firstOrFail();
        $this->assertFalse($year1->fresh()->is_active);
        $this->assertTrue($year2->is_active);

        // Semesters
        $this->actingAs($this->admin)
            ->post(route('admin.semesters.store'), [
                'nama' => 'Ganjil',
                'academic_year_id' => $year2->id,
                'is_active' => true,
            ])
            ->assertRedirect(route('admin.semesters.index'));

        $sem1 = Semester::where('nama', 'Ganjil')->firstOrFail();
        $this->assertTrue($sem1->is_active);

        $this->actingAs($this->admin)
            ->post(route('admin.semesters.store'), [
                'nama' => 'Genap',
                'academic_year_id' => $year2->id,
                'is_active' => true,
            ])
            ->assertRedirect(route('admin.semesters.index'));

        $sem2 = Semester::where('nama', 'Genap')->firstOrFail();
        $this->assertFalse($sem1->fresh()->is_active);
        $this->assertTrue($sem2->is_active);

        // Year2 cannot be deleted while semesters exist
        $this->actingAs($this->admin)
            ->delete(route('admin.academic-years.destroy', $year2))
            ->assertSessionHas('error');

        // Delete unused year1
        $this->actingAs($this->admin)
            ->delete(route('admin.academic-years.destroy', $year1))
            ->assertSessionHas('success');
    }

    public function test_teacher_crud_creates_updates_and_deletes_linked_user(): void
    {
        $this->actingAs($this->admin)
            ->post(route('admin.teachers.store'), [
                'nama' => 'Ust. Ahmad',
                'nip' => '198501012010011001',
                'email' => 'ahmad@madrasah.test',
            ])
            ->assertRedirect(route('admin.teachers.index'));

        $teacher = Teacher::where('nip', '198501012010011001')->firstOrFail();
        $this->assertNotNull($teacher->user);
        $this->assertSame('teacher', $teacher->user->role);
        $this->assertTrue(Hash::check('198501012010011001', $teacher->user->password));

        // Update teacher & user email
        $this->actingAs($this->admin)
            ->put(route('admin.teachers.update', $teacher), [
                'nama' => 'Ust. Ahmad S.Pd',
                'nip' => '198501012010011001',
                'email' => 'ahmad.baru@madrasah.test',
            ])
            ->assertRedirect(route('admin.teachers.index'));

        $this->assertDatabaseHas('users', [
            'id' => $teacher->user_id,
            'name' => 'Ust. Ahmad S.Pd',
            'email' => 'ahmad.baru@madrasah.test',
        ]);

        // Also test updating a legacy teacher without linked user creates one
        $orphanTeacher = Teacher::create(['nama' => 'Guru Lama', 'nip' => '1999999999']);
        $this->actingAs($this->admin)
            ->put(route('admin.teachers.update', $orphanTeacher), [
                'nama' => 'Guru Lama Updated',
                'nip' => '1999999999',
                'email' => 'gurulama@madrasah.test',
            ])
            ->assertRedirect(route('admin.teachers.index'));

        $orphanTeacher->refresh();
        $this->assertNotNull($orphanTeacher->user_id);
        $this->assertDatabaseHas('users', ['email' => 'gurulama@madrasah.test', 'role' => 'teacher']);

        // Delete teacher removes linked user
        $userId = $teacher->user_id;
        $this->actingAs($this->admin)
            ->delete(route('admin.teachers.destroy', $teacher))
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('teachers', ['id' => $teacher->id]);
        $this->assertDatabaseMissing('users', ['id' => $userId]);
    }

    public function test_student_crud_creates_updates_and_deletes_linked_user(): void
    {
        $tingkatan = Tingkatan::create(['nama' => 'X']);
        $kelas = Kelas::create(['nama' => 'X MIPA', 'tingkatan_id' => $tingkatan->id]);

        $this->actingAs($this->admin)
            ->post(route('admin.students.store'), [
                'nama' => 'Fulan Bin Fulan',
                'nis' => 'NIS001',
                'email' => 'fulan@madrasah.test',
                'kelas_id' => $kelas->id,
            ])
            ->assertRedirect(route('admin.students.index'));

        $student = Student::where('nis', 'NIS001')->firstOrFail();
        $this->assertNotNull($student->user);
        $this->assertSame('student', $student->user->role);
        $this->assertTrue(Hash::check('nis001', $student->user->password));

        $this->actingAs($this->admin)
            ->put(route('admin.students.update', $student), [
                'nama' => 'Fulan Updated',
                'nis' => 'NIS001',
                'email' => 'fulan.updated@madrasah.test',
                'kelas_id' => $kelas->id,
            ])
            ->assertRedirect(route('admin.students.index'));

        $this->assertDatabaseHas('users', [
            'id' => $student->user_id,
            'email' => 'fulan.updated@madrasah.test',
        ]);

        // Protect when evaluation exists
        $ay = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);
        $sem = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay->id, 'is_active' => true]);
        $period = EvaluationPeriod::create([
            'nama' => 'Periode 1',
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'start_date' => '2026-07-01',
            'end_date' => '2026-12-31',
            'is_active' => true,
        ]);
        $teacher = Teacher::create(['nama' => 'Guru T', 'nip' => '55555']);
        $eval = Evaluation::create([
            'student_id' => $student->id,
            'teacher_id' => $teacher->id,
            'evaluation_period_id' => $period->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'status' => Evaluation::STATUS_DRAFT,
        ]);

        $this->actingAs($this->admin)
            ->delete(route('admin.students.destroy', $student))
            ->assertSessionHas('error');

        $eval->delete();
        $userId = $student->user_id;
        $this->actingAs($this->admin)
            ->delete(route('admin.students.destroy', $student))
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('students', ['id' => $student->id]);
        $this->assertDatabaseMissing('users', ['id' => $userId]);
    }

    public function test_teaching_assignment_crud_and_validation(): void
    {
        $tingkatan = Tingkatan::create(['nama' => 'XII']);
        $kelas = Kelas::create(['nama' => 'XII TKJ', 'tingkatan_id' => $tingkatan->id]);
        $cat = SubjectCategory::create(['nama' => 'Produktif']);
        $subject = Subject::create(['nama' => 'Jaringan', 'subject_category_id' => $cat->id]);
        $teacher = Teacher::create(['nama' => 'Pak Budi', 'nip' => '998877']);
        $ay1 = AcademicYear::create(['nama' => '2025/2026', 'is_active' => false]);
        $ay2 = AcademicYear::create(['nama' => '2026/2027', 'is_active' => true]);
        $sem1 = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay1->id]);
        $sem2 = Semester::create(['nama' => 'Ganjil', 'academic_year_id' => $ay2->id, 'is_active' => true]);

        // Mismatched semester & academic_year must fail validation
        $this->actingAs($this->admin)
            ->post(route('admin.teaching-assignments.store'), [
                'teacher_id' => $teacher->id,
                'subject_id' => $subject->id,
                'kelas_id' => $kelas->id,
                'academic_year_id' => $ay2->id,
                'semester_id' => $sem1->id,
            ])
            ->assertSessionHasErrors('semester_id');

        // Valid create
        $this->actingAs($this->admin)
            ->post(route('admin.teaching-assignments.store'), [
                'teacher_id' => $teacher->id,
                'subject_id' => $subject->id,
                'kelas_id' => $kelas->id,
                'academic_year_id' => $ay2->id,
                'semester_id' => $sem2->id,
            ])
            ->assertRedirect(route('admin.teaching-assignments.index'));

        $assignment = TeachingAssignment::firstOrFail();

        // Duplicate combination rejected
        $this->actingAs($this->admin)
            ->post(route('admin.teaching-assignments.store'), [
                'teacher_id' => $teacher->id,
                'subject_id' => $subject->id,
                'kelas_id' => $kelas->id,
                'academic_year_id' => $ay2->id,
                'semester_id' => $sem2->id,
            ])
            ->assertSessionHasErrors('teacher_id');

        // Index with filters, edit, update, destroy
        $this->actingAs($this->admin)
            ->get(route('admin.teaching-assignments.index', [
                'search' => 'Budi',
                'academic_year_id' => $ay2->id,
                'semester_id' => $sem2->id,
                'teacher_id' => $teacher->id,
                'kelas_id' => $kelas->id,
            ]))
            ->assertOk();

        $this->actingAs($this->admin)
            ->get(route('admin.teaching-assignments.edit', $assignment))
            ->assertOk();

        $this->actingAs($this->admin)
            ->put(route('admin.teaching-assignments.update', $assignment), [
                'teacher_id' => $teacher->id,
                'subject_id' => $subject->id,
                'kelas_id' => $kelas->id,
                'academic_year_id' => $ay1->id,
                'semester_id' => $sem1->id,
            ])
            ->assertRedirect(route('admin.teaching-assignments.index'));

        $this->actingAs($this->admin)
            ->delete(route('admin.teaching-assignments.destroy', $assignment))
            ->assertRedirect(route('admin.teaching-assignments.index'));

        $this->assertDatabaseMissing('teaching_assignments', ['id' => $assignment->id]);
    }
}
