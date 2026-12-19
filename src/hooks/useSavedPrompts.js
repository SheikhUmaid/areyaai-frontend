import { fetchSavedPrompts } from '../services/promptService'
import { useResource } from './useResource'
import { useAuth } from './useAuth'

const saved = async () => (await fetchSavedPrompts()).data.map(item => item.promptId).filter(Boolean)
export function useSavedPrompts() {
  const { user } = useAuth()
  const { data, loading, error } = useResource(user?._id, saved, 'Could not load saved prompts.')
  return { savedPrompts: data ?? [], loading, error }
}
