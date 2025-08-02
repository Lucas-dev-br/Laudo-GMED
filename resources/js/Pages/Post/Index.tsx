import React from 'react';
import { usePage } from '@inertiajs/react';
import PostForm from './PostForm';

export default function Index() {
  const { props } = usePage();

  return (
    <div>
      <h1>Página de Posts</h1>

      {props.flash?.success && (
        <div style={{ color: 'green', marginBottom: '1rem' }}>
          {props.flash.success}
        </div>
      )}

      <PostForm
        uploadedFilePath={props.flash?.uploaded_file_path}
        flashSuccess={props.flash?.success}
      />

      <div style={{ marginTop: '2rem' }}>
        <h2>Posts existentes:</h2>
        {props.posts && props.posts.length > 0 ? (
          props.posts.map((post: any) => (
            <div key={post.id} style={{ borderBottom: '1px solid #ccc', padding: '0.5rem 0' }}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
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
          <p>Nenhum post cadastrado.</p>
        )}
      </div>
    </div>
  );
}
