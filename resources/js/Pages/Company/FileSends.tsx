
import React from 'react';
import { usePage } from '@inertiajs/react';

export default function FileSends() {
    const { props } = usePage<{
        returnFiles: any[];
    }>();
   
    return (
        <div style={{ marginTop: '2rem' }}>
            <h2>Arquivos enviados:</h2>
            {props.returnFiles && props.returnFiles.length > 0 ? (
                props.returnFiles.map((post) => (
                    <div key={post.id} style={{ borderBottom: '1px solid #ccc', padding: '0.5rem 0' }}>
                        <p>ID: {post.id}</p>
                        <p>Nome: {post.patient_name}</p>
                        {post.file_sent && (
                            <a
                                href={post.file_sent.startsWith('http') ? post.file_sent : `/storage/${post.file_sent}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                📥 Download do arquivo
                            </a>
                        )}
                    </div>
                ))
            ) : (
                <p>Nenhum arquivo cadastrado.</p>
            )}
        </div>
    );
}
