<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CompanyAccess
{
    public function handle(Request $request, Closure $next)
    {
        $company = $request->route('company'); // Pega a empresa da rota
        $user = Auth::user();

        // Verifica se o parâmetro 'company' existe na rota
        if (!$company) {
            abort(404, 'Empresa não encontrada na rota.');
        }

        // Se não estiver logado, bloqueia
        if (!$user) {
            abort(403, 'Usuário não autenticado.');
        }

        // Se o usuário não tiver empresa associada, bloqueia
        if (!$user->company) {
            abort(403, 'Usuário não está associado a nenhuma empresa.');
        }

        // Compara o slug da empresa do usuário com o slug da rota
        if ($user->company->slug !== $company->slug) {
            abort(403, 'Acesso negado à empresa.');
        }

        return $next($request);
    }
}
