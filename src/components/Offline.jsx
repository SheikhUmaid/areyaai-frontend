import { useEffect } from 'react'

export default function Offline() {
  useEffect(() => {
    const reconnect = () => window.location.reload()
    window.addEventListener('online', reconnect)
    return () => window.removeEventListener('online', reconnect)
  }, [])
  return (
    <main className="min-h-dvh bg-stone-50 grid place-items-center p-6 text-center">
      <div className="max-w-md">
        <img src="/icon-96.png" width="72" height="72" alt="Areyaai" className="mx-auto rounded-2xl" />
        <h1 className="mt-6 text-3xl font-bold">You are offline</h1>
        <p className="mt-3 text-stone-600">Areyaai will reconnect when you are back online. Try this writing prompt in the meantime.</p>
        <blockquote className="my-6 rounded-2xl border border-stone-200 bg-white p-6 text-left text-lg">Describe the same street at dawn and at midnight. Use sound, texture and smell to show what changed.</blockquote>
        <button className="rounded-full bg-blue-600 px-6 py-3 text-white" onClick={() => window.location.reload()}>Try again</button>
      </div>
    </main>
  )
}
