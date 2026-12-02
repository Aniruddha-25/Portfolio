import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { IconContext } from 'react-icons'
import './index.css'
import App from './App.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Every icon is decorative (beside text or inside a labelled button), so hide them from screen readers. */}
    <IconContext.Provider value={{ attr: { 'aria-hidden': 'true' } }}>
      <App />
    </IconContext.Provider>
  </StrictMode>,
)
