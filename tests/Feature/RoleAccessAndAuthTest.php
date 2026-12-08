<?php

namespace Tests\Feature;

use App\Models\AuditLog;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleAccessAndAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_welcome_page_renders(): void
    {
        $this->get('/')->assertOk();
    }

    public function test_admin_can_login_with_matching_role_and_audit_log_is_recorded(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $response = $this->post('/login', [
            'email' => $admin->email,
            'password' => 'password',
            'role' => 'admin',
        ]);

        $this->assertAuthenticatedAs($admin);
        $response->assertRedirect(route('admin.dashboard', absolute: false));

        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $admin->id,
            'action' => AuditLog::ACTION_LOGIN,
        ]);
    }

    public function test_teacher_can_login_with_matching_role(): void
    {
        $teacherUser = User::factory()->create(['role' => 'teacher']);

        $response = $this->post('/login', [
            'email' => $teacherUser->email,
            'password' => 'password',
            'role' => 'teacher',
        ]);

        $this->assertAuthenticatedAs($teacherUser);
        $response->assertRedirect(route('teacher.dashboard', absolute: false));
    }

    public function test_student_can_login_with_matching_role(): void
    {
        $studentUser = User::factory()->create(['role' => 'student']);

        $response = $this->post('/login', [
            'email' => $studentUser->email,
            'password' => 'password',
            'role' => 'student',
        ]);

        $this->assertAuthenticatedAs($studentUser);
        $response->assertRedirect(route('student.dashboard', absolute: false));
    }

    public function test_login_fails_when_selected_role_does_not_match_user_role(): void
    {
        $studentUser = User::factory()->create(['role' => 'student']);

        $response = $this->post('/login', [
            'email' => $studentUser->email,
            'password' => 'password',
            'role' => 'admin',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('email');
    }

    public function test_logout_records_audit_log(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)
            ->post('/logout')
            ->assertRedirect('/');

        $this->assertGuest();
        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $admin->id,
            'action' => AuditLog::ACTION_LOGOUT,
        ]);
    }

    public function test_shared_dashboard_redirects_by_role(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $teacher = User::factory()->create(['role' => 'teacher']);
        $student = User::factory()->create(['role' => 'student']);

        $this->actingAs($admin)->get('/dashboard')->assertRedirect(route('admin.dashboard'));
        $this->actingAs($teacher)->get('/dashboard')->assertRedirect(route('teacher.dashboard'));
        $this->actingAs($student)->get('/dashboard')->assertRedirect(route('student.dashboard'));
    }

    public function test_role_middleware_blocks_cross_role_access(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $teacherUser = User::factory()->create(['role' => 'teacher']);
        Teacher::create(['user_id' => $teacherUser->id, 'nama' => 'Guru A', 'nip' => '11111']);

        $studentUser = User::factory()->create(['role' => 'student']);
        Student::create(['user_id' => $studentUser->id, 'nama' => 'Siswa A', 'nis' => '22222']);

        $this->actingAs($studentUser)->get('/admin/dashboard')->assertForbidden();
        $this->actingAs($studentUser)->get('/teacher/dashboard')->assertForbidden();

        $this->actingAs($teacherUser)->get('/admin/dashboard')->assertForbidden();
        $this->actingAs($teacherUser)->get('/student/dashboard')->assertForbidden();

        $this->actingAs($admin)->get('/student/dashboard')->assertForbidden();
        $this->actingAs($admin)->get('/teacher/dashboard')->assertForbidden();
    }

    public function test_guests_are_redirected_to_login_on_protected_routes(): void
    {
        $this->get('/admin/dashboard')->assertRedirect('/login');
        $this->get('/student/dashboard')->assertRedirect('/login');
        $this->get('/teacher/dashboard')->assertRedirect('/login');
    }
}
