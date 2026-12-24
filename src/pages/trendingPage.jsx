import { useState } from 'react'
import { FiHeart, FiCopy, FiBookmark } from 'react-icons/fi'
import MediaTabs from '../components/MediaTabs'
import PromptGrid from '../components/PromptGrid'
import SearchBar from '../components/searchBar'
import { useTrendingPrompts } from '../hooks/useTrendingPrompts'
import { usePromptSearch } from '../hooks/useSearch'

const ranking = [
  ['liked', 'Liked', FiHeart],
  ['copied', 'Copied', FiCopy],
  ['saved', 'Saved', FiBookmark],
]

export default function TrendingPage() {
  const { prompts, loading, error, category, setCategory } = useTrendingPrompts()
  const [query, setQuery] = useState('')
  const search = usePromptSearch(query)

  return (
    <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Trending</h1>
        <div className="lg:w-96"><SearchBar searchTerm={query} onSearch={setQuery} /></div>
      </div>
      {query.trim() ? (
        <>
          <h2 className="mb-4 font-medium">Search results</h2>
          <PromptGrid prompts={search.data ?? []} loading={search.loading} error={search.error}>
            <button onClick={() => setQuery('')} className="py-3 text-blue-700">Clear search</button>
          </PromptGrid>
        </>
      ) : (
        <>
          <MediaTabs value={category} onChange={setCategory} options={ranking} label="Rank by" />
          <PromptGrid prompts={prompts} loading={loading} error={error} emptyText="No trending prompts in this category yet." />
        </>
      )}
    </div>
  )
}
