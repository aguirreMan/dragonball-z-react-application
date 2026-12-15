import type { ReactNode } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'motion/react'

interface PageTransitionProps {
    children: ReactNode
    pathname: string
}

export default function PageTransition({ children, pathname }: PageTransitionProps) {
    const reduceMotion = useReducedMotion()

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={pathname}
                initial={
                    reduceMotion ? false : { opacity: 0.7, y: 12 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: reduceMotion ? 0 : 0.25,
                        ease: 'easeOut',
                    },
                }}
                exit={
                    reduceMotion
                        ? undefined
                        : {
                            opacity: 0,
                            y: -12,
                            transition: {
                                duration: 0.2,
                                ease: 'easeIn',
                            },
                        }
                }
            >
                {children}
            </motion.div>
        </AnimatePresence >
    )
}
