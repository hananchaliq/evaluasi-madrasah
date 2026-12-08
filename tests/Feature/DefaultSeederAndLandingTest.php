<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DefaultSeederAndLandingTest extends TestCase
{
    use RefreshDatabase;

    public function test_welcome_page_renders_and_hides_public_registration(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->where('canLogin', true)
            ->where('canRegister', false)
        );
    }

    public function test_database_seeder_creates_exactly_three_clean_default_role_accounts_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);
        // Run a second time to verify idempotency
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(3, User::count());
        $this->assertSame(1, DB::table('teachers')->count());
        $this->assertSame(1, DB::table('students')->count());

        $emptyTables = [
            'academic_years',
            'semesters',
            'tingkatans',
            'kelas',
            'subject_categories',
            'subjects',
            'questions',
            'teaching_assignments',
            'evaluation_periods',
            'evaluations',
            'evaluation_answers',
            'notifications',
            'audit_logs',
        ];

        foreach ($emptyTables as $table) {
            $this->assertSame(0, DB::table($table)->count(), "Expected table {$table} to be empty.");
        }

        $admin = User::where('email', 'admin@maknende.sch.id')->firstOrFail();
        $this->assertSame('Administrator MAKN Ende', $admin->name);
        $this->assertSame('admin', $admin->role);

        $teacher = User::where('email', 'guru@maknende.sch.id')->firstOrFail();
        $this->assertSame('Guru Default MAKN Ende', $teacher->name);
        $this->assertSame('teacher', $teacher->role);
        $this->assertNotNull($teacher->teacher);

        $student = User::where('email', 'siswa@maknende.sch.id')->firstOrFail();
        $this->assertSame('Siswa Default MAKN Ende', $student->name);
        $this->assertSame('student', $student->role);
        $this->assertNotNull($student->student);
        $this->assertNull($student->student->kelas_id);
    }

    public function test_all_three_default_seeded_accounts_can_login_and_open_dashboards(): void
    {
        $this->seed(DatabaseSeeder::class);

        $cases = [
            ['email' => 'admin@maknende.sch.id', 'dashboard' => '/admin/dashboard'],
            ['email' => 'guru@maknende.sch.id', 'dashboard' => '/teacher/dashboard'],
            ['email' => 'siswa@maknende.sch.id', 'dashboard' => '/student/dashboard'],
        ];

        foreach ($cases as $case) {
            $loginResponse = $this->post('/login', [
                'email' => $case['email'],
                'password' => 'password123',
            ]);

            $loginResponse->assertRedirect($case['dashboard']);
            $this->assertAuthenticated();

            $dashboardResponse = $this->get($case['dashboard']);
            $dashboardResponse->assertOk();

            $this->post('/logout');
            $this->assertGuest();
        }
    }
}
