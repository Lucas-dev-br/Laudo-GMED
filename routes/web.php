<?php

use App\Http\Controllers\DevController;
use App\Http\Controllers\DevDocsController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/dev', [DevController::class, 'index'])->name('dev.start');
Route::get('/dev/docs/{page?}', [DevDocsController::class, 'show'])->name('dev.docs');

// Route::middleware(['auth', 'admin'])->group(function () {
//     Route::get('/dev', [App\Http\Controllers\DevController::class, 'index'])->name('dev.dashboard');
// });


