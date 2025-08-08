import React, { useState } from 'react';
import { usePage } from '@inertiajs/react';
import StatusBadge from './../../Components/common/StatusBadge';

interface FileData {
    id: number;
    patient_name: string;
    file_type: string;
    status: string;
    created_at: string;
    updated_at: string;
    file_sent: string;
    repeat_description?: string;
}

interface FileSendsProps {
    company: Company;
    returnFiles: FileData[];
    folders: string[];
}

const FileSends: React.FC<FileSendsProps> = ({ company, returnFiles, folders }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('TODOS');

    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('TODOS');
    };

    console.log(returnFiles);


    const filteredFiles = returnFiles.filter((file) => {
        const matchesName = file.patient_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'TODOS' || file.status === statusFilter;
        return matchesName && matchesStatus;
    });

    return (
        <>
            <div className="mb-6">
                <h2 className="text-xl font-bold mb-4">Arquivos da empresa: {company.name}</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Visualize e gerencie os arquivos enviados para análise.
                </p>
            </div>

            { /* FOLDER */}
            {folders.map((folder) => (
                <div key={folder}>{folder}</div>
            ))}


            {/* Filtros */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Buscar por nome</label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Digite o nome do paciente..."
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>

                    <div className="lg:w-48">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                        >
                            <option value="TODOS">TODOS</option>
                            <option value="pending">AGUARDANDO</option>
                            <option value="analyzing">EM ANÁLISE</option>
                            <option value="done">CONCLUÍDO</option>
                        </select>
                    </div>

                    <div className="lg:w-auto">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">&nbsp;</label>
                        <button
                            onClick={clearFilters}
                            className="w-full lg:w-auto px-4 py-2 text-gray-600 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                        >
                            × Limpar
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabela */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-900">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Paciente</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Exame</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Observação</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700 uppercase">
                            {filteredFiles.map((file) => (
                                <tr key={file.id}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            {file.file_sent && (
                                                <a href={file.file_sent.startsWith('http') ? file.file_sent : `/storage/${file.file_sent}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                </a>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                    {file.patient_name}
                                                </p>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                                        ENVIADO EM: {new Date(file.created_at).toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                            <StatusBadge status={file.status} />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                        {file.file_type}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                        {file.repeat_description || '-'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400">
                                        --
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredFiles.length === 0 && (
                        <div className="p-4 text-center text-gray-500 dark:text-gray-400">Nenhum arquivo encontrado.</div>
                    )}
                </div>
            </div>

        </>
    );
}

export default FileSends;