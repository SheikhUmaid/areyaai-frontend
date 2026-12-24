import { Link, useLocation } from 'react-router-dom'
import { FiLock } from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth()
  const { pathname } = useLocation()
  if (isLoading) return <p role="status" className="p-10 text-center">Loading…</p>
  if (user) return children

  const reason = {
    '/publish': 'Log in to publish a prompt',
    '/saved': 'Log in to see saved prompts',
    '/profile': 'Log in to see your profile',
  }[pathname] || 'Log in to continue'

  return (
    <div className="mx-auto flex min-h-[65dvh] max-w-md flex-col items-center justify-center px-6 py-12 text-center">
      <span className="mb-5 rounded-2xl bg-blue-50 p-4 text-blue-700"><FiLock size={26} /></span>
      <h1 className="text-2xl font-bold tracking-tight">{reason}</h1>
      <p className="mt-2 mb-6 text-stone-600">Save, publish and manage prompts with your Areyaai account.</p>
      <Link to="/login" state={{ from: pathname }} className="auth-submit">Log in</Link>
      <Link to="/register" state={{ from: pathname }} className="mt-2 py-3 text-sm font-medium text-blue-700">Create an account</Link>
    </div>
  )
}
