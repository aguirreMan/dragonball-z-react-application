import type { CharacterResponse } from '@/types/types'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import CharacterCard from './CharacterCard'

const gridVariants: Variants = {
  hidden: {},

  visible: {
    transition: {
      delayChildren: (index) => Math.min(index * 0.05, 0.3),
    },
  },
}

export default function CharacterGrid({
  characters,
}: {
  characters: CharacterResponse
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      hidden={characters.items.length === 0}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      variants={gridVariants}
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
    >
      {characters.items.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
        />
      ))}
    </motion.div>
  )
}