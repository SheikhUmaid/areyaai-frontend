import { fetchUserPrompts } from '../services/promptService'
import { useResource } from './useResource'
import { useSavedPrompts } from './useSavedPrompts'

export function useUserPrompts(userId) {
  const saved = useSavedPrompts()
  const created = useResource(userId, fetchUserPrompts, 'Could not load your prompts.')
  return {
    createdPrompts: created.data?.data ?? [],
    savedPrompts: saved.savedPrompts,
    loading: created.loading || saved.loading,
    error: created.error || saved.error
  }
}
