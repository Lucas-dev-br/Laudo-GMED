<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    protected $middlewareGroups = [
        'auth' => [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \App\Http\Middleware\ShareFlashMessages::class,
        ],
        'web' => [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \App\Http\Middleware\ShareFlashMessages::class,
        ],

        'api' => [
            'throttle:api',
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
            \App\Http\Middleware\ShareFlashMessages::class,
        ],
    ];

    protected $routeMiddleware = [
        'company.access' => \App\Http\Middleware\CompanyAccess::class,
    ];
}
