<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

// Rota de login
Route::get('/login', function () {
    return Inertia::render('SignIn');
});

// Rota principal - Status de Exames
Route::get('/', function () {
    return Inertia::render('ExamStatus');
});

// Status de Exames
Route::get('/status', function () {
    return Inertia::render('ExamStatus');
});

// Upload de Arquivos
Route::get('/upload', function () {
    return Inertia::render('UploadFile');
});

// Exames Laudados
Route::get('/reported', function () {
    return Inertia::render('ReportedExams');
});

// Rotas de teste (pode ser removido em produção)
Route::get('/teste', function () {
    return Inertia::render('Teste');
});

Route::get('/teste2', function () {
    return Inertia::render('Allison');
});

