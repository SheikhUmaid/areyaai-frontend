import { NavLink } from 'react-router-dom'

export default function PolicyLinks() {
  return (
    <nav aria-label="Policies" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-stone-600">
      {Object.entries({ '/privacy-policy': 'Privacy Policy', '/terms': 'Terms of Use', '/data-deletion': 'Data deletion' })
        .map(([path, label]) => <NavLink key={path} to={path} className={({ isActive }) =>
          isActive ? 'font-semibold text-blue-700' : 'hover:underline'}>{label}</NavLink>)}
    </nav>
  )
}
