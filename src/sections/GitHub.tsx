import { EmptyState } from '../components/EmptyState'
import { Scoreboard } from '../components/Scoreboard'
import { SectionHeader, Subhead } from '../components/SectionHeader'
import { github } from '../data/github'
import { formatDate, formatNumber, plural } from '../lib/format'

const LEVELS = [0, 1, 2, 3, 4] as const

function dayLabel(date: string, count: number): string {
  const day = formatDate(`${date}T12:00:00Z`)
  return count === 0 ? `No contributions on ${day}` : `${plural(count, 'contribution')} on ${day}`
}

export function GitHubSection() {
  const { profile, stats, languages, contributionCalendar } = github
  const sinceYear = new Date(profile.memberSince).getFullYear()
  const yearsOn = new Date().getFullYear() - sinceYear
  const commits = formatNumber(stats.contributionsLastYear)

  return (
    <section className="section">
      <SectionHeader
        title="GitHub"
        subtitle={`@${github.username} · ${commits} commits last year · ${profile.publicRepos} public repos`}
        generatedAt={github.generatedAt}
      />

      <Scoreboard
        scores={[
          { label: 'Commits', value: commits, note: 'last 12 months' },
          { label: 'Repos', value: formatNumber(profile.publicRepos), note: 'public' },
          {
            label: 'Stars',
            value: formatNumber(stats.totalStars),
            note: plural(stats.totalForks, 'fork'),
          },
          { label: 'Since', value: String(sinceYear), note: `${yearsOn} yrs on` },
        ]}
      />

      <div className="block">
        <Subhead
          title="Contributions"
          note={
            contributionCalendar
              ? `${formatNumber(contributionCalendar.totalContributions)} this year`
              : undefined
          }
        />
        {contributionCalendar && contributionCalendar.weeks.length > 0 ? (
          <>
            <div className="scroll-x">
              <div
                className="heatmap"
                role="img"
                aria-label={`${formatNumber(contributionCalendar.totalContributions)} contributions in the last year`}
              >
                {contributionCalendar.weeks.map((week) => (
                  <div key={week[0]?.date}>
                    {week.map((day) => (
                      <span
                        key={day.date}
                        data-level={day.level}
                        title={dayLabel(day.date, day.count)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="heat-legend" aria-hidden="true">
              less
              {LEVELS.map((level) => (
                <span key={level} data-level={level} />
              ))}
              more
            </div>
          </>
        ) : (
          <EmptyState message="Contribution calendar unavailable." />
        )}
      </div>

      <div className="two-up">
        <div className="block">
          <Subhead title="Languages" note="by bytes" />
          {languages.length > 0 ? (
            <ul className="rows langs">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <strong>{lang.name}</strong>
                  <span className="lang-track" aria-hidden="true">
                    <span style={{ width: `${lang.percent}%` }} />
                  </span>
                  <span>{lang.percent.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState message="Language stats unavailable." />
          )}
        </div>
        <div className="block">
          <Subhead title="Profile" />
          <dl className="rows facts">
            <div>
              <dt>Member since</dt>
              <dd>{formatDate(profile.memberSince, { month: 'short', year: 'numeric' })}</dd>
            </div>
            <div>
              <dt>Followers</dt>
              <dd>
                {profile.followers} · {profile.following} following
              </dd>
            </div>
            {profile.location ? (
              <div>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
            ) : null}
            {profile.blog ? (
              <div>
                <dt>Blog</dt>
                <dd>
                  <a href={profile.blog} target="_blank" rel="noreferrer">
                    {profile.blog.replace(/^https?:\/\//, '')}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </section>
  )
}
