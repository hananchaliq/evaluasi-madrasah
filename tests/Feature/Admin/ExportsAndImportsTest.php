<?php

namespace Tests\Feature\Admin;

use App\Exports\EvaluationResultsExport;
use App\Exports\StudentsExport;
use App\Exports\TeachersExport;
use App\Exports\TemplateExport;
use Maatwebsite\Excel\Facades\Excel;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;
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
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ExportsAndImportsTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    private function seedExportData(): void
    {
        $tingkatan = Tingkatan::create(['nama' => 'X']);
        $kelas = Kelas::create(['nama' => 'X RPL', 'tingkatan_id' => $tingkatan->id]);
        $cat = SubjectCategory::create(['nama' => 'Umum']);
        $subject = Subject::create(['nama' => 'Matematika', 'subject_category_id' => $cat->id]);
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

        $tUser = User::factory()->create(['email' => 'guru.export@test.com', 'role' => 'teacher']);
        $teacher = Teacher::create(['user_id' => $tUser->id, 'nama' => 'Guru Export', 'nip' => '19900101']);

        $sUser = User::factory()->create(['email' => 'siswa.export@test.com', 'role' => 'student']);
        $student = Student::create([
            'user_id' => $sUser->id,
            'nama' => 'Siswa Export',
            'nis' => '20260001',
            'kelas_id' => $kelas->id,
        ]);

        TeachingAssignment::create([
            'teacher_id' => $teacher->id,
            'subject_id' => $subject->id,
            'kelas_id' => $kelas->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
        ]);

        Evaluation::create([
            'student_id' => $student->id,
            'teacher_id' => $teacher->id,
            'evaluation_period_id' => $period->id,
            'academic_year_id' => $ay->id,
            'semester_id' => $sem->id,
            'status' => Evaluation::STATUS_SUBMITTED,
            'average_score' => 4.6,
            'submitted_at' => now(),
        ]);
    }

    public function test_all_12_export_endpoints_work_without_dates_and_with_dates(): void
    {
        $this->seedExportData();

        $this->actingAs($this->admin)
            ->get(route('admin.exports.index'))
            ->assertOk();

        $excelRoutes = [
            'admin.exports.teachers.excel',
            'admin.exports.students.excel',
            'admin.exports.kelas.excel',
            'admin.exports.subjects.excel',
            'admin.exports.assignments.excel',
            'admin.exports.evaluations.excel',
        ];

        $pdfRoutes = [
            'admin.exports.teachers.pdf',
            'admin.exports.students.pdf',
            'admin.exports.kelas.pdf',
            'admin.exports.subjects.pdf',
            'admin.exports.assignments.pdf',
            'admin.exports.evaluations.pdf',
        ];

        // 1. WITHOUT date params (must NOT throw Undefined array key "start_date"!)
        foreach ($excelRoutes as $routeName) {
            $this->actingAs($this->admin)
                ->get(route($routeName))
                ->assertOk();
        }

        foreach ($pdfRoutes as $routeName) {
            $response = $this->actingAs($this->admin)->get(route($routeName));
            $response->assertOk();
            $this->assertStringContainsString('application/pdf', (string) $response->headers->get('content-type'));
        }

        // 2. WITH only end_date (must pass validation!)
        $this->actingAs($this->admin)
            ->get(route('admin.exports.teachers.excel', ['end_date' => now()->toDateString()]))
            ->assertOk();

        // 3. WITH both start_date and end_date
        $this->actingAs($this->admin)
            ->get(route('admin.exports.evaluations.excel', [
                'start_date' => now()->subDays(7)->toDateString(),
                'end_date' => now()->toDateString(),
            ]))
            ->assertOk();

        // 4. Invalid range (end_date < start_date) fails validation
        $this->actingAs($this->admin)
            ->get(route('admin.exports.teachers.excel', [
                'start_date' => '2026-12-10',
                'end_date' => '2026-12-01',
            ]))
            ->assertSessionHasErrors('end_date');
    }

    public function test_students_export_includes_user_email_and_pdf_views_are_clean(): void
    {
        $this->seedExportData();

        $export = new StudentsExport();
        $rows = $export->collection();
        $mapped = $export->map($rows->first());

        $this->assertSame('siswa.export@test.com', $mapped[3]);

        // Students blade view must NOT have stray "AN" before <!DOCTYPE html>
        $html = view('reports.students', [
            'students' => Student::with(['user', 'kelas'])->withCount('evaluations')->get(),
            'printedAt' => now(),
            'startDate' => null,
            'endDate' => null,
        ])->render();

        $this->assertStringStartsWith('<!DOCTYPE html>', ltrim($html));
        $this->assertStringContainsString('X RPL', $html);

        // Subjects blade view renders category without broken kode column
        $subjectsHtml = view('reports.subjects', [
            'subjects' => Subject::with('subjectCategory')->get(),
            'printedAt' => now(),
            'startDate' => null,
            'endDate' => null,
        ])->render();

        $this->assertStringNotContainsString('<th>Kode</th>', $subjectsHtml);
        $this->assertStringContainsString('Umum', $subjectsHtml);
    }

    public function test_all_11_import_pages_and_templates_work(): void
    {
        $types = array_keys(config('imports'));
        $this->assertCount(11, $types);

        foreach ($types as $type) {
            $this->actingAs($this->admin)
                ->get(route('admin.imports.show', $type))
                ->assertOk();

            $this->actingAs($this->admin)
                ->get(route('admin.imports.template', $type))
                ->assertOk();
        }

        // Unknown type and dot-notation key both return 404 (never 500 TypeError)
        $this->actingAs($this->admin)
            ->get(route('admin.imports.show', 'nonexistent'))
            ->assertNotFound();

        $this->actingAs($this->admin)
            ->get('/admin/imports/teachers.class/import')
            ->assertNotFound();
    }

    public function test_exports_prevent_formula_injection_and_respect_anonymous_periods(): void
    {
        $this->seedExportData();

        $student = Student::firstOrFail();
        $student->update(['nama' => '=HYPERLINK("http://evil.example","Klik")']);

        // Formula prefix is neutralized in StudentsExport
        $studentsExport = new StudentsExport();
        $mappedStudent = $studentsExport->map($studentsExport->collection()->first());
        $this->assertSame('\'=HYPERLINK("http://evil.example","Klik")', $mappedStudent[1]);

        // Period defaults to is_anonymous = true -> student identity masked in EvaluationResultsExport & PDF view
        $evalExport = new EvaluationResultsExport();
        $mappedEval = $evalExport->map($evalExport->collection()->first());
        $this->assertSame('Anonim', $mappedEval[1]);

        $pdfHtml = view('reports.evaluations', [
            'evaluations' => Evaluation::with(['student.kelas', 'teacher.teachingAssignments.subject', 'evaluationPeriod'])->get(),
            'printedAt' => now(),
            'startDate' => null,
            'endDate' => null,
        ])->render();
        $this->assertStringContainsString('Anonim', $pdfHtml);
        $this->assertStringNotContainsString('HYPERLINK', $pdfHtml);
    }

    public function test_import_teachers_handles_numeric_nip_empty_rows_and_prevents_orphan_users_on_duplicate_nip(): void
    {
        $csv = implode("\n", [
            'nama,email,nip',
            'Guru Satu,guru1.imp@test.com,199001012015011001',
            'Guru Duplikat NIP,guru2.imp@test.com,199001012015011001',
            ',,',
        ]);

        $file = UploadedFile::fake()->createWithContent('teachers.csv', $csv);

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'teachers'), ['file' => $file])
            ->assertRedirect(route('admin.teachers.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('teachers', ['nip' => '199001012015011001']);
        $this->assertDatabaseHas('users', ['email' => 'guru1.imp@test.com']);
        // Duplicate NIP row MUST NOT leave an orphaned user!
        $this->assertDatabaseMissing('users', ['email' => 'guru2.imp@test.com']);
    }

    public function test_import_students_handles_numeric_nis_empty_rows_and_normalizes_password(): void
    {
        $tingkatan = Tingkatan::create(['nama' => 'X']);
        Kelas::create(['nama' => 'X RPL', 'tingkatan_id' => $tingkatan->id]);

        $csv = implode("\n", [
            'nama,email,kelas,nis',
            'Siswa Angka,siswa.angka@test.com,X RPL,20260099',
            'Siswa Huruf,siswa.huruf@test.com,X RPL,NIS-ABC',
            ',,,',
        ]);

        $file = UploadedFile::fake()->createWithContent('students.csv', $csv);

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'students'), ['file' => $file])
            ->assertRedirect(route('admin.students.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('students', ['nis' => '20260099']);
        $userHuruf = User::where('email', 'siswa.huruf@test.com')->firstOrFail();
        $this->assertTrue(Hash::check('nis-abc', $userHuruf->password));
    }

    public function test_import_master_entities_end_to_end(): void
    {
        // 1. Tingkatans
        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'tingkatans'), [
                'file' => UploadedFile::fake()->createWithContent('tingkatans.csv', "nama\nX\nXI\n"),
            ])
            ->assertRedirect(route('admin.tingkatans.index'));
        $this->assertDatabaseHas('tingkatans', ['nama' => 'X']);

        // 2. Kelas
        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'kelas'), [
                'file' => UploadedFile::fake()->createWithContent('kelas.csv', "nama_kelas,tingkatan\nX IPA 1,X\n"),
            ])
            ->assertRedirect(route('admin.kelas.index'));
        $this->assertDatabaseHas('kelas', ['nama' => 'X IPA 1']);

        // 3. Subject categories & subjects
        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'subject-categories'), [
                'file' => UploadedFile::fake()->createWithContent('cats.csv', "nama\nKeagamaan\n"),
            ])
            ->assertRedirect(route('admin.subject-categories.index'));

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'subjects'), [
                'file' => UploadedFile::fake()->createWithContent('subjects.csv', "nama_mapel,kategori\nFikih,Keagamaan\n"),
            ])
            ->assertRedirect(route('admin.subjects.index'));
        $this->assertDatabaseHas('subjects', ['nama' => 'Fikih']);

        // 4. Academic years & semesters & evaluation periods & questions
        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'academic-years'), [
                'file' => UploadedFile::fake()->createWithContent('ay.csv', "nama,is_active\n2026/2027,1\n"),
            ])
            ->assertRedirect(route('admin.academic-years.index'));

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'semesters'), [
                'file' => UploadedFile::fake()->createWithContent('sem.csv', "nama,tahun_ajaran,is_active\nGanjil,2026/2027,1\n"),
            ])
            ->assertRedirect(route('admin.semesters.index'));

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'evaluation-periods'), [
                'file' => UploadedFile::fake()->createWithContent(
                    'periods.csv',
                    "nama,tahun_ajaran,semester,tanggal_mulai,tanggal_selesai,is_active,is_locked,is_anonymous\nPeriode Impor,2026/2027,Ganjil,2026-07-01,2026-12-31,1,0,1\n"
                ),
            ])
            ->assertRedirect(route('admin.evaluation-periods.index'));
        $this->assertDatabaseHas('evaluation_periods', ['nama' => 'Periode Impor']);

        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'questions'), [
                'file' => UploadedFile::fake()->createWithContent('q.csv', "pertanyaan,urutan,is_active\nGuru ramah?,1,1\n"),
            ])
            ->assertRedirect(route('admin.questions.index'));
        $this->assertDatabaseHas('questions', ['pertanyaan' => 'Guru ramah?']);

        // 5. Teaching assignments
        Teacher::create(['nama' => 'Guru A', 'nip' => '777888']);
        $this->actingAs($this->admin)
            ->post(route('admin.imports.store', 'teaching-assignments'), [
                'file' => UploadedFile::fake()->createWithContent(
                    'ta.csv',
                    "nip_guru,nama_mapel,kelas,tahun_ajaran,semester\n777888,Fikih,X IPA 1,2026/2027,Ganjil\n"
                ),
            ])
            ->assertRedirect(route('admin.teaching-assignments.index'));
        $this->assertDatabaseCount('teaching_assignments', 1);
    }

    public function test_downloaded_two_sheet_excel_template_has_guide_formatting_and_round_trip_imports_cleanly(): void
    {
        $config = config('imports.teachers');
        $rawXlsx = Excel::raw(
            new TemplateExport($config['title'], $config['template'], $config),
            \Maatwebsite\Excel\Excel::XLSX,
        );

        $tmpPath = tempnam(sys_get_temp_dir(), 'tpl_teachers_').'.xlsx';
        file_put_contents($tmpPath, $rawXlsx);

        try {
            $spreadsheet = IOFactory::load($tmpPath);

            // Verify 2 sheets: Data Import + Panduan & Contoh
            $this->assertSame(['Data Import', 'Panduan & Contoh'], $spreadsheet->getSheetNames());

            $dataSheet = $spreadsheet->getSheetByName('Data Import');
            $this->assertNotNull($dataSheet);
            $this->assertSame('nama', $dataSheet->getCell('A1')->getValue());
            $this->assertSame('email', $dataSheet->getCell('B1')->getValue());
            $this->assertSame('nip', $dataSheet->getCell('C1')->getValue());
            $this->assertSame('A2', $dataSheet->getFreezePane());
            $this->assertSame(NumberFormat::FORMAT_TEXT, $dataSheet->getStyle('C2')->getNumberFormat()->getFormatCode());

            // Fill row 2 on Data Import while leaving Sheet 2 ("Panduan & Contoh") untouched
            $dataSheet->setCellValue('A2', 'Ust. Round Trip');
            $dataSheet->setCellValue('B2', 'roundtrip.guru@maknende.sch.id');
            $dataSheet->setCellValueExplicit('C2', '199105152020121007', \PhpOffice\PhpSpreadsheet\Cell\DataType::TYPE_STRING);

            IOFactory::createWriter($spreadsheet, 'Xlsx')->save($tmpPath);

            $uploaded = new UploadedFile(
                $tmpPath,
                'template_import_teachers.xlsx',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                null,
                true,
            );

            $this->actingAs($this->admin)
                ->post(route('admin.imports.store', 'teachers'), ['file' => $uploaded])
                ->assertRedirect(route('admin.teachers.index'))
                ->assertSessionHas('success');

            $this->assertDatabaseHas('teachers', ['nip' => '199105152020121007']);
            $this->assertDatabaseHas('users', ['email' => 'roundtrip.guru@maknende.sch.id']);
        } finally {
            @unlink($tmpPath);
        }
    }

    public function test_styled_excel_exports_include_branded_headers_and_dynamic_formulas(): void
    {
        $this->seedExportData();

        $rawTeachers = Excel::raw(new TeachersExport(), \Maatwebsite\Excel\Excel::XLSX);
        $rawEvals = Excel::raw(new EvaluationResultsExport(), \Maatwebsite\Excel\Excel::XLSX);

        $tmpTeachers = tempnam(sys_get_temp_dir(), 'exp_teachers_').'.xlsx';
        $tmpEvals = tempnam(sys_get_temp_dir(), 'exp_evals_').'.xlsx';
        file_put_contents($tmpTeachers, $rawTeachers);
        file_put_contents($tmpEvals, $rawEvals);

        try {
            $tBook = IOFactory::load($tmpTeachers);
            $tSheet = $tBook->getActiveSheet();
            $this->assertStringContainsString('MAKN', (string) $tSheet->getCell('A1')->getValue());
            $this->assertSame('Nama Guru', $tSheet->getCell('B5')->getValue());
            $this->assertSame('Guru Export', $tSheet->getCell('B6')->getValue());
            $this->assertSame('A6', $tSheet->getFreezePane());
            $this->assertSame('=SUM(E6:E6)', $tSheet->getCell('E7')->getValue());

            $eBook = IOFactory::load($tmpEvals);
            $eSheet = $eBook->getActiveSheet();
            $this->assertSame('Anonim', $eSheet->getCell('B6')->getValue());
            $this->assertStringContainsString('AVERAGEIF', (string) $eSheet->getCell('E7')->getValue());
        } finally {
            @unlink($tmpTeachers);
            @unlink($tmpEvals);
        }
    }
}
