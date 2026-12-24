import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiMail } from 'react-icons/fi'
import AuthLayout from '../components/AuthLayout'
import forgotPwdImage from '../assets/forgot-pwd.png'
import { useForgotPassword } from '../hooks/useForgotPassword'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [seconds, setSeconds] = useState(0)
  const { generateResetLink, isLoading, error, isSent, editAddress } = useForgotPassword()

  useEffect(() => {
    if (!seconds) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  async function send(event) {
    event.preventDefault()
    if (await generateResetLink(email.trim())) setSeconds(60)
  }

  return (
    <AuthLayout image={forgotPwdImage} error={error}
      title={isSent ? 'Check your inbox' : 'Forgot your password?'}
      description={isSent ? null : 'Enter your account email to request a password reset link.'}>
      {isSent ? (
        <>
          <div role="status" className="rounded-2xl bg-blue-50 p-5 text-sm leading-relaxed text-stone-700">
            <FiMail className="mb-3 text-blue-700" size={24} />
            If <strong className="wrap-anywhere">{email}</strong> is registered, a reset link will arrive shortly. It expires in 15 minutes.
          </div>
          <p className="mt-5 text-sm text-stone-600">Check your spam folder if you can’t find the email.</p>
          <button type="button" disabled={isLoading || seconds > 0} onClick={send} className="auth-submit mt-5">
            {isLoading ? 'Sending…' : seconds ? `Resend in ${seconds}s` : 'Resend link'}
          </button>
          <button type="button" disabled={isLoading} onClick={editAddress}
            className="mt-2 min-h-11 w-full text-sm font-medium text-blue-700">Use a different email</button>
        </>
      ) : (
        <form onSubmit={send} className="space-y-5">
          <label className="block text-sm font-medium">
            Email address
            <input className="auth-input" type="email" name="email" autoComplete="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)} readOnly={isLoading} required maxLength={254} />
          </label>
          <button type="submit" className="auth-submit" disabled={isLoading}>
            {isLoading ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
      <Link to="/login" className="mt-4 flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-stone-600 hover:text-blue-700">
        <FiArrowLeft /> Back to login
      </Link>
    </AuthLayout>
  )
}
