import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

/**
 * Punto de entrada CSR: React toma el div#root vacío del HTML
 * y lo hidrata con el árbol de componentes completo.
 * Todo lo que el usuario ve es generado aquí en el cliente.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
