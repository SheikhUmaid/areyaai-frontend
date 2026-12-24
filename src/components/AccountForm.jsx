import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { socialLoginErrorMessage } from '../services/socialAuth'
import AuthLayout from './AuthLayout'
import SocialLogin from './SocialLogin'

export default function AccountForm({ image, signup = false }) {
  const { login, register, isLoading } = useAuth()
  const [params] = useSearchParams()
  const [error, setError] = useState(() => signup ? null : socialLoginErrorMessage(params.get('error')))
  const navigate = useNavigate()
  const { state } = useLocation()
  const destination = ['/publish', '/profile', '/saved'].includes(state?.from) ? state.from : '/explore'

  async function submit(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    setError(null)
    try {
      if (signup) {
        await register(form)
        navigate('/login', { state })
      } else {
        await login(form)
        navigate(destination, { replace: true })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect. Please try again.')
    }
  }

  return (
    <AuthLayout image={image} title={signup ? 'Create your account' : 'Welcome back'}
      description={signup ? 'Save your favorite prompts and share your own.' : 'Log in to your Areyaai account.'} error={error}>
      <form onSubmit={submit} className="space-y-4 text-sm font-medium">
        {signup && (
          <label className="block">Full name
            <input type="text" name="fullName" autoComplete="name" required maxLength={150} className="auth-input" />
          </label>
        )}
        <label className="block">Email address
          <input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="auth-input" />
        </label>
        <div>
          <label className="block">Password
            <input type="password" name="password" autoComplete={signup ? 'new-password' : 'current-password'} required
              minLength={signup ? 8 : undefined} placeholder={signup ? 'At least 8 characters' : 'Enter your password'} className="auth-input" />
          </label>
          {!signup && <Link to="/forgot-password" className="ml-auto flex min-h-11 w-fit items-center text-blue-700 hover:underline">Forgot password?</Link>}
        </div>
        <button type="submit" disabled={isLoading} className="auth-submit">
          {isLoading ? 'Please wait…' : signup ? 'Create account' : 'Log in'}
        </button>
      </form>
      <div className="my-5 flex items-center gap-4 text-xs text-stone-500">
        <span className="h-px flex-1 bg-stone-200" />or<span className="h-px flex-1 bg-stone-200" />
      </div>
      <SocialLogin />
      <p className="mt-5 text-center text-sm text-stone-600">
        {signup ? 'Already have an account?' : 'New to Areyaai?'}{' '}
        <Link to={signup ? '/login' : '/register'} state={state} className="inline-block py-3 font-medium text-blue-700 hover:underline">
          {signup ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </AuthLayout>
  )
}
