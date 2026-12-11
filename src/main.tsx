import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import { BrowserRouter } from "react-router";

import App from './App.tsx'
import { normalizePath } from './routes'

const container = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>
)

// A page pre-rendered for this exact address (scripts/prerender.js writes data-path):
// React takes over the existing HTML instead of redrawing it. Anything else (the dev
// server, the 404 page served for an unknown address) is rendered from scratch.
if (container.dataset.path === normalizePath(window.location.pathname)) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
