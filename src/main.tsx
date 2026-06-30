import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import LivrariaRoutes from './routes/LivrariaRoutes.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <LivrariaRoutes></LivrariaRoutes>
  </BrowserRouter>

)
