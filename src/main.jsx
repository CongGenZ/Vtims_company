import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './index.css'
import router from './router/index.jsx'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(

<StrictMode>
  <ThemeProvider>
     <RouterProvider router={router} />   {/* ✅ FIX */}
  </ThemeProvider>
</StrictMode>

)
