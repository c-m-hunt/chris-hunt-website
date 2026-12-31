import { CricketBall } from '../components/CricketBall'
import { cricket } from '../data/cricket'
import { github } from '../data/github'
import { setlist } from '../data/setlist'
import { spotify } from '../data/spotify'
import { untappd } from '../data/untappd'
import { formatNumber } from '../lib/format'
import type { View } from '../lib/views'

const { profile, stats } = github

const NAV: { view: View; label: string; note: string }[] = [
  {
    view: 'github',
    label: 'GitHub',
    note: `${formatNumber(stats.contributionsLastYear)} commits`,
  },
  {
    view: 'social',
    label: 'Social',
    note: `${formatNumber(untappd.lifetime?.totalCheckins)} check-ins`,
  },
  {
    view: 'spotify',
    label: 'Music',
    note: spotify.topArtists[0] ? `${spotify.topArtists[0].name} on rotation` : '',
  },
  { view: 'setlist', label: 'Gigs', note: `${formatNumber(setlist.totalAttended)} attended` },
  {
    view: 'cricket',
    label: 'Cricket',
    note: `${formatNumber(cricket.career.bowling.wickets)} wickets`,
  },
]

const LINKS = [
  { label: 'GitHub', href: profile.profileUrl },
  { label: 'X', href: 'https://x.com/c_m_hunt' },
  { label: 'Instagram', href: 'https://www.instagram.com/c_m_hunt/' },
  { label: 'Untappd', href: untappd.profileUrl },
  { label: 'Setlists', href: 'https://www.setlist.fm/user/cmhunt' },
]

export function Sidebar({ view }: { view: View }) {
  // The bio has \r\n characters in the data. Join them into one paragraph.
  const bio = profile.bio.replace(/\s*\r?\n+\s*/g, ' ').trim()

  return (
    <div className="side">
      <div className="side-inner">
        <header className="side-profile">
          <span className="side-brand">chris-hunt.net</span>
          <img className="side-photo" src={profile.avatarUrl} alt="Chris Hunt" />
          <div className="side-intro">
            <h1>
              Chris <br />
              Hunt
            </h1>
            <p className="side-role">
              Engineer at Hudl, applied ML. Based in {profile.location ?? 'the UK'}.
            </p>
            <p className="side-bio">{bio}</p>
          </div>
        </header>
        <nav className="side-nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.view}
              href={`#${item.view}`}
              aria-current={view === item.view ? 'page' : undefined}
            >
              {view === item.view ? <CricketBall size={18} /> : null}
              <span className="side-nav-label">{item.label}</span>
              <span className="side-nav-note">{item.note}</span>
            </a>
          ))}
        </nav>
        <footer className="side-foot">
          <ul aria-label="Social links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            © {new Date().getFullYear()} Chris Hunt · London, UK
            <br />
            Made with Vite
          </p>
        </footer>
      </div>
    </div>
  )
}
