import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { SmoothScroll } from '@/lib/SmoothScroll'
import App, { preloadRoute } from './App'
import './styles/index.css'

const root = document.getElementById('root')!
// Prerendered HTML stays visible until the current route's code is ready; React then takes over the container.
preloadRoute(import.meta.env.VITE_PREVIEW ? window.location.hash.slice(1) || '/' : window.location.pathname).then(() =>
  createRoot(root).render(
  <StrictMode>
    <HelmetProvider>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </HelmetProvider>
  </StrictMode>,
))
