<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class AuthController extends Controller
{
    /**
     * Mostrar página de login
     */
    public function showLogin()
    {
        return Inertia::render('SignIn');
    }

    /**
     * Processar login
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string',
            'password' => 'required|string',
        ]);

        // Lógica de autenticação básica
        // Em produção, isso deve ser substituído por autenticação real
        if ($request->email && $request->password) {
            // Simular autenticação bem-sucedida
            session(['user_authenticated' => true]);
            session(['user_name' => 'contec']);
            
            return redirect()->route('dashboard');
        }

        return back()->withErrors([
            'email' => 'Credenciais inválidas.',
        ]);
    }

    /**
     * Processar logout
     */
    public function logout(Request $request)
    {
        session()->forget(['user_authenticated', 'user_name']);
        
        return redirect()->route('login');
    }
} 