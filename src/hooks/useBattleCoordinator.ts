import { useState, useEffect, useRef, useCallback } from 'react'

interface UseBattleCoordinatorProps {
  onStartBattle: () => void
  onPickWinner: () => void
}

export function useBattleCoordinator({ onStartBattle, onPickWinner }: UseBattleCoordinatorProps) {
  const [countDown, setCountDown] = useState(5)

  const countdownInterval = useRef<ReturnType<typeof setInterval> | null>(null)
  const tickerRef = useRef(5)

  //console.log('usebattle rendering ', countDown)

  function finishBattle() {
    if (countdownInterval.current) {
      clearInterval(countdownInterval.current)
      countdownInterval.current = null
    }
    onPickWinner()
  }

  function handleTimer() {
    tickerRef.current -= 1
    setCountDown(tickerRef.current)

    if (tickerRef.current <= 0) {
      finishBattle()
    }
  }

  function startFight() {
    //tickerRef.current = 5
    setCountDown(5)
    onStartBattle()

    if (countdownInterval.current) clearInterval(countdownInterval.current)

    countdownInterval.current = setInterval(handleTimer, 1000)
  }

  const resetFight = useCallback(() => {
    tickerRef.current = 5
    setCountDown(5)

    if (countdownInterval.current) {
      clearInterval(countdownInterval.current)
    }
  }, [])


  useEffect(() => {
    return () => {
      if (countdownInterval.current) clearInterval(countdownInterval.current)
    }
  }, [])

  // const previousResetFight = useRef(resetFight)

  /*
    useEffect(() => {
      console.count('Coordinator effect executed')
  
      console.log(
        'Same resetFight reference:',
        Object.is(previousResetFight.current, resetFight)
      )
  
      previousResetFight.current = resetFight
    })
  */
  return { startFight, resetFight, countDown }
}
