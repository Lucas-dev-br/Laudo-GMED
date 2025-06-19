<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DevDocsController extends Controller
{
    public function show($page = 'overview')
    {
       $view = "dev.docs.$page";

    if (!view()->exists($view)) {
        abort(404);
    }

    return view($view);
    }
}
