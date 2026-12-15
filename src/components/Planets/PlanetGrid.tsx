import type { PlanetsResponse } from '@/types/types'
import PlanetsCard from './PlanetsCard'

export default function PlanetGrid({
  planets,
}: {
  planets: PlanetsResponse
}) {
  return (
    <div
      hidden={planets.items.length === 0}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-6"
    >
      {planets.items.map((planet) => (
        <PlanetsCard
          key={planet.id}
          planet={planet}
        />
      ))}
    </div>
  )
}