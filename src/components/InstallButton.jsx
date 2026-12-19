import { useSyncExternalStore } from 'react'
import { FiDownload } from 'react-icons/fi'
import { toast } from 'sonner'
import { canInstall, install, subscribe } from '../pwa'

export default function InstallButton() {
  const available = useSyncExternalStore(subscribe, canInstall)
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches || (!available && !ios)) return null
  return (
    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      onClick={available ? install : () => toast('In Safari, tap Share, then Add to Home Screen.', { duration: 8000 })}>
      <FiDownload aria-hidden="true" /> Install Areyaai
    </button>
  )
}
