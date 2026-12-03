import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import PageTransition from './PageTransition'

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className='min-h-screen'>
      <Navbar />

      <main className='mx-auto max-w-7xl px-8 py-8'>
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </main>
    </div>
  )
}