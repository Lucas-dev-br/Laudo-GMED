import React from 'react'
import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import '../css/app.css'

createInertiaApp({
  resolve: name => {
    return import(`./Pages/${name}.tsx`)
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
