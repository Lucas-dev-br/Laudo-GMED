import { useForm, Head } from '@inertiajs/react';
import React from 'react';

export default function Login() {
    const { data, setData, post, errors } = useForm({
        email: '',
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(name, value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    // Função auxiliar para pegar todos os erros em array
    const getErrors = () => {
        return Object.values(errors);
    };

    return (
        <>
            <Head title="Login" />
            <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
                <h1 className="text-xl font-semibold mb-4">Login</h1>

                {/* Área fixa para mostrar erros, se houver */}
                {getErrors().length > 0 && (
                    <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
                        <ul className="list-disc list-inside space-y-1">
                            {getErrors().map((error, idx) => (
                                <li key={idx}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            required
                            className="w-full border px-3 py-2 rounded"
                        />
                    </div>

                    <div>
                        <label>Senha:</label>
                        <input
                            type="password"
                            name="password"
                            value={data.password}
                            onChange={handleChange}
                            required
                            className="w-full border px-3 py-2 rounded"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </>
    );
}
