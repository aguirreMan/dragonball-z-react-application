import { createBrowserRouter, RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import Layout from './components/Layout'
import Home from './pages/Home'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'planets',
        lazy: async () => ({
          Component: (await import('./pages/Planets')).default,
        }),
      },
      {
        path: 'planets/:id',
        lazy: async () => ({
          Component: (await import('./pages/SinglePlanetsPage')).default,
        }),
      },
      {
        path: 'characters',
        lazy: async () => ({
          Component: (await import('./pages/Characters')).default,
        }),
      },
      {
        path: 'characters/:id',
        lazy: async () => ({
          Component: (await import('./pages/SingleCharactersPage')).default,
        }),
      },
      {
        path: 'transformations',
        lazy: async () => ({
          Component: (await import('./pages/TransformationPage')).default,
        }),
      },
      {
        path: 'arena',
        lazy: async () => ({
          Component: (await import('./pages/DragonBallArena')).default,
        }),
      },
    ],
  },
])

function App() {
  return (
    <MotionConfig reducedMotion='user'>
      <RouterProvider router={router} />
    </MotionConfig>
  )
}

export default App