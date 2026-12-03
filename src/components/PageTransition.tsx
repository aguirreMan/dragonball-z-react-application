import type { ReactNode } from 'react'
import { motion } from 'motion/react'

interface PageTransitionProps {
    children: ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.3,
                ease: 'easeOut',
            }}
        >
            {children}
        </motion.div>
    )
}