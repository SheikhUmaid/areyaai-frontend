import Collection from '../components/Collection'
import { useSavedPrompts } from '../hooks/useSavedPrompts'

export default function SavedPage() {
  const { savedPrompts, loading, error } = useSavedPrompts()
  return (
    <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">Saved prompts</h1>
      <Collection saved items={savedPrompts} loading={loading} error={error} />
    </div>
  )
}
