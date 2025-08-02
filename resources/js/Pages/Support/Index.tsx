import React, { useState, useEffect } from 'react';
import { Head, useForm, router, usePage } from '@inertiajs/react';


type Company = {
    id: number;
    name: string;
};

type User = {
    id: number;
    name: string;
    email: string;
    company_id: number;
};

type Props = {
    companies: Company[];
    users: User[];
};

export default function SupportIndex({ companies = [], users: initialUsers = [] }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [message, setMessage] = useState<string | null>(null);

    const { data, setData, post, put, reset, errors } = useForm({
        name: '',
        email: '',
        company_id: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setData(name, value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const preparedData = {
            ...data,
            company_id: parseInt(data.company_id) || null,
        };

        if (editingId !== null) {
            router.put(`/users/${editingId}`, preparedData, {
                preserveScroll: true,
                onSuccess: () => {
                    setMessage('Usuário atualizado com sucesso!');
                    fetchUsers();
                    reset();
                    setEditingId(null);
                },
            });
        } else {
            router.post('/users', preparedData, {
                preserveScroll: true,
                onSuccess: () => {
                    setMessage('Usuário criado com sucesso!');
                    fetchUsers();
                    reset();
                },
            });
        }
    };

    const fetchUsers = () => {
        router.get('/support', {}, {
            preserveScroll: true,
            only: ['users'], // evita recarregar tudo
            onSuccess: (page) => {
                const updatedUsers = page.props.users as User[];
                setUsers(updatedUsers);
            }
        });
    };



    const handleEdit = (user: User) => {
        setEditingId(user.id);
        setData({
            name: user.name,
            email: user.email,
            company_id: user.company_id?.toString() || '',
        });
    };

    const handleCancelEdit = () => {
        reset();
        setEditingId(null);
    };

    useEffect(() => {
        if (message) {
            const timeout = setTimeout(() => setMessage(null), 4000);
            return () => clearTimeout(timeout);
        }
    }, [message]);

    return (
        <>
            <Head title="Usuários - Suporte" />

            {message && (
                <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
                    {message}
                </div>
            )}

            <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-md mt-8">
                <h1 className="text-2xl font-semibold mb-6">Registrar/Editar Usuários</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Nome:
                        </label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={data.name}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-400"
                        />
                        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email:
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-400"
                        />
                        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="company_id" className="block text-sm font-medium text-gray-700 mb-1">
                            Empresa:
                        </label>
                        <select
                            id="company_id"
                            name="company_id"
                            value={data.company_id}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-400 bg-white"
                        >
                            <option value="" disabled>
                                Selecione uma empresa
                            </option>
                            {companies.map((company) => (
                                <option key={company.id} value={company.id.toString()}>
                                    {company.name}
                                </option>
                            ))}
                        </select>
                        {errors.company_id && <p className="text-red-600 text-sm mt-1">{errors.company_id}</p>}
                    </div>

                    <div className="flex items-center space-x-3">
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                        >
                            {editingId !== null ? 'Salvar Edição' : 'Registrar'}
                        </button>
                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition"
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>

                <h2 className="text-xl font-semibold mt-10 mb-4">Usuários Registrados</h2>
                {users.length === 0 ? (
                    <p className="text-gray-500">Nenhum usuário registrado.</p>
                ) : (
                    <ul className="space-y-3">
                        {users.map((user) => (
                            <li
                                key={user.id}
                                className="flex justify-between items-center border-b border-gray-200 py-2"
                            >
                                <div>
                                    <span className="font-medium">{user.name}</span> ({user.email}) - Empresa:{' '}
                                    <span className="italic">
                                        {companies.find((c) => c.id === user.company_id)?.name || 'N/A'}
                                    </span>
                                </div>
                                <button
                                    onClick={() => handleEdit(user)}
                                    className="px-3 py-1 text-sm text-blue-600 hover:underline"
                                >
                                    Editar
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}
