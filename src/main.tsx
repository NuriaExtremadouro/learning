import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { loadSavedProgress } from './app/bootstrap'
import { routes } from './app/routes'
import './index.css'

// Vite's base ('/learning/'), so links like "/course" work under the GitHub Pages sub-path.
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL.replace(/\/$/, '') })

loadSavedProgress().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
})
