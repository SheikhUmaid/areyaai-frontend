import { useLocation } from 'react-router-dom'
import SearchBar from '../components/searchBar'
import PromptGrid from '../components/PromptGrid'
import { AI_TOOLS } from '../data/promptOptions'
import { useSearch } from '../hooks/useSearch'
import searchBg from '../assets/search.png'

export default function SearchPage() {
  const location = useLocation()
  const { filteredPrompts, searchQuery, loading, error, handleSearch } = useSearch(location.state?.query)

  return (
    <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-2xl bg-stone-950 px-4 py-7 text-white sm:px-8 sm:py-12">
        <img src={searchBg} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
        <div className="mx-auto max-w-xl text-center">
          <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">Search prompts</h1>
          <SearchBar searchTerm={searchQuery} onSearch={handleSearch} />
        </div>
      </div>
      <div role="group" aria-label="Search by tool" className="my-5 grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:flex sm:flex-wrap sm:justify-center">
        {AI_TOOLS.map(model => (
          <button key={model} aria-pressed={searchQuery === model} onClick={() => handleSearch(searchQuery === model ? '' : model)}
            className="min-h-11 rounded-full border border-stone-200 bg-white px-1 text-sm font-medium hover:border-stone-400 aria-pressed:border-blue-600 aria-pressed:text-blue-700 sm:px-4">
            {model}
          </button>
        ))}
      </div>
      <PromptGrid prompts={filteredPrompts} loading={loading} error={error}>
        {searchQuery && <button className="min-h-11 font-medium text-blue-700" onClick={() => handleSearch('')}>Clear search</button>}
      </PromptGrid>
    </div>
  )
}
