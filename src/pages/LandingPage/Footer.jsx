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
        <small>&copy; {new Date().getFullYear()} Areyaai</small>
      </div>
    </footer>
  )
}
