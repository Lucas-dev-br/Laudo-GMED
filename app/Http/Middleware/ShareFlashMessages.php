<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ShareFlashMessages
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Só adiciona flash se for resposta Inertia
        if ($response instanceof \Inertia\Response) {
            $response->with([
                'flash' => [
                    'success' => session('success'),
                    'error' => session('error'),
                ],
            ]);
        }

        return $response;
    }
}
