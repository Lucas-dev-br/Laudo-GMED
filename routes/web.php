<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

Route::get('/teste', function () {
    return Inertia::render('Teste');
});

Route::get('/teste2', function () {
    return Inertia::render('Allison');
});
