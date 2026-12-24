import Brand from './Brand'

export default function AuthLayout({ image, title, description, error, children }) {
  return (
    <div className="flex min-h-dvh bg-white text-stone-900">
      <main className="flex w-full flex-col px-5 py-7 sm:px-10 sm:py-10 lg:w-1/2">
        <div className="mx-auto my-auto w-full max-w-md">
          <Brand className="mb-7" />
          <h1 className="mb-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          {description && <p className="text-sm leading-relaxed text-stone-600 sm:text-base">{description}</p>}
          {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </main>
      <div className="relative hidden bg-stone-950 lg:block lg:w-1/2">
        <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      </div>
    </div>
  )
}
