import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import type { ResumeSchema } from '@kurone-kito/jsonresume-types'
import './index.css'
import AppModules from './AppModules.tsx'
import resumeJson from './resume.json'

// App bootstrap: mount the router and the module-composition root component.

const cv: ResumeSchema = resumeJson as ResumeSchema

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppModules cv={cv} />
    </BrowserRouter>
  </React.StrictMode>,
)
