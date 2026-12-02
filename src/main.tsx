import { createRoot } from 'react-dom/client'
import './theme.css'
import App from './App'

// Component anatomy variants: every file is scoped by a data-* attribute, so loading all is safe.
import.meta.glob('./ui/variants/*/*.css', { eager: true })

createRoot(document.getElementById('root')!).render(<App />)
