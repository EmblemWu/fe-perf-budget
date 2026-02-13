import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { GlobalErrorBoundary } from './app/error-boundary'
import { AppProviders } from './app/providers'
import { appRouter } from './app/router'
import { initVitalsCollection } from './lib/vitals/collector'
import './index.css'

initVitalsCollection()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalErrorBoundary>
      <AppProviders>
        <RouterProvider router={appRouter} />
      </AppProviders>
    </GlobalErrorBoundary>
  </StrictMode>,
)
