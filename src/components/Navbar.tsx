import { NavLink } from 'react-router'
import { motion } from 'motion/react'

const navLinks = [
  { to: '/', label: 'DBZ' },
  { to: '/characters', label: 'Characters' },
  { to: '/planets', label: 'Planets' },
  { to: '/transformations', label: 'Transformations' },
  { to: '/arena', label: 'Arena' },
]

export default function Navbar() {
  return (
    <motion.header
      className='sticky top-0 z-50 w-full bg-secondary'
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
      }}
    >
      <div className='mx-auto flex max-w-7xl items-center justify-between px-8 py-6'>
        <nav aria-label='Main navigation' className='flex gap-6'>
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative text-lg font-bold uppercase tracking-wide transition-colors ${isActive
                  ? 'text-foreground'
                  : 'text-gray-400 hover:text-foreground'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className='inline-block'
                  >
                    {label}
                  </motion.span>

                  {isActive && (
                    <motion.span
                      aria-hidden='true'
                      layoutId='activeNav'
                      className='absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-orange-500'
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}