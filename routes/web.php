<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\FileController;
use App\Http\Controllers\SupportController;
use App\Http\Controllers\UserController;
use App\Models\Company;
use App\Models\FileContec;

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
    Route::get('/admin/dashboard', function () {
        return Inertia::render('Admin/Dashboard');
    })->name('admin.dashboard');

    Route::get('/laudista/home', function () {
        return Inertia::render('Laudista/Home');
    })->name('laudista.home');
});

Route::middleware(['auth', 'company.access'])->prefix('company/{company:slug}')->group(function () {
    Route::get('/dashboard', fn(Company $company) => Inertia::render('Company/Dashboard', [
        'company' => $company,
    ]))->name('company.dashboard');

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
