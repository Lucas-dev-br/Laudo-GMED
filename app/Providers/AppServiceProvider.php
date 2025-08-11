<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Schema::defaultStringLength(191);

        Inertia::share('company', function () {
            return request()->route('company') ?? null;
        });

        Inertia::share([
            'auth' => function () {
                $user = auth()->user();
                return $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'company' => $user->company ? [
                        'id' => $user->company->id,
                        'slug' => $user->company->slug,
                        'name' => $user->company->name,
                    ] : null,
                ] : null;
            },
        ]);
    }
}
