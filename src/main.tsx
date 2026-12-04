import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.tsx'
import { Home } from './pages/Home/Home.tsx'
import { About } from './pages/About/About.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true, // Renders <Home /> at "/"
        element: <Home />,
      },
      {
        path: 'home', // Also renders <Home /> at "/home" if you need both
        element: <Home />,
      },
      {
        path: 'about', // Renders <About /> at "/about"
        element: <About />,
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
