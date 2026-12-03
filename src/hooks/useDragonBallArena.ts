import { dragonBallArenaReducer, initialDragonBallArenaState } from '@/utils/DragonBallArenaReducer'
import type { Character } from '@/types/types'
import { useReducer, useCallback } from 'react'

export function useDragonBallArena() {
  const [state, dispatch] = useReducer(dragonBallArenaReducer, initialDragonBallArenaState)

  const setActiveSlot = useCallback((slot: 'left' | 'right' | null) => {
    dispatch({ type: 'SET_ACTIVE_SLOT', slot })
  }, [dispatch])

  const selectCharacter = useCallback((character: Character | null) => {
    dispatch({ type: 'SELECT_CHARACTER', character })
  }, [dispatch])

  function swapCharacters() {
    dispatch({ type: 'SWAP_CHARACTERS' })
  }

  function startBattle() {
    dispatch({ type: 'START_BATTLE' })
  }

  function pickWinner() {
    const randomLuck = Math.random()
    dispatch({ type: 'PICK_WINNER', luck: randomLuck })
  }

  const resetArena = useCallback(() => {
    dispatch({ type: 'RESET_ARENA' })
  }, [dispatch])

  return {
    leftSideCharacter: state.leftSideCharacter,
    rightSideCharacter: state.rightSideCharacter,
    activeSlot: state.activeSlot,
    phase: state.phase,
    winner: state.winner,
    isUpset: state.isUpset,
    pickWinner,
    setActiveSlot,
    selectCharacter,
    swapCharacters,
    startBattle,
    resetArena,
  }
}
