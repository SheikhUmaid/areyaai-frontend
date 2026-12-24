import { Outlet } from 'react-router-dom'
import SidebarNav from './sideNavBar'

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-stone-50 text-stone-900 md:flex-row">
      <SidebarNav />
      <main className="min-w-0 flex-1 pb-[var(--mobile-nav)] md:pb-0">
        <Outlet />
      </main>
    </div>
  )
}
