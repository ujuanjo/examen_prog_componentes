import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// importamos bootstrap para que se vean los estilos
import "bootstrap/dist/css/bootstrap.min.css";
// importamos iconos de bootsrap
import "bootstrap-icons/font/bootstrap-icons.css";
// cargar los estilos que personalizamos
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
