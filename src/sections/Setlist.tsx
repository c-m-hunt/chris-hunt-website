import { useState } from 'react'
import { EmptyState } from '../components/EmptyState'
import { SectionHeader } from '../components/SectionHeader'
import { Thumb } from '../components/Thumb'
import { artistImage, setlist } from '../data/setlist'
import { formatDate } from '../lib/format'
import type { SetlistGig } from '../types/setlist'

const GIGS_SHOWN = 16

const { gigs } = setlist

// Dates are 'YYYY-MM-DD', newest first.
const yearOf = (gig: SetlistGig) => gig.date.slice(0, 4)

const YEAR_COUNTS = new Map<string, number>()
for (const gig of gigs) YEAR_COUNTS.set(yearOf(gig), (YEAR_COUNTS.get(yearOf(gig)) ?? 0) + 1)
const YEARS = [...YEAR_COUNTS.keys()].sort().reverse()

function Ticket({ gig }: { gig: SetlistGig }) {
  return (
    <li className="ticket">
      <div className="ticket-stub">
        <strong>{formatDate(`${gig.date}T12:00:00Z`, { day: 'numeric', month: 'short' })}</strong>
        <span>{yearOf(gig)}</span>
      </div>
      <div className="ticket-body">
        <a href={gig.setlistUrl} target="_blank" rel="noreferrer">
          {gig.artist}
        </a>
        <span>{[gig.venue, gig.city].filter(Boolean).join(' · ')}</span>
        {gig.tour ? <span className="ticket-tour">{gig.tour}</span> : null}
      </div>
      <Thumb src={artistImage(gig)} className="ticket-art" />
    </li>
  )
}

export function SetlistSection() {
  const [year, setYear] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  const matching = year ? gigs.filter((g) => yearOf(g) === year) : gigs
  const visible = showAll ? matching : matching.slice(0, GIGS_SHOWN)
  const span = YEARS.length > 0 ? `, ${YEARS[YEARS.length - 1]} to ${YEARS[0]}` : ''

  const pickYear = (next: string | null) => {
    setYear(next)
    setShowAll(false)
  }

  return (
    <section className="section">
      <SectionHeader
        title="Gigs"
        subtitle={`setlist.fm · @${setlist.username} · ${setlist.totalAttended} attended${span}`}
        generatedAt={setlist.generatedAt}
      />
      {gigs.length === 0 ? (
        <EmptyState message={setlist._meta?.message ?? 'Coming soon - waiting on API key'} />
      ) : (
        <>
          <div className="chips" role="group" aria-label="Filter gigs by year">
            <button
              type="button"
              className="chip"
              aria-pressed={year === null}
              onClick={() => pickYear(null)}
            >
              All <span>{gigs.length}</span>
            </button>
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                className="chip"
                aria-pressed={year === y}
                onClick={() => pickYear(y)}
              >
                {y} <span>{YEAR_COUNTS.get(y)}</span>
              </button>
            ))}
          </div>
          <ul className="tickets">
            {visible.map((gig) => (
              <Ticket key={gig.id} gig={gig} />
            ))}
          </ul>
          {matching.length > GIGS_SHOWN ? (
            <button type="button" className="button" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show fewer gigs' : `Show all ${matching.length} gigs`}
            </button>
          ) : null}
        </>
      )}
    </section>
  )
}
