<?php

namespace App\Http\Controllers\Admin;

use App\Exports\TemplateExport;
use App\Http\Controllers\Controller;
use App\Imports\FirstSheetOnlyImport;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Response;
use Maatwebsite\Excel\Facades\Excel;
use Maatwebsite\Excel\Validators\ValidationException;

class ImportController extends Controller
{
    public function __construct(
        private readonly AuditLogService $auditLogService,
    ) {}

    public function show(string $type): Response
    {
        $config = config("imports.{$type}");
        abort_unless(is_array($config) && isset($config['title'], $config['class']), 404);

        return inertia('Admin/Imports/Show', [
            'type' => $type,
            'title' => $config['title'],
            'description' => $config['description'] ?? null,
            'columns' => $config['columns'] ?? [],
            'notes' => $config['notes'] ?? [],
        ]);
    }

    public function store(Request $request, string $type): RedirectResponse
    {
        $config = config("imports.{$type}");

        if (! is_array($config) || ! isset($config['class'], $config['title'], $config['redirect'])) {
            return back()->withErrors([
                'file' => "Import type '{$type}' tidak ditemukan.",
            ]);
        }

        $request->validate([
            'file' => ['required', 'file', 'mimes:xlsx,xls,csv', 'max:5120'],
        ]);

        try {
            $import = new ($config['class']);
            Excel::import(new FirstSheetOnlyImport($import), $request->file('file'));

            $inserted = $import->inserted ?? 0;
            $skipped = $import->skipped ?? 0;
            $errorsList = $import->errorsList ?? [];

            if ($inserted === 0) {
                $detail = ! empty($errorsList)
                    ? ' Detail: '.implode(' | ', $errorsList)
                    : ' (File kosong atau format salah).';

                return back()->withErrors([
                    'file' => "Tidak ada data baru yang masuk.{$detail}",
                ]);
            }

            $title = strtolower($config['title']);
            $message = "Import {$title} selesai! {$inserted} data berhasil masuk.";

            if ($skipped > 0) {
                $message .= " ({$skipped} data dilewati).";
            }

            $this->auditLogService->logImport($request->user(), $config['title'], $request);

            return redirect()
                ->route($config['redirect'])
                ->with('success', $message);
        } catch (ValidationException $e) {
            $errorMessages = [];

            foreach ($e->failures() as $failure) {
                $errorMessages[] = "Baris {$failure->row()} ({$failure->attribute()}): {$failure->errors()[0]}";
            }

            return back()->withErrors(['file' => implode(' | ', $errorMessages)]);
        } catch (\Throwable $e) {
            Log::error("Import {$type} failed: {$e->getMessage()}", [
                'exception' => $e,
                'user_id' => $request->user()?->id,
            ]);

            return back()->withErrors([
                'file' => 'Import gagal diproses. Pastikan format file dan data sesuai template.',
            ]);
        }
    }

    public function downloadTemplate(string $type)
    {
        $config = config("imports.{$type}");
        abort_unless(is_array($config) && isset($config['title'], $config['template']), 404);

        $fileName = 'template_import_'.str($type)->slug().'.xlsx';

        return Excel::download(
            new TemplateExport($config['title'], $config['template'], $config),
            $fileName,
        );
    }
}
