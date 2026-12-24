import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import MobileMenu from '../../components/MobileMenu'
import { useAuth } from '../../hooks/useAuth'

const destinations = ['Explore', 'Search', 'Trending', 'About']

export default function Navbar() {
  const { user } = useAuth()
  const links = destinations.map(label => (
    <Link key={label} to={'/' + label.toLowerCase()} className="block rounded-xl px-3 py-3 hover:text-blue-700 md:px-0">{label}</Link>
  ))
  return (
    <header className="fixed top-3 inset-x-0 z-50 flex justify-center px-3 sm:top-4">
      <nav aria-label="Main" className="flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border border-stone-200 bg-white/95 py-1.5 pl-3 pr-2 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-5 sm:py-2">
        <Brand />
        <div className="hidden items-center gap-7 text-[15px] font-medium text-stone-600 md:flex">{links}</div>
        <div className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          {user ? <Link to="/profile" className="px-2 py-3">My profile</Link> : <>
            <Link to="/login" className="hidden px-2 py-3 min-[380px]:block">Log in</Link>
            <Link to="/register" className="rounded-full bg-stone-950 px-4 py-3 text-white hover:bg-blue-700">Sign up</Link>
          </>}
          <MobileMenu>
            {links}
            {!user && <Link to="/login" className="block px-3 py-3 text-blue-700 min-[380px]:hidden">Log in</Link>}
          </MobileMenu>
        </div>
      </nav>
    </header>
  )
}
