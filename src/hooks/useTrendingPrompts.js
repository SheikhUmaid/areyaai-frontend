import { useState } from 'react'
import { fetchTrendingPrompts } from '../services/promptService'
import { useResource } from './useResource'

export function useTrendingPrompts(initial = 'liked') {
  const [category, setCategory] = useState(initial)
  const { data, loading, error } = useResource(category, fetchTrendingPrompts, 'Could not load trending prompts.')
  return { prompts: data?.data ?? [], loading, error, category, setCategory }
}
