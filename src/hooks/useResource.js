import { useEffect, useState } from 'react'

// Each result belongs to one request key. Never display an older tab or search response.
export function useResource(key, load, message, delay = 0) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (key == null) return
    let active = true
    const timer = setTimeout(async () => {
      try {
        const data = await load(key)
        if (active) setResult({ key, data, error: null })
      } catch {
        if (active) setResult({ key, error: message })
      }
    }, delay)
    return () => { active = false; clearTimeout(timer) }
  }, [key, load, message, delay])
  if (key == null) return { loading: false }
  return result?.key === key ? { ...result, loading: false } : { loading: true }
}
