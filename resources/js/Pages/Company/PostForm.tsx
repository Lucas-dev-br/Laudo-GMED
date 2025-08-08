import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { log } from 'console';

// Componente de badge de status para cada arquivo
function StatusBadge({ status }: { status: string }) {
    const colors = {
        AGUARDANDO: 'bg-gray-300 text-gray-700',
        ENVIANDO: 'bg-blue-500 text-white',
        CONCLUIDO: 'bg-green-500 text-white',
        ERRO: 'bg-red-500 text-white',
    };
    return (
        <span
            className={`px-2 py-1 rounded text-xs font-semibold uppercase ${colors[status] || colors.AGUARDANDO}`}
        >
            {status}
        </span>
    );
}

// Função para formatar tamanho de arquivo em KB, MB, etc.
function formatFileSize(bytes: number) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024,
        sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'],
        i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

type FileStatus = 'AGUARDANDO' | 'ENVIANDO' | 'CONCLUIDO' | 'ERRO';

interface FileWithStatus {
    file: File;
    status: FileStatus;
    progress?: number;
    errorMessage?: string;
}

export default function FileUploadPage() {
    const [fileType, setFileType] = useState('HOLTER');
    const [observation, setObservation] = useState('');
    const [files, setFiles] = useState<FileWithStatus[]>([]);
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);

    // Adiciona arquivos selecionados/soltos
    const handleAddFiles = (newFiles: FileList | File[]) => {
        const arrFiles = Array.from(newFiles);

        // Opcional: filtro por extensões aceitas
        const acceptedExt = ['pdf', 'ecgdat'];
        const filteredFiles = arrFiles.filter((file) => {
            const ext = file.name.split('.').pop()?.toLowerCase() || '';
            return acceptedExt.includes(ext);
        });

        if (filteredFiles.length !== arrFiles.length) {
            console.log(filteredFiles, arrFiles);

            alert('Alguns arquivos foram ignorados por não estarem no formato permitido.');
        }

        setFiles((prev) => [
            ...prev,
            ...filteredFiles.map((file) => ({
                file,
                status: 'AGUARDANDO' as FileStatus,
                progress: 0,
            })),
        ]);
    };

    // Handlers para drag and drop
    const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleAddFiles(e.dataTransfer.files);
            e.dataTransfer.clearData();
        }
    }, []);

    // Input file change handler
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleAddFiles(e.target.files);
            e.target.value = '';
        }
    };

    // Remove arquivo da lista
    const removeFile = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    // Tentar reenvio
    const retryUpload = (index: number) => {
        uploadFile(index);
    };

    // Upload individual do arquivo
    const uploadFile = async (index: number) => {
        setFiles((prev) =>
            prev.map((f, i) =>
                i === index ? { ...f, status: 'ENVIANDO', progress: 0, errorMessage: undefined } : f
            )
        );

        const currentFile = files[index];

        if (!currentFile) return;

        const formData = new FormData();
        formData.append('file_sent', currentFile.file);
        formData.append('file_type', fileType);
        formData.append('status', 'pending');
        formData.append('repeat_exam', 'NO');
        formData.append('repeat_description', '');
        formData.append('exam_description', observation);

        const fileNameWithoutExt = currentFile.file.name.replace(/\.[^/.]+$/, '');
        formData.append('patient_name', fileNameWithoutExt);

        try {
            await axios.post('/file/send/contec', formData, {
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                    'Content-Type': 'multipart/form-data',
                },
                onUploadProgress: (event: ProgressEvent) => {
                    if (event.lengthComputable) {
                        const progress = Math.round((event.loaded * 100) / event.total);
                        setFiles((prev) =>
                            prev.map((f, i) =>
                                i === index ? { ...f, progress } : f
                            )
                        );
                    }
                },
            });

            setFiles((prev) =>
                prev.map((f, i) =>
                    i === index ? { ...f, status: 'CONCLUIDO', progress: 100 } : f
                )
            );
        } catch (error: any) {
            const errorMessage =
                error?.response?.data?.message || 'Erro ao enviar o arquivo.';

            setFiles((prev) =>
                prev.map((f, i) =>
                    i === index ? { ...f, status: 'ERRO', progress: 100, errorMessage } : f
                )
            );
        }
    };

    // Upload de todos arquivos pendentes
    const handleUpload = async () => {
        setUploading(true);

        for (let i = 0; i < files.length; i++) {
            if (files[i].status === 'AGUARDANDO' || files[i].status === 'ERRO') {
                // eslint-disable-next-line no-await-in-loop
                await uploadFile(i);
            }
        }

        setUploading(false);
    };

    return (
        <>
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Enviar Arquivo
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Faça upload dos arquivos de exames médicos
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form Section */}
                <div className="space-y-6">

                    {/* Exam Type */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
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
                                    <svg
                                        className="w-4 h-4 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Observation */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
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

                {/* Upload */}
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
                                <svg
                                    className="mx-auto h-12 w-12 text-gray-400"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 48 48"
                                >
                                    <path
                                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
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
                                        <svg
                                            className="animate-spin h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Enviando...
                                    </>
                                ) : (
                                    <>
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                            />
                                        </svg>
                                        Enviar Arquivos
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Lista de arquivo em andamento */}
                <div className="space-y-6">
                    {/* File List */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Uploads em andamento: ({files.length})
                        </h2>

                        {files.length === 0 ? (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <svg
                                    className="mx-auto h-12 w-12 mb-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                                <p>Nenhum arquivo selecionado</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {files.map((fileWithStatus, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-center justify-between p-3 rounded-lg ${fileWithStatus.status === 'ERRO'
                                            ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                                            : 'bg-gray-50 dark:bg-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                                            <div className="flex-shrink-0">
                                                {fileWithStatus.status === 'ERRO' ? (
                                                    <svg
                                                        className="w-8 h-8 text-red-500"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        className="w-8 h-8 text-gray-400"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                                        />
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
                                                    <svg
                                                        className="w-4 h-4"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                                        />
                                                    </svg>
                                                </button>
                                            )}

                                            <button
                                                onClick={() => removeFile(index)}
                                                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                                disabled={fileWithStatus.status === 'ENVIANDO'}
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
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
        </>
    );
}
