import React, { useState } from 'react';
import MainLayout from '../Components/Layout/MainLayout';
import StatusBadge from '../Components/common/StatusBadge';

interface Exam {
  id: number;
  name: string;
  examType: string;
  status: string;
  sentAt: string;
  updatedAt: string;
  observation?: string;
}

const ExamStatus: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('2025-08-02');
  const [statusFilter, setStatusFilter] = useState('TODOS');

  // Dados mockados baseados na imagem
  const exams: Exam[] = [
    {
      id: 1,
      name: 'THIAGO MARQUES DE JESUS OLIVEIRA',
      examType: 'HOLTER',
      status: 'AGUARDANDO',
      sentAt: '02/08/2025 11:05:05',
      updatedAt: '02/08/2025 11:05:05'
    },
    {
      id: 2,
      name: 'MIRIAN CORREIA',
      examType: 'HOLTER',
      status: 'AGUARDANDO',
      sentAt: '02/08/2025 10:57:31',
      updatedAt: '02/08/2025 10:57:31'
    },
    {
      id: 3,
      name: 'CARLOS FRANCISCO QUEIROZ',
      examType: 'MAPA',
      status: 'AGUARDANDO',
      sentAt: '02/08/2025 10:48:35',
      updatedAt: '02/08/2025 10:48:35'
    },
    {
      id: 4,
      name: 'ANTONIO CARLOS AMORIM DE JESUS',
      examType: 'MAPA',
      status: 'AGUARDANDO',
      sentAt: '02/08/2025 10:40:17',
      updatedAt: '02/08/2025 10:40:17'
    },
    {
      id: 5,
      name: 'MARIA DA CONCEIÇÃO SOUZA SILVA',
      examType: 'HOLTER',
      status: 'AGUARDANDO',
      sentAt: '01/08/2025 10:35:08',
      updatedAt: '01/08/2025 10:35:08'
    },
    {
      id: 6,
      name: 'MARIA DA GLORIA DE LIMA SILVA',
      examType: 'MAPA',
      status: 'AGUARDANDO',
      sentAt: '01/08/2025 10:02:55',
      updatedAt: '01/08/2025 10:02:55'
    },
    {
      id: 7,
      name: 'JOSENILDO DA SILVA OLIVEIRA',
      examType: 'MAPA',
      status: 'AGUARDANDO',
      sentAt: '01/08/2025 09:06:17',
      updatedAt: '01/08/2025 09:06:17'
    },
    {
      id: 8,
      name: 'ORLANDO PEREIRA SANTOS',
      examType: 'HOLTER',
      status: 'AGUARDANDO',
      sentAt: '01/08/2025 08:51:52',
      updatedAt: '01/08/2025 08:51:52'
    },
    {
      id: 9,
      name: 'ANTONIO MARCOS CORDEIRO PEREIRA',
      examType: 'HOLTER',
      status: 'AGUARDANDO',
      sentAt: '01/08/2025 08:30:15',
      updatedAt: '01/08/2025 08:30:15'
    }
  ];

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedDate('2025-08-02');
    setStatusFilter('TODOS');
  };

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'TODOS' || exam.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Status de Exames
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Gerencie e acompanhe o status dos exames médicos
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              BUSCAR POR NOME
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Digite o nome do paciente..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          {/* Date Filter */}
          <div className="lg:w-48">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Data
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Status Filter */}
          <div className="lg:w-48">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Status
            </label>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none bg-white dark:bg-gray-700"
              >
                <option value="TODOS">TODOS</option>
                <option value="AGUARDANDO">AGUARDANDO</option>
                <option value="EM_ANALISE">EM ANÁLISE</option>
                <option value="CONCLUIDO">CONCLUÍDO</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Clear Button */}
          <div className="lg:w-auto">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              &nbsp;
            </label>
            <button
              onClick={clearFilters}
              className="w-full lg:w-auto px-4 py-2 text-gray-600 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              × Limpar
            </button>
          </div>
        </div>
      </div>

      {/* Exams Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  NOME
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  EXAME
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  OBSERVAÇÃO
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ATUALIZADO EM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  AÇÕES
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {exam.name}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            ENVIADO EM: {exam.sentAt}
                          </span>
                        </div>
                      </div>
                      <StatusBadge status={exam.status} />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {exam.examType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {exam.observation || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {exam.updatedAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default ExamStatus; 