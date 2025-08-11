<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FileController;
use App\Http\Controllers\FileDownloadController;
use App\Http\Controllers\SupportController;
use App\Http\Controllers\UserController;
use App\Models\Company;
use App\Models\FileContec;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

Route::middleware('web')->group(function () {
    Route::get('/support', [SupportController::class, 'index'])->name('support.index');
    Route::post('/users', [UserController::class, 'store']);
    Route::put('/users/{id}', [UserController::class, 'update']);

    Route::get('/login', function () {
        return Inertia::render('SignIn');
    })->name('login');

    Route::post('/login', [LoginController::class, 'login'])->name('login.attempt');
    Route::get('/logout', [LoginController::class, 'logout'])->name('logout');
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/file/send/contec', [FileController::class, 'store'])->name('files.store');
    Route::post('/file/send/contec', [FileController::class, 'store'])->name('files.store');
});

Route::middleware(['auth'])->group(function () {

    Route::get('/admin/dashboard', fn() => Inertia::render('Admin/Dashboard'))->name('admin.dashboard');
    Route::get('/doctor/dashboard', fn() => Inertia::render('Doctor/Dashboard'))->name('doctor.dashboard');

    Route::get('/doctor/exams', function () {
        return Inertia::render('Doctor/Exams');
    })->name('doctor.exams');

});


Route::middleware(['auth', 'company.access'])->prefix('company/{company:slug}')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'companyDashboard'])->name('company.dashboard');

    Route::get('/status', function (Company $company) {
        $companyFolder = 'files/' . $company->slug;
        $folders = [];

        if (Storage::disk('local')->exists($companyFolder)) {
            $folders = collect(Storage::disk('local')->directories($companyFolder))
                ->map(fn($path) => str_replace($companyFolder . '/', '', $path))
                ->toArray();
        }

        // Aqui você faz a consulta no banco usando o company_id do $company
        $returnFiles = FileContec::where('company_id', $company->id)
            ->where('deleted', 0)        // Se usar exclusão lógica
            ->where('status', 'pending') // Ou qualquer filtro desejado
            ->get(['id', 'patient_name', 'file_type', 'status', 'file_sent', 'created_at', 'updated_at', 'repeat_description'])
            ->toArray();

        return Inertia::render('Company/Status', [
            'company' => $company,
            'folders' => $folders,
            'returnFiles' => $returnFiles,
        ]);
    })->name('company.status');

    Route::get('/download/{file}', [FileDownloadController::class, 'download'])
        ->name('file.download');

    Route::get('/upload', function (Company $company) {
        return Inertia::render('Company/UploadFile', [
            'returnFiles' => FileContec::with(['company', 'user', 'doctor'])
                ->where('company_id', auth()->user()->company_id)
                ->get(),
            'auth_user' => auth()->user(), // Para user_id
            'flash' => session()->only(['success', 'uploaded_file_path']), // <-- array aqui
        ]);
    })->name('UploadFile.index');
});
