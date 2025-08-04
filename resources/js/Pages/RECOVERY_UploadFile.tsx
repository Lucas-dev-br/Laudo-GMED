import React, { useState } from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import StatusBadge from '../../Components/common/StatusBadge';

interface FileWithStatus {
    file: File;
    status: 'PENDENTE' | 'ENVIANDO' | 'CONCLUÍDO' | 'ERRO';
    progress?: number;
    errorMessage?: string;
}

const UploadFile: React.FC = () => {
    // const { auth } = usePage().props as any;

    const [patientName, setPatientName] = useState('');
    const [companyId, setCompanyId] = useState('');
    const [userId, setUserId] = useState('');
    const [fileType, setFileType] = useState<'ecgdat' | 'pdf'>('ecgdat');

    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState<FileWithStatus[]>([]);
    const [uploading, setUploading] = useState(false);
    const [examType, setExamType] = useState('HOLTER');
    const [observation, setObservation] = useState('');

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const newFiles = Array.from(e.dataTransfer.files).map(file => ({
                file,
                status: 'PENDENTE' as const
            }));
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            const newFiles = Array.from(e.target.files).map(file => ({
                file,
                status: 'PENDENTE' as const
            }));
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const retryUpload = (index: number) => {
        setFiles(prev => prev.map((f, i) =>
            i === index ? { ...f, status: 'PENDENTE', errorMessage: undefined } : f
        ));
    };

    const handleUpload = async () => {
        if (files.length === 0) return;
        setUploading(true);

        for (let i = 0; i < files.length; i++) {
            const currentFile = files[i];
            setFiles(prev => prev.map((f, index) => index === i ? { ...f, status: 'ENVIANDO', progress: 0, errorMessage: undefined } : f));

            const formData = new FormData();
            formData.append('file_sent', currentFile.file);
            formData.append('company_id', companyId);
            formData.append('user_id', userId);
            formData.append('file_type', fileType);
            formData.append('exam_description', observation);
            formData.append('status', 'pending');
            formData.append('repeat_exam', 'NO');  // Ajuste se quiser permitir no front

            formData.append('_token', document.querySelector('meta[name="csrf-token"]').getAttribute('content'));

            try {
                const response = await fetch('/file/send/contec', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        // 'Content-Type' não deve ser setado quando usa FormData
                        'Accept': 'application/json',
                        // Autorizar se necessário (ex: Authorization Bearer)
                    },
                });

                if (!response.ok) {
                    throw new Error(`Erro: ${response.statusText}`);
                }

                setFiles(prev => prev.map((f, index) => index === i ? { ...f, status: 'CONCLUÍDO', progress: 100 } : f));
            } catch (error) {
                setFiles(prev => prev.map((f, index) => index === i ? { ...f, status: 'ERRO', progress: 0, errorMessage: error.message } : f));
                showNotification(`Erro ao enviar ${currentFile.file.name}: ${error.message}`, 'error');
            }
        }

        setUploading(false);
    };


    const showNotification = (message: string, type: 'success' | 'error' | 'warning') => {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 translate-x-full`;

        // Definir cores baseado no tipo
        const colors = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-white'
        };

        notification.className += ` ${colors[type]}`;

        // Ícone baseado no tipo
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠'
        };

        notification.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="text-lg font-bold">${icons[type]}</span>
        <p class="text-sm">${message}</p>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-auto text-white hover:text-gray-200">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    `;

        document.body.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);

        // Remover automaticamente após 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.add('translate-x-full');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Enviar Arquivo
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Faça upload dos arquivos de exames médicos
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form Section */}
                <div className="space-y-6">
                    {/* Doctor ID */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Informações do Médico
                        </h2>

                        {/* Company ID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                ID da Empresa
                            </label>
                            <input
                                type="text"
                                value={companyId}
                                onChange={e => setCompanyId(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg"
                                placeholder="Digite o ID da empresa"
                            />
                        </div>

                        {/* User ID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                ID do Usuário
                            </label>
                            <input
                                type="text"
                                value={userId}
                                onChange={e => setUserId(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg"
                                placeholder="Digite o ID do usuário"
                            />
                        </div>

                    </div>

                    {/* Exam Type Selection */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Tipo de Exame
                        </h2>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Selecione o Tipo
                            </label>
                            <div className="relative">
                                <select
                                    value={fileType}
                                    onChange={e => setFileType(e.target.value)}
                                    className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none bg-white dark:bg-gray-700"
                                >
                                    <option value="HOLTER">HOLTER</option>
                                    <option value="MAPA">MAPA</option>
                                    <option value="ECG">ECG</option>
                                    <option value="ESPIROMETRIA">ESPIROMETRIA</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Observation */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Observações
                        </h2>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Observações (Opcional)
                            </label>
                            <textarea
                                value={observation}
                                onChange={(e) => setObservation(e.target.value)}
                                placeholder="Digite observações sobre o exame..."
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Upload Area */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Área de Upload
                        </h2>

                        <div
                            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                                }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <input
                                type="file"
                                multiple
                                onChange={handleChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                accept=".pdf,.jpg,.jpeg,.png,.dicom,.zip"
                            />

                            <div className="space-y-4">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>

                                <div>
                                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                                        Arraste e solte arquivos aqui
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        ou clique para selecionar arquivos
                                    </p>
                                </div>

                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    <p>Formatos aceitos: PDF, JPG, PNG, DICOM, ZIP</p>
                                    <p>Tamanho máximo: 50MB por arquivo</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={handleUpload}
                                disabled={files.length === 0 || uploading}
                                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                            >
                                {uploading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Enviando...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                        Enviar Arquivos
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* File List */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Uploads em andamento: ({files.length})
                        </h2>

                        {files.length === 0 ? (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <svg className="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <p>Nenhum arquivo selecionado</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {files.map((fileWithStatus, index) => (
                                    <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${fileWithStatus.status === 'ERRO'
                                        ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                                        : 'bg-gray-50 dark:bg-gray-700'
                                        }`}>
                                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                                            <div className="flex-shrink-0">
                                                {fileWithStatus.status === 'ERRO' ? (
                                                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                    {fileWithStatus.file.name}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {formatFileSize(fileWithStatus.file.size)}
                                                </p>

                                                {/* Error Message */}
                                                {fileWithStatus.status === 'ERRO' && fileWithStatus.errorMessage && (
                                                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                                        {fileWithStatus.errorMessage}
                                                    </p>
                                                )}

                                                {/* Progress Bar */}
                                                {fileWithStatus.status === 'ENVIANDO' && fileWithStatus.progress !== undefined && (
                                                    <div className="mt-2">
                                                        <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-600">
                                                            <div
                                                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                                style={{ width: `${fileWithStatus.progress}%` }}
                                                            ></div>
                                                        </div>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                            {fileWithStatus.progress}% concluído
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <StatusBadge status={fileWithStatus.status} />

                                            {/* Retry Button for Error */}
                                            {fileWithStatus.status === 'ERRO' && (
                                                <button
                                                    onClick={() => retryUpload(index)}
                                                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                                    title="Tentar novamente"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                    </svg>
                                                </button>
                                            )}

                                            <button
                                                onClick={() => removeFile(index)}
                                                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                                disabled={fileWithStatus.status === 'ENVIANDO'}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default UploadFile; 