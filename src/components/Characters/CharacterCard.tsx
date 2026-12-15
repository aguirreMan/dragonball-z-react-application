import type { Character } from '@/types/types'
import { Link } from 'react-router'
import { motion, type Variants } from 'motion/react'
import { Button } from '@/components/shared/Button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/shared/Card'
import { AffiliationBadge } from '@/components/Characters/AffiliationBadge'


const imageVariants: Variants = {
  visible: {
    scale: 1,
    y: 0,
  },

  hover: {
    scale: 1.06,
    y: -6,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: 'easeOut' },
  },
}

const MotionLink = motion.create(Link)

export default function CharacterCard({ character }: { character: Character }) {

  return (
    <motion.article
      variants={cardVariants}
      whileHover="hover"
    >
      <Card>
        <CardHeader>
          <CardTitle className='text-primary'>
            {character.name}
          </CardTitle>
          <AffiliationBadge
            affiliation={character.affiliation}
            size='sm'
            className='top-2 right-2 absolute'
          />
        </CardHeader>
        <CardContent>
          <motion.img
            variants={imageVariants}
            src={character.image}
            alt={character.name}
            loading="lazy"
            className="mb-4 h-64 w-full rounded-lg object-contain"
          />
        </CardContent>
        <CardFooter>
          <Button
            asChild
            className="mt-auto inline-block w-full border border-primary/20 bg-secondary text-center font-semibold text-primary hover:border-primary/60 hover:bg-secondary/80"
          >
            <MotionLink
              to={`/characters/${character.id}`}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              View Character →
            </MotionLink>
          </Button>
        </CardFooter>
      </Card>
    </motion.article>
  )
}
