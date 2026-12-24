import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiBookmark, FiCompass, FiInfo, FiLogIn, FiLogOut, FiPlus, FiSearch, FiTrendingUp, FiUser } from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'
import Brand from './Brand'
import ConfirmModal from './ConfirmModal'
import InstallButton from './InstallButton'
import MobileMenu from './MobileMenu'
import PolicyLinks from './PolicyLinks'

const destinations = [
  ['/explore', 'Explore', FiCompass],
  ['/search', 'Search', FiSearch],
  ['/publish', 'Publish', FiPlus],
  ['/trending', 'Trending', FiTrendingUp],
  ['/saved', 'Saved', FiBookmark],
]

const row = 'flex w-full min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors'
const menuLink = ({ isActive }) => row + (isActive
  ? ' bg-blue-50 text-blue-700'
  : ' text-stone-600 hover:bg-stone-100 hover:text-stone-950')

export default function SidebarNav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [confirmLogout, setConfirmLogout] = useState(false)

  const account = (
    <>
      <NavLink to="/about" className={menuLink}><FiInfo size={19} /> About Areyaai</NavLink>
      <InstallButton />
      {user && (
        <button type="button" onClick={() => setConfirmLogout(true)}
          className={row + ' text-stone-600 hover:bg-red-50 hover:text-red-700'}>
          <FiLogOut size={19} /> Log out
        </button>
      )}
    </>
  )

  return (
    <div className="flex shrink-0 items-center justify-between border-b border-stone-200 bg-white px-4 py-2.5 md:sticky md:top-0 md:h-dvh md:w-56 md:flex-col md:items-stretch md:justify-start md:gap-7 md:overflow-y-auto md:border-r md:border-b-0 md:p-5 lg:w-60">
      <Brand className="md:ml-2 md:mt-1" />
      <nav aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[var(--mobile-nav)] grid-cols-5 border-t border-stone-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_#00000005] backdrop-blur-lg md:static md:flex md:h-auto md:flex-col md:gap-1 md:border-0 md:p-0 md:shadow-none">
        {destinations.map(([path, label, Icon]) => {
          const publish = path === '/publish'
          return (
            <NavLink key={path} to={path} aria-label={publish ? 'Publish prompt' : label}
              className={({ isActive }) => `flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors md:flex-row md:gap-3 md:rounded-xl md:px-3 md:text-[15px] ${
                publish
                  ? 'text-blue-700 md:order-last md:mt-4 md:bg-blue-600 md:text-white md:hover:bg-blue-700'
                  : 'md:justify-start ' + (isActive ? 'text-blue-700 md:bg-blue-50' : 'text-stone-500 hover:text-stone-900 md:text-stone-600 md:hover:bg-stone-100')
              }`}>
              <span className={publish ? 'grid h-8 w-11 place-items-center rounded-xl bg-blue-600 text-white shadow-sm md:size-auto md:bg-transparent md:shadow-none' : 'grid h-8 place-items-center'}>
                <Icon aria-hidden size={publish ? 22 : 20} />
              </span>
              <span>{label}{publish && <span className="hidden md:inline"> Prompt</span>}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="flex items-center gap-2 md:mt-auto md:flex-col md:items-stretch md:border-t md:border-stone-100 md:pt-3">
        {user ? (
          <NavLink to="/profile" aria-label="Profile" className="flex min-h-11 min-w-11 items-center justify-center gap-3 rounded-xl md:justify-start md:px-2 md:hover:bg-stone-50 md:aria-[current]:bg-blue-50">
            <span className="grid size-9 min-w-9 shrink-0 place-items-center rounded-full bg-blue-100 font-bold text-blue-800">
              {user.fullName?.trim().charAt(0).toUpperCase() || <FiUser />}
            </span>
            <span className="hidden min-w-0 md:block">
              <span className="block truncate text-sm font-semibold">{user.fullName}</span>
              <span className="text-xs text-stone-500">My profile</span>
            </span>
          </NavLink>
        ) : (
          <>
            <NavLink to="/mobile-auth" className="grid min-h-11 place-items-center px-2 text-sm font-medium text-blue-700 md:hidden">Log in</NavLink>
            <NavLink to="/login" className="hidden min-h-11 items-center gap-3 rounded-xl px-3 font-medium text-blue-700 hover:bg-blue-50 md:flex"><FiLogIn size={19} /> Log in</NavLink>
          </>
        )}
        <div className="hidden md:block">{account}</div>
        <MobileMenu>
          {account}
          <div className="mt-2 border-t border-stone-100 pt-4 pb-2"><PolicyLinks /></div>
        </MobileMenu>
      </div>

      <ConfirmModal isOpen={confirmLogout} onClose={() => setConfirmLogout(false)}
        onConfirm={async () => {
          setConfirmLogout(false)
          await logout()
          navigate('/login')
        }}
        title="Log out" message="Are you sure you want to log out?" confirmText="Log out" />
    </div>
  )
}
