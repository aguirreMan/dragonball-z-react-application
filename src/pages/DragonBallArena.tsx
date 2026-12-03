import { useMemo, useCallback } from 'react' //Profiler } from 'react'
//import { handleRender } from '@/utils/profiler'
import { useFetchData } from '@/hooks/useFetchData'
import { useDragonBallArena } from '@/hooks/useDragonBallArena'
import { useBattleCoordinator } from '@/hooks/useBattleCoordinator'
import type { CharacterResponse } from '@/types/types'
import { BASE_URL } from '@/utils/constants'
import { parseKi } from '@/utils/Kiformatter'
import FighterCards from '@/components/Arena/FighterCards'
import FighterSelector from '@/components/Arena/FighterSelector'
import ArenaController from '@/components/Arena/ArenaController'
import ArenaBattleModal from '@/components/Arena/ArenaBattleModal'

export default function DragonBallArena() {
  const { data } = useFetchData<CharacterResponse>(`${BASE_URL}/characters?limit=58`)
  const arena = useDragonBallArena()

  const battleRoster = useMemo(() => {
    return data?.items.filter((character) => {
      const maxKi = parseKi(character.maxKi)
      return maxKi !== null && maxKi > 0n
    }) ?? []
  }, [data?.items])

  const battleCoordinator = useBattleCoordinator({
    onStartBattle: arena.startBattle,
    onPickWinner: arena.pickWinner,
  })

  const { resetArena: resetArenaState } = arena
  const { resetFight } = battleCoordinator

  const resetArena = useCallback(() => {
    resetArenaState()
    resetFight()
  }, [resetArenaState, resetFight])

  const setActiveSlot = arena.setActiveSlot


  const handleOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setActiveSlot(null)
    }
  }, [setActiveSlot])

  return (
    <section className='mx-auto max-w-5xl px-4 py-10 space-y-10'>
      <h1 className='text-arena-primary text-shadow-arena-glow text-4xl md:text-5xl font-black text-center tracking-tight'>
        Dragon Ball Arena
      </h1>
      <FighterCards
        leftSide={arena.leftSideCharacter}
        rightSide={arena.rightSideCharacter}
        onCharacterSelect={arena.setActiveSlot}
      />
      {/*Render arena controls here */}
      {arena.phase === 'characters_ready' && (
        <div className='flex justify-center gap-4'>
          <ArenaController
            phase={arena.phase}
            onStartBattle={battleCoordinator.startFight}
            onSwap={arena.swapCharacters}
          />
        </div>
      )}

      <FighterSelector
        characters={battleRoster}
        activeSlot={arena.activeSlot}
        onOpenChange={handleOpenChange}
        onCharacterSelect={arena.selectCharacter}
      />


      <ArenaBattleModal
        left={arena.leftSideCharacter}
        right={arena.rightSideCharacter}
        winnerSide={arena.winner}
        isUpset={arena.isUpset}
        isOpen={arena.phase === 'comparing_characters' || arena.phase === 'picking_winner'}
        onClose={resetArena}
        countDown={battleCoordinator.countDown}
        phase={arena.phase}
      />

    </section >
  )
}
