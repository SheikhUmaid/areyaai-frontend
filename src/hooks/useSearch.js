import { useState } from 'react'
import { searchPrompts, fetchScrollPrompts } from '../services/promptService'
import { useResource } from './useResource'

async function find(term) {
  return term ? (await searchPrompts(term)).data : (await fetchScrollPrompts('all', null, 12)).prompts
}

export function usePromptSearch(query, includeFeed = false) {
  const term = query.trim()
  const key = term || (includeFeed ? '' : null)
  return useResource(key, find, 'Could not load prompts. Please try again.', term ? 250 : 0)
}

export function useSearch(initial = '') {
  const [searchQuery, handleSearch] = useState(initial)
  const { data, loading, error } = usePromptSearch(searchQuery, true)
  return { filteredPrompts: data ?? [], searchQuery, handleSearch, loading, error }
}
