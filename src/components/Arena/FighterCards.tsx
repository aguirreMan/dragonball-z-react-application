import { memo } from 'react'
import type { Character } from '@/types/types'
import FighterSlot from './FighterSlot'
import ArenaVS from './ArenaVS'


interface FighterCardProps {
  leftSide: Character | null
  rightSide: Character | null
  onCharacterSelect: (selection: 'left' | 'right') => void
}

function FighterCards({ leftSide, rightSide, onCharacterSelect }: FighterCardProps) {
  return (
    <div className='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
      <FighterSlot side='left' character={leftSide} onCharacterSelect={onCharacterSelect} />
      <ArenaVS leftSideFilled={leftSide !== null} rightSideFilled={rightSide !== null} />
      <FighterSlot side='right' character={rightSide} onCharacterSelect={onCharacterSelect} />
    </div>
  )
}

export default memo(FighterCards)