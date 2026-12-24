import { useState } from 'react'
import { Link } from 'react-router-dom'
import MediaTabs from './MediaTabs'
import PromptGrid from './PromptGrid'

export default function Collection({ items, loading, error, saved }) {
  const [type, setType] = useState('all')
  const prompts = type === 'all' ? items : items.filter(item => item.type === type)
  const empty = saved ? 'Save prompts while exploring to find them here.' : "You haven't published any prompts yet."
  return (
    <>
      <MediaTabs value={type} onChange={setType} />
      <PromptGrid {...{ prompts, loading, error, saved }} emptyText={items.length ? `No ${type} prompts here yet.` : empty}>
        {items.length ? (
          <button className="min-h-11 font-medium text-blue-700" onClick={() => setType('all')}>Show all</button>
        ) : saved && <Link className="py-3 font-medium text-blue-700" to="/explore">Explore prompts</Link>}
      </PromptGrid>
    </>
  )
}
