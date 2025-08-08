import React from 'react'
import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import { SidebarProvider } from './context/SidebarContext'
import axios from 'axios'
import '../css/app.css'
import './utils/axios';

// Configura axios com token CSRF
const token = document.head.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
if (token) {
  axios.defaults.headers.common['X-CSRF-TOKEN'] = token
}

// ⚠️ Novo resolve usando import.meta.glob
createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.tsx') // ou .jsx conforme seu projeto
    return pages[`./Pages/${name}.tsx`]() // ajuste se a extensão for .jsx
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      <SidebarProvider>
        <App {...props} />
      </SidebarProvider>
    )
  },
})
