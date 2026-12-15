import { motion } from 'framer-motion'
import { useFetchData } from '@/hooks/useFetchData'
import type { PlanetsResponse } from '@/types/types'
import PlanetGrid from '@/components/Planets/PlanetGrid'
import { BASE_URL } from '@/utils/constants'
import Loading from '@/components/Loading'


export default function Planets() {
  const { data, loading, error } = useFetchData<PlanetsResponse>(`${BASE_URL}/planets?limit=20`)

  if (loading) return <Loading />
  if (error) return <div>Error: {error.message}</div>
  if (!data) return <div>Planets not found</div>

  return (
    <div className="text-center mb-8">
      <h1 className='mb-8 text-center text-5xl text-universe-space font-bold'>Planets</h1>
      <motion.div
        aria-hidden="true"
        className="mx-auto mt-5 h-1 w-24 rounded-full bg-universe-space"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 0.5,
          ease: 'easeOut',
        }}
      />
      <PlanetGrid planets={data} />
    </div>
  )
}
