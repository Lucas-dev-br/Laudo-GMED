import React from 'react';
import SignIn from '../Components/Auth/SignIn';
import { router } from '@inertiajs/react';
import axios from 'axios';

export default function SignInPage() {
  
  async function handleSignIn(data: { email: string; password: string }) {
     try {
      const response = await axios.post('https://clinicaportaldasaude.com.br/app/public/api/patient-by-cpf/20865082120', {
        user: data.email,
        password: data.password,
      });

      console.log('Login realizado com sucesso:', response.data);

      // Redirecionar para o painel admin
      router.visit('/admin');
    } catch (error: any) {
      if (error.response) {
        console.error('Erro de login:', error.response.data);
        alert('Credenciais inválidas. Verifique e tente novamente.');
      } else {
        console.error('Erro ao tentar autenticar:', error.message);
        alert('Erro inesperado ao tentar login.');
      }
    }
  };

  return <SignIn onSubmit={handleSignIn} />;
}