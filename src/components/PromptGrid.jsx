import { toast } from 'sonner'
import { FiAlertCircle, FiGrid } from 'react-icons/fi'
import ImageCard from './imageCard'

export default function PromptGrid({ prompts, loading, error, retry, saved, emptyText = 'No prompts found.', children }) {
  return (
    <>
      {prompts.length > 0 && (
        <div className="prompt-grid">
          {prompts.map(item => <ImageCard key={item._id} item={item} initialSaved={saved} onToast={toast.error} />)}
        </div>
      )}
      {loading && (
        <div className="prompt-grid" role="status" aria-label="Loading prompts">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="mb-3 aspect-[4/5] animate-pulse break-inside-avoid rounded-2xl bg-stone-200" />
          ))}
        </div>
      )}
      {error && (
        <div role="alert" className="flex flex-col items-center gap-3 py-16 text-center text-stone-600">
          <FiAlertCircle size={26} /> {error}
          {retry && <button onClick={retry} className="min-h-11 font-medium text-blue-700">Try again</button>}
        </div>
      )}
      {!loading && !error && !prompts.length && (
        <div className="flex flex-col items-center gap-3 py-16 text-center text-stone-600">
          <FiGrid size={26} /> {emptyText}
          {children}
        </div>
      )}
    </>
  )
}
