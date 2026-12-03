import { createBrowserRouter, RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Planets from './pages/Planets'
import SinglePlanetsPage from './pages/SinglePlanetsPage'
import Characters from './pages/Characters'
import SingleCharactersPage from './pages/SingleCharactersPage'
import TransformationsPage from './pages/TransformationPage'
import DragonBallArena from './pages/DragonBallArena'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'planets', element: <Planets /> },
      { path: '/planets/:id', element: <SinglePlanetsPage /> },
      { path: 'characters', element: <Characters /> },
      { path: 'characters/:id', element: <SingleCharactersPage /> },
      { path: 'transformations', element: <TransformationsPage /> },
      {
        path: 'arena',
        element: (
          <DragonBallArena />
        ),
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
