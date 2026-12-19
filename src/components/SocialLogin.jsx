import { Link } from 'react-router-dom'
import { FaFacebook } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { startSocialLogin } from '../services/socialAuth'

export default function SocialLogin() {
  return (
    <div className="space-y-3">
      <button type="button" onClick={() => startSocialLogin('google')}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-800 hover:bg-stone-50">
        <FcGoogle size={20} aria-hidden="true" /> Continue with Google
      </button>
      <button type="button" onClick={() => startSocialLogin('facebook')}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#0866ff] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
        <FaFacebook size={20} aria-hidden="true" /> Continue with Facebook
      </button>
      <p className="text-center text-xs leading-5 text-stone-600">
        By continuing, you agree to the <Link className="underline" to="/terms">Terms of Use</Link>. Read our{' '}
        <Link className="underline" to="/privacy-policy">Privacy Policy</Link>.
      </p>
    </div>
  )
}
