import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface PageTransitionProps {
    children: ReactNode
    pathname: string
}

export default function PageTransition({ children, pathname }: PageTransitionProps) {
    const reduceMotion = useReducedMotion()

    return (
        <motion.div
            key={pathname}
            initial={reduceMotion ? false : { opacity: 0.7, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                opacity: { duration: 0.15, ease: 'easeOut' },
                y: { duration: 0.32, ease: 'easeOut' },
            }}
        >
            {children}
        </motion.div>
    )
}
