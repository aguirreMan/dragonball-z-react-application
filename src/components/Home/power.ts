import { formatCharacterKi, parseKi } from '@/utils/Kiformatter'

export interface FeaturedFighter {
  id: number
  name: string
  image: string
  baseKi: bigint | null
  maxKi: bigint | null
}
export function readKi(raw: string | undefined): bigint | null {
  if (!raw?.trim()) return null

  try {
    return parseKi(raw)
  } catch {
    return null
  }
}

export function displayKi(value: bigint | null): string {
  return value === null
    ? 'Unknown Power'
    : formatCharacterKi(value)
}

