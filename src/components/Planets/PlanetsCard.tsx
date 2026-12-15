import type { Planets } from '@/types/types'
import { Link } from 'react-router'
import { motion, type Variants, useReducedMotion } from 'motion/react'
import { Button } from '@/components/shared/Button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/shared/Card'
import { Badge } from '@/components/shared/Badge'

const planetVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },

  hover: {
    y: -4,
    scale: 1.015,
    transition: {
      type: 'spring',
      stiffness: 250,
      damping: 25,
    },
  },
}

const planetImageVariants: Variants = {
  visible: {
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },

  hover: {
    scale: 1.08,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

export default function PlanetsCard({ planet }: { planet: Planets }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      variants={planetVariants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className='text-universe-space'>
            {planet.name}
          </CardTitle>
          <Badge
            variant={planet.isDestroyed ? 'destructive' : 'success'}
            size='sm'
          >
            <span className='h-2 w-2 inline-block rounded-full bg-foreground' />
            {planet.isDestroyed ? "Destroyed" : "Thriving"}
          </Badge>
        </CardHeader>

        <CardContent>
          <div className="mb-4 overflow-hidden rounded-lg">
            <motion.img
              variants={planetImageVariants}
              src={planet.image}
              alt={planet.name}
              loading="lazy"
              className="h-64 w-full object-cover"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild className='px-18 bg-secondary hover:bg-universe-space'>
            <Link to={`/planets/${planet.id}`}>
              Ver Planeta →
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.article>
  )
}
