import { registerSW } from 'virtual:pwa-register'
import { toast } from 'sonner'

let prompt
const changed = () => window.dispatchEvent(new Event('installchange'))
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  prompt = event
  changed()
})
window.addEventListener('appinstalled', () => {
  prompt = null
  changed()
  toast.success('Areyaai installed')
})

export function subscribe(listener) {
  window.addEventListener('installchange', listener)
  return () => window.removeEventListener('installchange', listener)
}
export const canInstall = () => Boolean(prompt)
export async function install() {
  const current = prompt
  if (!current) return
  prompt = null
  changed()
  try {
    await current.prompt()
  } catch {
    toast.error('Open your browser menu to install Areyaai.')
  }
}

const update = registerSW({
  onNeedRefresh() {
    toast('An Areyaai update is ready', {
      duration: Infinity,
      action: { label: 'Update', onClick: () => update(true) },
      cancel: { label: 'Later', onClick: () => {} }
    })
  },
  onRegisterError(error) { console.warn('Offline support unavailable', error) }
})
