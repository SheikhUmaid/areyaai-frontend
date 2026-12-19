import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

const tools = ['ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'Perplexity', 'GitHub Copilot']

export default function BrowseCategorySection() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tight sm:text-5xl">Browse by AI tool</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {tools.map(query => (
          <Link key={query} to="/search" state={{ query }}
            className="flex items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 font-medium transition-colors hover:border-blue-600 hover:text-blue-700 sm:p-6 sm:text-xl">
            {query}<FiArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}
