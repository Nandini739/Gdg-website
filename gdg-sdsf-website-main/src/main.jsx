import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from "@vercel/analytics/react"
import App from './App.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Theme tokens — must come after bootstrap so our variables win
import '../index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Analytics />
        <App />
    </StrictMode>,
)