import { Link } from 'react-router-dom'

export default function Brand({ className = '' }) {
  return (
    <Link to="/" aria-label="Areyaai home" className={'inline-flex items-center gap-2 text-xl font-bold tracking-tight text-stone-950 ' + className}>
      <img src="/icon-96.png" alt="" width="34" height="34" className="rounded-[26%]" />
      Areyaai
    </Link>
  )
}
