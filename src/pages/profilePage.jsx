import { useState } from 'react'
import Collection from '../components/Collection'
import { useAuth } from '../hooks/useAuth'
import { useUserPrompts } from '../hooks/useUserPrompts'

export default function ProfilePage() {
  const [saved, setSaved] = useState(false)
  const { user } = useAuth()
  const { createdPrompts, savedPrompts, loading, error } = useUserPrompts(user._id)

  return (
    <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-blue-100 text-2xl font-bold text-blue-800">
          {user.fullName?.trim().charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 wrap-anywhere">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{user.fullName}</h1>
          <p className="text-sm text-stone-600">{user.email}</p>
          {user.bio && <p className="mt-1 text-stone-600">{user.bio}</p>}
        </div>
      </div>
      <div className="mb-5 flex gap-5 border-b border-stone-200">
        {[[false, 'Published', createdPrompts], [true, 'Saved', savedPrompts]].map(([isSaved, label, items]) => (
          <button key={label} onClick={() => setSaved(isSaved)} aria-pressed={saved === isSaved}
            className="min-h-11 border-b-2 border-transparent text-sm font-medium text-stone-600 aria-pressed:border-blue-600 aria-pressed:text-blue-700">
            {label} <span className="ml-1 rounded-lg bg-stone-100 px-2 py-1 text-xs">{items.length}</span>
          </button>
        ))}
      </div>
      <Collection saved={saved} items={saved ? savedPrompts : createdPrompts} loading={loading} error={error} />
    </div>
  )
}
