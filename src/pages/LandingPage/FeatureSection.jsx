import { Link } from 'react-router-dom'
import { FiBookmark, FiCompass, FiPlusCircle } from 'react-icons/fi'

const actions = [
  [FiCompass, 'Find a starting point', 'Explore the prompts behind images and videos, then copy one to try in your AI tool.', '/explore'],
  [FiBookmark, 'Keep your favorites', 'Bookmark prompts as you browse. Your saved collection stays with your account.', '/saved'],
  [FiPlusCircle, 'Share a result', 'Publish a prompt with a cover image or video so others can see what you made.', '/publish']
]

export default function FeatureSection() {
  return (
    <section aria-label="Using Areyaai" className="mx-auto mb-16 grid max-w-5xl gap-4 px-4 sm:mb-24 sm:px-6 md:grid-cols-3">
      {actions.map(([Icon, title, text, path]) => (
        <Link key={path} to={path} className="rounded-3xl bg-stone-100 p-5 sm:p-7 transition-colors hover:bg-blue-50">
          <Icon size={26} className="mb-3 sm:mb-6 text-blue-600" aria-hidden="true" />
          <h2 className="text-xl font-bold tracking-tight">{title}</h2>
          <p className="mt-3 leading-relaxed text-stone-600">{text}</p>
        </Link>
      ))}
    </section>
  )
}
