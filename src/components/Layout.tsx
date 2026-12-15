import { useLocation, useOutlet } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import Navbar from './Navbar'
import PageTransition from './PageTransition'

export default function Layout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const outlet = useOutlet()

  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <div
        aria-hidden="true"
        className="grid-backdrop pointer-events-none fixed inset-0 -z-10"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-[20%] left-1/2 -z-10 md:h-105 md:w-170 -translate-x-1/2 rounded-full blur-2xl md:blur-3xl"
        style={{
          opacity: 0.6,
          background:
            'radial-gradient(ellipse at center, rgba(255,107,0,0.14), rgba(56,189,248,0.08) 55%, transparent 50%)',
        }}
        animate={
          reduceMotion
            ? undefined
            : {
              opacity: [0.6, 0.9, 0.6],
              scale: [1, 1.08, 1],
            }
        }
        transition={
          reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-8">
        <PageTransition pathname={pathname}>
          {outlet}
        </PageTransition>
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          DBZ Universe
        </motion.p>
      </footer>
    </div>
  )
}
