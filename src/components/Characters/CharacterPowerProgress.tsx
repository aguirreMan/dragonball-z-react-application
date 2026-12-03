import * as Progress from '@radix-ui/react-progress'
import { useEffect } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'

interface CharacterPowerProgressProps {
  percentage: number
  label?: string
  tone?: 'base' | 'max'
  compact?: boolean
  animated?: boolean
}

export default function CharacterPowerProgress({
  percentage,
  label,
  tone = 'base',
  compact = false,
  animated = true,
}: CharacterPowerProgressProps) {
  const progress = useMotionValue(0)
  const fillProgressBar = useTransform(progress, value => `${value}%`)

  useEffect(() => {
    if (!animated) return

    const animation = animate(progress, percentage, {
      duration: 2,
      ease: 'easeOut',
    })
    return () => animation.stop()
  }, [animated, percentage, progress])

  return (
    <Progress.Root
      aria-label={label}
      className={`relative w-full overflow-hidden rounded-full bg-secondary ring-2 ring-border ${compact ? 'h-2' : 'h-6'}`}
      value={percentage}
    >
      <Progress.Indicator asChild>
        <motion.div
          className={`h-full ${tone === 'max' ? 'bg-transformation-gold' : 'bg-primary'}`}
          style={{ width: animated ? fillProgressBar : `${percentage}%` }}
        />
      </Progress.Indicator>
    </Progress.Root>
  )
}
