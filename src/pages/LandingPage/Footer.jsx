import PolicyLinks from '../../components/PolicyLinks'
import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import InstallButton from '../../components/InstallButton'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-stone-600">
          <Link to="/explore">Explore</Link>
          <Link to="/search">Search</Link>
          <Link to="/trending">Trending</Link>
          <Link to="/about">About</Link>
        </nav>
        <InstallButton />
        <PolicyLinks />
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5 text-sm text-stone-600">
        <span>&copy; {new Date().getFullYear()} Areyaai</span>
        <span>
          Built by{' '}
          <a href="https://zinthlabs.in" className="font-semibold text-stone-900 underline decoration-stone-300 underline-offset-4 hover:text-blue-700 hover:decoration-blue-700">
            Zinth Labs
          </a>
        </span>
      </div>
    </footer>
  )
}
