import { FiSearch } from 'react-icons/fi'

export default function SearchBar({ onSearch, searchTerm }) {
  return (
    <form role="search" onSubmit={event => { event.preventDefault(); event.currentTarget.elements.query.blur() }}
      className="flex min-h-12 w-full items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 text-stone-800 shadow-xs focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-100">
      <FiSearch size={19} className="shrink-0 text-stone-500" />
      <input type="search" name="query" aria-label="Search prompts" maxLength={150} enterKeyHint="search"
        value={searchTerm} onChange={e => onSearch(e.target.value)} placeholder="Search prompts…"
        className="min-h-11 min-w-0 flex-1 bg-transparent placeholder:text-stone-500 focus:outline-none" />
    </form>
  )
}
