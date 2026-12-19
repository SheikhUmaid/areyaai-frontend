import PolicyLinks from '../components/PolicyLinks'
import Brand from '../components/Brand'
import InstallButton from '../components/InstallButton'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-stone-900">
      <Brand />
      <h1 className="mt-10 text-4xl font-bold tracking-tight">About Areyaai</h1>
      <p className="mt-5 text-lg leading-relaxed text-stone-600">Areyaai is a community library for AI prompts. Browse images and videos, see the words behind them, and adapt a prompt for your next project.</p>
      <h2 className="mt-10 text-2xl font-bold">Build your library</h2>
      <p className="mt-3 leading-relaxed text-stone-600">Search by subject or AI tool. Sign in to save favorites, like a creator&apos;s work or publish a prompt with an example of what it makes.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/explore" className="rounded-full bg-stone-950 px-5 py-2 text-white">Explore prompts</Link>
        <InstallButton />
      </div>
      <div className="mt-10"><PolicyLinks /></div>
    </main>
  )
}
