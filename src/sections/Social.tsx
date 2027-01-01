import { useState, type ReactNode } from 'react'
import { EmptyState } from '../components/EmptyState'
import { Scoreboard } from '../components/Scoreboard'
import { SectionHeader, Subhead } from '../components/SectionHeader'
import { Thumb } from '../components/Thumb'
import { instagram } from '../data/instagram'
import { twitter } from '../data/twitter'
import { untappd } from '../data/untappd'
import { formatDate, formatNumber, plural } from '../lib/format'
import type { InstagramPost } from '../types/instagram'

const POSTS_SHOWN = 8

function linkifyTweet(text: string): ReactNode[] {
  // The capture group makes split() keep the links and handles at odd positions.
  return text.split(/(https?:\/\/\S+|@\w{1,15})/g).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part.startsWith('@') ? `https://x.com/${part.slice(1)}` : part}
        target="_blank"
        rel="noreferrer"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

function TwitterPanel() {
  const [showAll, setShowAll] = useState(false)
  const { posts, user } = twitter
  if (posts.length === 0) {
    return <EmptyState message="Coming soon - waiting on Twitter scraper." />
  }
  return (
    <div className="block">
      <ul className="tweets">
        {(showAll ? posts : posts.slice(0, POSTS_SHOWN)).map((p) => (
          <li key={p.id}>
            <div className="tweet-meta">
              <span>
                <a href={p.url} target="_blank" rel="noreferrer">
                  {p.is_retweet ? 'Repost' : p.is_reply ? 'Reply' : 'Post'}
                </a>{' '}
                @{user}
              </span>
              <span>{formatDate(p.created_at)}</span>
            </div>
            <p>{linkifyTweet(p.text)}</p>
            <div className="tweet-stats">
              <span>{plural(p.metrics.like_count, 'like')}</span>
              <span>{plural(p.metrics.reply_count, 'reply', 'replies')}</span>
              <span>{plural(p.metrics.retweet_count, 'repost')}</span>
              {p.metrics.view_count != null ? (
                <span>{plural(p.metrics.view_count, 'view')}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      {posts.length > POSTS_SHOWN ? (
        <button type="button" className="button" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer posts' : `Show all ${posts.length} posts`}
        </button>
      ) : null}
    </div>
  )
}

function previewUrl(post: InstagramPost): string | null {
  const first = post.media[0]
  const url = first?.type === 'video' ? first.thumbnail_url : first?.url
  if (!url) return null
  // Images are self-hosted under public/data (repo-relative path); resolve them
  // against Vite's base path. Remote URLs (legacy/fallback) pass through.
  return url.startsWith('http') ? url : `${import.meta.env.BASE_URL}${url}`
}

function InstagramPanel() {
  if (instagram.posts.length === 0) {
    return <EmptyState message="Coming soon - waiting on Instagram scraper." />
  }
  return (
    <ul className="photos">
      {instagram.posts.map((p) => {
        const src = previewUrl(p)
        const title = p.caption || p.location?.name || 'Instagram post'
        const details = [
          p.caption ? p.location?.name : null,
          formatDate(p.taken_at),
          plural(p.metrics.like_count, 'like'),
          plural(p.metrics.comment_count, 'comment'),
        ]
        return (
          <li key={p.id}>
            <a href={p.url} target="_blank" rel="noreferrer">
              {src ? (
                <img src={src} alt={title} loading="lazy" />
              ) : (
                <span className="photo-empty">{p.media_type}</span>
              )}
              {p.media.length > 1 ? <span className="photo-count">1/{p.media.length}</span> : null}
            </a>
            <strong>{title}</strong>
            <span className="small">{details.filter(Boolean).join(' · ')}</span>
          </li>
        )
      })}
    </ul>
  )
}

interface BeerRowProps {
  beer: string
  url: string | null
  label: string | null
  details: (string | null)[]
  rating: number | null
}

function BeerRow({ beer, url, label, details, rating }: BeerRowProps) {
  return (
    <li>
      <Thumb src={label} fallback="🍺" />
      <div className="row-text">
        {url ? (
          <a href={url} target="_blank" rel="noreferrer">
            {beer}
          </a>
        ) : (
          <strong>{beer}</strong>
        )}
        <span className="small">{details.filter(Boolean).join(' · ')}</span>
      </div>
      <span className="rating">{rating != null ? `${rating.toFixed(2)} ★` : '—'}</span>
    </li>
  )
}

function UntappdPanel() {
  const { lifetime } = untappd
  const badges = untappd.badges ?? []
  const favourites = (untappd.favourites ?? []).slice(0, 5)
  const checkins = untappd.checkins.slice(0, 8)

  if (!lifetime && badges.length + favourites.length + checkins.length === 0) {
    return <EmptyState message="No check-ins yet." />
  }

  return (
    <>
      {lifetime ? (
        <Scoreboard
          scores={[
            { label: 'Total check-ins', value: formatNumber(lifetime.totalCheckins) },
            { label: 'Unique beers', value: formatNumber(lifetime.uniqueBeers) },
            { label: 'Badges', value: formatNumber(lifetime.totalBadges) },
            { label: 'Friends', value: formatNumber(lifetime.totalFriends) },
          ]}
        />
      ) : null}
      <div className="two-up">
        {favourites.length > 0 ? (
          <div className="block">
            <Subhead title="Top rated" />
            <ol className="rows media-rows">
              {favourites.map((f) => (
                <BeerRow
                  key={f.id}
                  beer={f.beer}
                  url={f.recentCheckinUrl}
                  label={f.beerLabel}
                  rating={f.rating}
                  details={[
                    f.brewery,
                    f.beerStyle,
                    f.beerAbv ? `${f.beerAbv}%` : null,
                    `${f.count}× check-in${f.count === 1 ? '' : 's'}`,
                  ]}
                />
              ))}
            </ol>
          </div>
        ) : null}
        {checkins.length > 0 ? (
          <div className="block">
            <Subhead title="Recent check-ins" />
            <ul className="rows media-rows">
              {checkins.map((c) => (
                <BeerRow
                  key={c.id}
                  beer={c.beer}
                  url={c.url}
                  label={c.beerLabel ?? c.imageUrl}
                  rating={c.rating}
                  details={[c.brewery, c.venue, formatDate(c.checkedInAt)]}
                />
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      {badges.length > 0 ? (
        <div className="block">
          <Subhead title="Recent badges" />
          <ul className="badges">
            {badges.map((b) => (
              <li key={b.id} title={b.description}>
                <Thumb src={b.imageUrl} fallback="★" />
                <span>
                  {b.name}
                  {b.level && b.level > 1 ? <span className="small"> lvl {b.level}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  )
}

const TABS = [
  { id: 'twitter', label: 'Twitter', count: twitter.posts.length, Panel: TwitterPanel },
  { id: 'instagram', label: 'Instagram', count: instagram.posts.length, Panel: InstagramPanel },
  { id: 'untappd', label: 'Untappd', count: untappd.checkins.length, Panel: UntappdPanel },
] as const

export function SocialSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('instagram')

  return (
    <section className="section">
      <SectionHeader title="Social" subtitle="Twitter · Instagram · Untappd" />
      <div className="chips" role="group" aria-label="Social platform">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="chip"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label} <span>{t.count}</span>
          </button>
        ))}
      </div>
      {TABS.map(({ id, Panel }) => (id === tab ? <Panel key={id} /> : null))}
    </section>
  )
}
