import { memo, useRef } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import type { Character } from '@/types/types'

interface FighterSelectorProps {
  characters: Character[]
  activeSlot: 'left' | 'right' | null
  onOpenChange: (open: boolean) => void
  onCharacterSelect: (character: Character) => void
}


function FighterSelector({ characters, activeSlot, onOpenChange, onCharacterSelect }: FighterSelectorProps) {
  // activeSlot is already null by the time the dialog closes, so remember which slot opened it.
  const openerSlotRef = useRef<'left' | 'right'>('left')

  return (
    <Dialog.Root open={activeSlot !== null} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className='fixed inset-0 bg-black' />
        <Dialog.Content
          onOpenAutoFocus={() => {
            if (activeSlot) openerSlotRef.current = activeSlot
          }}
          onCloseAutoFocus={(e) => {
            // No Dialog.Trigger exists, so Radix has nothing to return focus to.
            e.preventDefault()
            document.getElementById(`fighter-slot-${openerSlotRef.current}`)?.focus()
          }}
          className='fixed top-1/2 left-1/2 max-h-[80vh] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-card p-6'>
          <Dialog.Title className="text-2xl font-black text-primary">
            Select a character
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Choose a character to compete in the Dragon Ball Arena.
          </Dialog.Description>
          <div className='mt-6 grid grid-cols-2 gap-4 md:grid-cols-4'>
            {characters.map((character) => (
              <button
                type='button'
                key={character.id}
                onClick={() => onCharacterSelect(character)}
                className='w-full p-4 text-center'
              >
                <img
                  src={character.image}
                  alt=""
                  className='h-40 w-full object-contain'
                />
                <p className="font-bold">{character.name}</p>
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default memo(FighterSelector)