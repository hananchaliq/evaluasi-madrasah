<?php

namespace Database\Seeders;

use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with 3 clean default accounts (1 per role)
     * ready for testing and initial production onboarding.
     */
    public function run(): void
    {
        $defaultPassword = Hash::make('password123');
        $verifiedAt = now();

        // 1. Default Administrator Account
        User::updateOrCreate(
            ['email' => 'admin@maknende.sch.id'],
            [
                'name' => 'Administrator MAKN Ende',
                'role' => 'admin',
                'email_verified_at' => $verifiedAt,
                'password' => $defaultPassword,
            ],
        );

        // 2. Default Teacher Account + minimal linked Teacher profile
        $teacherUser = User::updateOrCreate(
            ['email' => 'guru@maknende.sch.id'],
            [
                'name' => 'Guru Default MAKN Ende',
                'role' => 'teacher',
                'email_verified_at' => $verifiedAt,
                'password' => $defaultPassword,
            ],
        );

        Teacher::updateOrCreate(
            ['user_id' => $teacherUser->id],
            [
                'nama' => 'Guru Default MAKN Ende',
                'nip' => '199001012020121001',
            ],
        );

        // 3. Default Student Account + minimal linked Student profile (kelas_id null)
        $studentUser = User::updateOrCreate(
            ['email' => 'siswa@maknende.sch.id'],
            [
                'name' => 'Siswa Default MAKN Ende',
                'role' => 'student',
                'email_verified_at' => $verifiedAt,
                'password' => $defaultPassword,
            ],
        );

        Student::updateOrCreate(
            ['user_id' => $studentUser->id],
            [
                'nama' => 'Siswa Default MAKN Ende',
                'nis' => '20260001',
                'kelas_id' => null,
            ],
        );
    }
}
