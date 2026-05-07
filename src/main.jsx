import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LogiSense from './LogiSense.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LogiSense />
  </StrictMode>,
)
