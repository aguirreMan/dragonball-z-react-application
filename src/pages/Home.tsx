import CharacterSpotlight from '@/components/Home/CharacterSpotlight'
import FeaturedFighters from '@/components/Home/FeaturedFighters'
import Loading from '@/components/Loading'
import { useFetchData } from '@/hooks/useFetchData'
import type { CharacterResponse } from '@/types/types'
import { BASE_URL } from '@/utils/constants'
import { readKi, type FeaturedFighter } from '@/components/Home/power'

const featuredNames = [
  'goku',
  'vegeta',
  'bulma',
  'gogeta',
  'broly',
  'jiren',
] as const

export default function Home() {
  const { data, loading, error } = useFetchData<CharacterResponse>(`${BASE_URL}/characters?limit=58`)


  if (loading) return <Loading />
  if (error) return <div>Error: {error.message}</div>
  if (!data) return <div>No data</div>

  const fighters: FeaturedFighter[] = featuredNames.flatMap((name) => {
    console.count('Featured fighter lookup')
    const character = data.items.find(
      (item) => item.name.trim().toLowerCase() === name
    )

    if (!character) return []

    return [{
      id: character.id,
      name: character.name.trim(),
      image: character.image,
      baseKi: readKi(character.ki),
      maxKi: readKi(character.maxKi),
    }]
  })

  if (fighters.length === 0) {
    return <div>No featured fighters available</div>
  }

  return (
    <>
      <CharacterSpotlight fighters={fighters} />
      <FeaturedFighters fighters={fighters} />
    </>
  )
}
