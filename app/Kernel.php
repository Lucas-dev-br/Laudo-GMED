<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    protected $middlewareGroups = [
        'web' => [
            // outros middlewares...
            \App\Http\Middleware\HandleInertiaRequests::class,
            // outros middlewares do grupo web...
        ],

        'api' => [
            // outros middlewares de API...
            'throttle:api',
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
        ],
    ];

    protected $routeMiddleware = [
        // outros middlewares registrados...
        'company.access' => \App\Http\Middleware\CompanyAccess::class,
    ];
}
