import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './tailwind.css'
import './index.css'
import App from './App.tsx'

const elementoPrincipal = document.getElementById('root')

if (!elementoPrincipal) {
  throw new Error('Não encontrei o elemento principal do DeskHelp.')
}

createRoot(elementoPrincipal).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
