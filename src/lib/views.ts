import { useEffect, useState } from 'react'

export const VIEWS = ['github', 'social', 'spotify', 'setlist', 'cricket'] as const
export type View = (typeof VIEWS)[number]

/** The section named in the URL hash, or null for hashes such as `#main`. */
function viewFromHash(): View | null {
  const hash = window.location.hash.slice(1)
  if (hash === '') return 'github'
  return VIEWS.find((v) => v === hash) ?? null
}

/** Keeps the open section in the URL hash, so links and the back button work. */
export function useView(): View {
  const [view, setView] = useState<View>(() => viewFromHash() ?? 'github')

  useEffect(() => {
    const onHashChange = () => {
      const next = viewFromHash()
      if (next) setView(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return view
}
