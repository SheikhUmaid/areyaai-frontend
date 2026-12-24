import { useId } from 'react'
import { FiMenu } from 'react-icons/fi'

export default function MobileMenu({ children }) {
  const id = useId()
  return (
    <div className="md:hidden">
      <button type="button" aria-label="Open menu" popoverTarget={id}
        className="grid size-11 place-items-center rounded-full text-stone-800 hover:bg-stone-100">
        <FiMenu size={22} />
      </button>
      <div id={id} popover="auto"
        className="fixed inset-auto top-18 right-3 m-0 max-h-[calc(100dvh-6rem)] w-64 max-w-[90vw] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-3 text-stone-900 shadow-xl"
        onClick={event => {
          if (event.target.closest('a, button')) event.currentTarget.hidePopover()
        }}>
        {children}
      </div>
    </div>
  )
}
