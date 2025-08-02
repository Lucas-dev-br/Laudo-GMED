import React, { useState, useRef } from 'react';

type UploadStatus = 'aguardando' | 'enviando' | 'concluido' | 'erro';

interface UploadItem {
    id: string;
    file: File;
    status: UploadStatus;
    progress: number;
}

export default function MultiUploadPostForm() {
    const [uploads, setUploads] = useState<UploadItem[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Função que inicia o upload do arquivo
    const uploadFile = (upload: UploadItem) => {
        setUploads((old) =>
            old.map((u) =>
                u.id === upload.id ? { ...u, status: 'enviando', progress: 0 } : u
            )
        );

        const formData = new FormData();
        formData.append('title', 'Título teste');
        formData.append('content', 'Conteúdo teste');
        formData.append('file_sent', upload.file);

        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/posts');
        if (csrfToken) {
            xhr.setRequestHeader('X-CSRF-TOKEN', csrfToken);
        }

        xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
                const progress = Math.round((event.loaded / event.total) * 100);
                setUploads((old) =>
                    old.map((u) =>
                        u.id === upload.id ? { ...u, progress } : u
                    )
                );
            }
        };

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                setUploads((old) =>
                    old.map((u) =>
                        u.id === upload.id ? { ...u, status: 'concluido', progress: 100 } : u
                    )
                );
            } else {
                setUploads((old) =>
                    old.map((u) =>
                        u.id === upload.id ? { ...u, status: 'erro', progress: 100 } : u
                    )
                );
            }
        };

        xhr.onerror = () => {
            setUploads((old) =>
                old.map((u) =>
                    u.id === upload.id ? { ...u, status: 'erro', progress: 100 } : u
                )
            );
        };

        xhr.send(formData);
    };

    // Handler do input file
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Valida extensão .ecgdat
        if (file.name.split('.').pop()?.toLowerCase() !== 'ecgdat') {
            alert('Apenas arquivos .ecgdat são permitidos.');
            e.target.value = '';
            return;
        }

        const id = `${Date.now()}_${file.name}`;

        const newUpload: UploadItem = {
            id,
            file,
            status: 'aguardando',
            progress: 0,
        };

        setUploads((old) => [...old, newUpload]);

        // Limpa o input
        e.target.value = '';

        // Inicia o upload imediatamente
        uploadFile(newUpload);
    };

    return (
        <div>
            <h1>Enviar Posts com Arquivos (.ecgdat)</h1>

            <input
                type="file"
                accept=".ecgdat"
                onChange={handleFileChange}
                ref={fileInputRef}
            />

            <h3>Uploads em andamento:</h3>
            <ul>
                {uploads.length === 0 && <li>Nenhum upload iniciado.</li>}
                {uploads.map(({ id, file, status, progress }) => (
                    <li key={id} style={{ marginBottom: 8 }}>
                        <strong>{file.name}</strong> — Status: {status} — Progresso: {progress}%
                        {status === 'erro' && <span style={{ color: 'red' }}> (Erro no upload)</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
}
