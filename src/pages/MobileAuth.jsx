import { Link } from 'react-router-dom'
import Brand from '../components/Brand'
import SocialLogin from '../components/SocialLogin'
import continueImg from '../assets/continue.png'

export default function MobileAuth() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col bg-white text-center text-stone-900">
      <div className="h-[26dvh] max-h-64 overflow-hidden rounded-b-[36px] bg-black">
        <img src={continueImg} alt="" className="size-full object-cover" />
      </div>
      <div className="my-auto px-5 py-8 sm:px-10">
        <Brand className="mb-5" />
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Welcome to Areyaai</h1>
        <Link className="auth-submit mb-3" to="/login">Continue with email</Link>
        <SocialLogin />
        <p className="mt-5 text-sm text-stone-600">
          New to Areyaai? <Link to="/register" className="inline-block py-3 font-medium text-blue-700">Create an account</Link>
        </p>
      </div>
    </main>
  )
}
