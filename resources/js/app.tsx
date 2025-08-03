import React from 'react'
import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import { SidebarProvider } from './context/SidebarContext'
import '../css/app.css'

createInertiaApp({
  resolve: name => {
    // Mapeamento manual das páginas para evitar problemas com subpastas
    const pages: Record<string, any> = {
      'SignIn': () => import('./Pages/SignIn'),
      'ExamStatus': () => import('./Pages/ExamStatus'),
      'UploadFile': () => import('./Pages/UploadFile'),
      'ReportedExams': () => import('./Pages/ReportedExams'),
    }
    
    const page = pages[name]
    if (!page) {
      throw new Error(`Page ${name} not found`)
    }
    
    return page()
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      <SidebarProvider>
        <App {...props} />
      </SidebarProvider>
    )
  },
})
