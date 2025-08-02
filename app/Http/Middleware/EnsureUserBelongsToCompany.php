<?php
// app/Http/Middleware/EnsureUserBelongsToCompany.php

namespace App\Http\Middleware;

use Closure;

class EnsureUserBelongsToCompany
{
    public function handle($request, Closure $next)
    {
        $company = $request->route('company');

        if (auth()->check() && auth()->user()->company_id === $company->id) {
            return $next($request);
        }

        abort(403, 'Você não tem permissão para acessar esta empresa.');
    }
}
