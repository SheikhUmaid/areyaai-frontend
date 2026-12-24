import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiPlus } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'

const portraits = [
  ['1507003211169-0a1dd7228f2d', 'hidden md:block md:-rotate-6 md:translate-y-8'],
  ['1517841905240-472988babdf9', '-rotate-6 translate-y-4 md:-rotate-3'],
  ['1534528741775-53994a69daeb', 'z-10 scale-105'],
  ['1506794778202-cad84cf45f1d', 'rotate-6 translate-y-4 md:rotate-3'],
  ['1524504388940-b1c1722653e1', 'hidden md:block md:rotate-6 md:translate-y-8'],
]

export default function HeroSection() {
  const { user } = useAuth()
  return (
    <section className="overflow-hidden pt-28 pb-16 text-center sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-[clamp(1.8rem,9.25vw,4.5rem)] leading-[1.06] font-bold tracking-[-0.04em] text-stone-950">
          Discover AI <span className="text-blue-700">prompts.</span><br />
          Make them your own.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-balance text-stone-600 sm:text-lg">
          Find prompts for ChatGPT, Gemini, Claude and more. Save your favorites or share what you create.
        </p>
        <div className="mx-auto mt-7 flex max-w-md flex-wrap items-center justify-center gap-2 sm:gap-3">
          <Link to="/explore" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-3 min-[360px]:px-4 text-sm font-medium text-white shadow-md shadow-blue-600/15 hover:bg-blue-700 sm:px-6 sm:text-base">
            Explore prompts <FiArrowUpRight size={17} />
          </Link>
          <Link to={user ? '/publish' : '/login'} state={{ from: '/publish' }}
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 min-[360px]:px-4 text-sm font-medium shadow-xs hover:border-stone-400 sm:px-6 sm:text-base">
            <FiPlus className="hidden min-[360px]:block" /> Create prompt
          </Link>
        </div>
      </div>
      <div className="relative left-1/2 mt-12 grid w-[110%] max-w-6xl -translate-x-1/2 grid-cols-3 gap-2 px-2 sm:mt-16 sm:w-full sm:gap-4 sm:px-6 md:grid-cols-5">
        {portraits.map(([photo, position]) => (
          <div key={photo} className={`aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100 shadow-lg shadow-stone-950/10 ring-4 ring-white sm:rounded-3xl ${position}`}>
            <img src={`https://images.unsplash.com/photo-${photo}?q=80&w=600&auto=format&fit=crop`} alt=""
              loading={position.includes('hidden') ? 'lazy' : 'eager'}
              className="size-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  )
}
