import { useState } from 'react'
import { FiSliders } from 'react-icons/fi'
import MediaTabs from './MediaTabs'
import PromptGrid from './PromptGrid'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import { AI_TOOLS, CATEGORIES } from '../data/promptOptions'

const defaults = { category: '', aiTool: '', sort: '' }
const filtersByField = [
  ['category', 'Category', [{ value: '', label: 'All categories' }, ...CATEGORIES]],
  ['aiTool', 'AI tool', [{ value: '', label: 'All tools' }, ...AI_TOOLS.map(tool => ({ value: tool, label: tool }))]],
  ['sort', 'Sort by', [{ value: '', label: 'Newest' }, { value: 'popular', label: 'Most popular' }]],
]

export default function TheWall() {
  const [activeTab, setActiveTab] = useState('all')
  const [filters, setFilters] = useState(defaults)
  const [showFilters, setShowFilters] = useState(false)
  const filterCount = Object.values(filters).filter(Boolean).length
  const { prompts, loading, error, hasMore, loaderRef, retry } = useInfiniteScroll(activeTab, filters)

  return (
    <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Explore</h1>
        <button type="button" aria-expanded={showFilters} aria-controls="filters" onClick={() => setShowFilters(!showFilters)}
          className="flex min-h-11 items-center gap-2 rounded-full border border-stone-200 bg-white px-4 text-sm font-medium shadow-xs hover:border-stone-400 aria-expanded:border-blue-200 aria-expanded:text-blue-700">
          <FiSliders aria-hidden /> Filters
          {filterCount > 0 && <span className="rounded-full bg-blue-600 px-1.5 text-xs leading-5 text-white">{filterCount}</span>}
        </button>
      </div>

      <MediaTabs value={activeTab} onChange={setActiveTab} />
      <div id="filters" hidden={!showFilters}>
        <div className="mb-5 grid items-end gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {filtersByField.map(([field, label, options]) => (
            <label key={field} className="min-w-0 text-sm font-medium">
              {label}
              <select value={filters[field]} onChange={e => setFilters({ ...filters, [field]: e.target.value })}
                className="mt-1 block min-h-11 w-full truncate rounded-xl border border-stone-200 bg-stone-50 px-2 font-normal">
                {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          ))}
          <button type="button" disabled={!filterCount} onClick={() => setFilters(defaults)}
            className="min-h-11 px-2 text-sm font-medium text-blue-700 disabled:text-stone-400">Clear filters</button>
        </div>
      </div>

      <PromptGrid prompts={prompts} loading={loading} error={error} retry={retry}>
        {(filterCount > 0 || activeTab !== 'all') && (
          <button onClick={() => { setFilters(defaults); setActiveTab('all') }} className="min-h-11 text-blue-700">Show all prompts</button>
        )}
      </PromptGrid>
      {hasMore && !loading && !error && <div ref={loaderRef} className="h-10" />}
      {!hasMore && prompts.length > 0 && <p className="py-7 text-center text-sm text-stone-500">You've seen it all</p>}
    </div>
  )
}
