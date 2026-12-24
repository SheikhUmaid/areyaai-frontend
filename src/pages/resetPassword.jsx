import { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import forgotPwdImage from '../assets/forgot-pwd.png'
import { useResetPassword } from '../hooks/useResetPassword'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const id = params.get('id')
  const token = params.get('token')
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const { resetPassword, isLoading, error, setError, successMessage } = useResetPassword()

  useEffect(() => {
    if (!successMessage) return
    const timer = setTimeout(() => navigate('/login', { replace: true }), 3000)
    return () => clearTimeout(timer)
  }, [navigate, successMessage])

  function submit(event) {
    event.preventDefault()
    if (password !== confirmation) return setError('Passwords do not match.')
    resetPassword(id, token, password)
  }

  if (!id || !token) {
    return (
      <AuthLayout image={forgotPwdImage} title="Invalid reset link" description="Open the full link in your email or request another one.">
        <Link to="/forgot-password" replace className="auth-submit">Request a new link</Link>
      </AuthLayout>
    )
  }

  if (successMessage) {
    return (
      <AuthLayout image={forgotPwdImage} title="Password updated" description="You’ll be redirected to log in with your new password.">
        <Link to="/login" replace className="auth-submit">Log in now</Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout image={forgotPwdImage} title="Set a new password" description="Choose a password with at least 8 characters." error={error}>
      <form onSubmit={submit} className="space-y-5">
        <label className="block text-sm font-medium">
          New password
          <input className="auth-input" type="password" name="password" autoComplete="new-password"
            value={password} onChange={e => setPassword(e.target.value)} minLength={8} required />
        </label>
        <label className="block text-sm font-medium">
          Confirm password
          <input className="auth-input" type="password" name="confirmPassword" autoComplete="new-password"
            value={confirmation} onChange={e => setConfirmation(e.target.value)} minLength={8} required />
        </label>
        <button type="submit" disabled={isLoading} className="auth-submit">
          {isLoading ? 'Updating…' : 'Reset password'}
        </button>
      </form>
      <Link to="/forgot-password" replace className="mt-4 block py-3 text-center text-sm font-medium text-blue-700">Request a new link</Link>
    </AuthLayout>
  )
}
