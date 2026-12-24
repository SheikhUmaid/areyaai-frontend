import { FiGrid, FiImage, FiVideo } from 'react-icons/fi'

const media = [
  ['all', 'All', FiGrid],
  ['image', 'Images', FiImage],
  ['video', 'Videos', FiVideo],
]

export default function MediaTabs({ value, onChange, options = media, label = 'Media type' }) {
  return (
    <div role="group" aria-label={label} className="mb-4 grid grid-cols-3 rounded-2xl bg-stone-200/60 p-1 sm:mb-6 sm:w-fit">
      {options.map(([id, text, Icon]) => (
        <button key={id} onClick={() => onChange(id)} aria-pressed={value === id}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-1 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 aria-pressed:bg-white aria-pressed:text-stone-950 aria-pressed:shadow-sm sm:px-6">
          <Icon aria-hidden size={16} /> {text}
        </button>
      ))}
    </div>
  )
}
