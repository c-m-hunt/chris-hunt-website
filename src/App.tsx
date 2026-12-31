import { useEffect, useRef, type ComponentType } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { useView, type View } from './lib/views'
import { CricketSection } from './sections/Cricket'
import { GitHubSection } from './sections/GitHub'
import { SetlistSection } from './sections/Setlist'
import { Sidebar } from './sections/Sidebar'
import { SocialSection } from './sections/Social'
import { SpotifySection } from './sections/Spotify'

const SECTIONS: Record<View, { name: string; Section: ComponentType }> = {
  github: { name: 'GitHub', Section: GitHubSection },
  social: { name: 'Social', Section: SocialSection },
  spotify: { name: 'Music', Section: SpotifySection },
  setlist: { name: 'Gigs', Section: SetlistSection },
  cricket: { name: 'Cricket', Section: CricketSection },
}

function App() {
  const view = useView()
  const main = useRef<HTMLElement>(null)
  const { name, Section } = SECTIONS[view]

  // Go to the start of the section when it changes. On a phone the profile is
  // above the section, so leave the first visit at the top of the page.
  useEffect(() => {
    if (window.location.hash) main.current?.scrollIntoView()
  }, [view])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="layout">
        <Sidebar view={view} />
        <main id="main" ref={main} tabIndex={-1}>
          <ErrorBoundary key={view} sectionName={name}>
            <Section />
          </ErrorBoundary>
        </main>
      </div>
    </>
  )
}

export default App
