import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// The page is header.nav, main and footer.closing, each a direct child of <body> (SR-6).
// A wrapper div would sit outside those three, so the app renders into the body itself.
createRoot(document.body).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
