import { fetchRelatedPrompts } from '../services/promptService'
import { useResource } from './useResource'

const related = async id => (await fetchRelatedPrompts(id, 10)).data
export function useRelatedPrompts(id) {
  const { data, loading, error } = useResource(id, related, 'Could not load related prompts.')
  return { prompts: data ?? [], loading, error }
}
