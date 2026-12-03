import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { animate, AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { displayKi, type FeaturedFighter } from './power'

const scanSteps = 1_000_000

function BasePowerReadout({ ki, animateScan }: { ki: bigint | null; animateScan: boolean }) {
  const [scanStep, setScanStep] = useState(0)
  const scanning = animateScan && ki !== null && ki > 0n

  useEffect(() => {
    if (!scanning) return

    const controls = animate(0, scanSteps, {
      duration: 1.8,
      ease: 'circOut',
      onUpdate: (step) => setScanStep(Math.round(step)),
      onComplete: () => setScanStep(scanSteps),
    })
    return () => controls.stop()
  }, [scanning])

  const shownKi = scanning ? (ki * BigInt(scanStep)) / BigInt(scanSteps) : ki

  return (
    <div className='mt-2'>
      <p className='text-xs uppercase tracking-widest text-muted-foreground'>
        Base Power Level
        {scanning && scanStep < scanSteps && <span aria-hidden='true'> ⚡</span>}
      </p>
      <div className='grid font-mono text-lg font-bold tabular-nums [overflow-wrap:anywhere] sm:text-2xl'>
        <span className='col-start-1 row-start-1' aria-hidden={scanning || undefined}>
          {displayKi(shownKi)}
        </span>
        {scanning && (
          <span className='col-start-1 row-start-1 opacity-0'>{displayKi(ki)}</span>
        )}
      </div>
    </div>
  )
}

export default function CharacterSpotlight({ fighters }: { fighters: FeaturedFighter[] }) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const [manuallyPaused, setManuallyPaused] = useState<boolean | null>(null)
  const reducedMotion = useReducedMotion()
  const rotationPaused = manuallyPaused ?? Boolean(reducedMotion)
  const paused = rotationPaused || hovered || focusWithin
  const activeFighter = fighters[index % fighters.length]
  useEffect(() => {
    if (paused || fighters.length < 2) return

    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % fighters.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [paused, fighters.length])

  return (
    <section
      aria-label='Character spotlight'
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false)
      }}
      className='relative flex min-h-[80vh] min-w-0 flex-col items-center justify-center gap-6 py-4'
    >
      <div className='relative flex h-80 w-full items-center justify-center'>
        <motion.div
          aria-hidden='true'
          className='absolute h-48 w-48 rounded-full bg-primary/15 blur-3xl sm:h-64 sm:w-64'
          animate={reducedMotion ? { opacity: 0.6, scale: 1 } : { opacity: [0.3, 0.6, 0.3], scale: [1, 1.12, 1] }}
          transition={reducedMotion ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <AnimatePresence mode='wait'>
          <motion.img
            key={activeFighter.id}
            src={activeFighter.image}
            alt=''
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className='relative h-full max-w-full object-contain drop-shadow-2xl'
          />
        </AnimatePresence>
      </div>

      <div className='relative w-full max-w-md rounded-t-lg border border-primary/40 bg-card/80 px-4 py-4 backdrop-blur sm:px-6'>
        <h1 className='text-center text-2xl font-bold uppercase tracking-wide text-primary'>
          {activeFighter.name}
        </h1>
        <BasePowerReadout
          key={`${activeFighter.id}:${activeFighter.baseKi}:${Boolean(reducedMotion)}`}
          ki={activeFighter.baseKi}
          animateScan={!reducedMotion}
        />
        <p className='mt-3 flex flex-wrap items-baseline justify-between gap-x-3 border-t border-border pt-3 text-sm'>
          <span className='text-muted-foreground'>Maximum Ki</span>
          <span className='font-mono tabular-nums [overflow-wrap:anywhere]'>{displayKi(activeFighter.maxKi)}</span>
        </p>
      </div>

      <div className='flex flex-col items-center gap-2'>
        <div className='flex flex-wrap justify-center gap-1' aria-label='Choose a featured fighter' role='group'>
          {fighters.map((fighter, fighterIndex) => (
            <button
              key={fighter.id}
              type='button'
              onClick={() => setIndex(fighterIndex)}
              aria-label={`Show ${fighter.name}`}
              aria-pressed={fighter.id === activeFighter.id}
              className='group flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-primary'
            >
              <span className={fighter.id === activeFighter.id
                ? 'h-3 w-6 rounded-full bg-primary'
                : 'h-3 w-3 rounded-full bg-muted group-hover:bg-muted-foreground'}
              />
            </button>
          ))}
        </div>
        {fighters.length > 1 && (
          <button
            type='button'
            onClick={() => setManuallyPaused(!rotationPaused)}
            className='rounded px-3 py-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary'
          >
            {rotationPaused ? 'Resume rotation' : 'Pause rotation'}
          </button>
        )}
      </div>

      <div className='flex flex-wrap items-center justify-center gap-4'>
        <Link
          to='/characters'
          className='rounded-md bg-primary px-6 py-3 text-center font-bold uppercase tracking-wide text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
        >
          Browse Fighters
        </Link>
        <Link
          to='/arena'
          className='rounded-md border border-border bg-secondary px-6 py-3 text-center font-bold uppercase tracking-wide hover:text-primary focus-visible:outline-2 focus-visible:outline-primary'
        >
          Enter the Arena
        </Link>
      </div>
    </section>
  )
}
