import { Link } from 'react-router'
import { displayKi, type FeaturedFighter } from './power'

export default function FeaturedFighters({ fighters }: { fighters: FeaturedFighter[] }) {
  return (
    <section aria-labelledby='featured-fighters-heading' className='mt-12 border-t border-border py-8'>
      <h2 id='featured-fighters-heading' className='text-2xl font-bold text-primary sm:text-3xl'>
        Featured Fighters
      </h2>

      <ul className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {fighters.map((fighter) => (
          <li key={fighter.id} className='flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card'>
            <div className='flex h-36 items-center justify-center bg-linear-to-t from-primary/15 to-secondary px-4 pt-3'>
              <img src={fighter.image} alt='' loading='lazy' className='h-full max-w-full object-contain drop-shadow-lg' />
            </div>
            <div className='flex flex-1 flex-col p-4'>
              <h3 className='text-xl font-bold tracking-wide [overflow-wrap:anywhere]'>{fighter.name}</h3>
              <dl className='my-3 space-y-1 text-sm'>
                <div className='flex flex-wrap items-baseline justify-between gap-x-3'>
                  <dt className='text-muted-foreground'>Base Ki</dt>
                  <dd className='font-mono tabular-nums [overflow-wrap:anywhere]'>{displayKi(fighter.baseKi)}</dd>
                </div>
                <div className='flex flex-wrap items-baseline justify-between gap-x-3 text-transformation-gold'>
                  <dt>Maximum Ki</dt>
                  <dd className='font-mono font-semibold tabular-nums [overflow-wrap:anywhere]'>{displayKi(fighter.maxKi)}</dd>
                </div>
              </dl>
              <Link
                to={`/characters/${fighter.id}`}
                className='mt-auto self-start rounded text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
              >
                View {fighter.name}
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <div className='mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-primary/30 bg-card p-5'>
        <p className='text-foreground'>Pick your favorite fighters and see how they fare against each other.</p>
        <Link
          to='/arena'
          className='rounded-md bg-primary px-5 py-2 text-center font-bold uppercase tracking-wide text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
        >
          Enter the Arena
        </Link>
      </div>
    </section>
  )
}
