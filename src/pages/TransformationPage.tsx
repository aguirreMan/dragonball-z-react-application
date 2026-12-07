import { useFetchData } from '@/hooks/useFetchData'
import { BASE_URL } from '@/utils/constants'
import Loading from '@/components/Loading'
import Error from '@/components/Error'
import type { Transformations } from '@/types/types'
import TransformationCard from '@/components/Transformations/TransformationCard'
import { getMaxKi, sortTransformationsByKI } from '@/utils/Transformations'

export default function TransformationsPage() {
  const { data, loading, error } = useFetchData<Transformations[]>(`${BASE_URL}/transformations`)
  const maxKi = getMaxKi(data ?? [])
  const sortedTransformations = sortTransformationsByKI(data ?? [])

  if (loading) return <Loading />
  if (error) return <Error />

  return (
    <>
    <h1 className='mb-8 text-center text-3xl font-bold text-transformation-gold md:text-5xl'>
      Transformation Leaderboard
    </h1>
    <div className='m-4 grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
     {sortedTransformations.map((transformation) => (
       <TransformationCard key={transformation.id} transformation={transformation} maxKi={maxKi} />
     ))}
    </div>
    </>
  )
}
