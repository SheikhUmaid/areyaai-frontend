import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user } = useAuth()
  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-3">
      <nav className="flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border border-stone-200 bg-white/95 py-2 pl-3 pr-2 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-5 sm:py-3">
        <Brand />
        <div className="hidden md:flex items-center gap-7 text-[15px] font-medium text-stone-600">
          <Link to="/explore">Explore</Link>
          <Link to="/search">Search</Link>
          <Link to="/trending">Trending</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium">
          {user ? <Link to="/profile" className="px-3">My profile</Link> : <>
            <Link to="/login">Log in</Link>
            <Link to="/register" className="rounded-full bg-stone-950 px-4 py-2 text-white hover:bg-blue-700">Sign up</Link>
          </>}
        </div>
      </nav>
    </header>
  )
}
