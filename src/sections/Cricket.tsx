import { EmptyState } from '../components/EmptyState'
import { Scoreboard } from '../components/Scoreboard'
import { SectionHeader, Subhead } from '../components/SectionHeader'
import { cricket } from '../data/cricket'
import { formatDecimal, formatNumber } from '../lib/format'
import type { CricketBatting, CricketBestBowling } from '../types/cricket'

const bestBowling = (b: CricketBestBowling) => (b.wickets ? `${b.wickets}-${b.runs}` : '—')
const highScore = (b: CricketBatting) => `${b.highScore}${b.highScoreNotOut ? '*' : ''}`

export function CricketSection() {
  const { career, seasons, club, playerName, playerId } = cricket
  const { batting, bowling } = career
  const debut = seasons[seasons.length - 1]?.year ?? '—'

  return (
    <section className="section">
      <SectionHeader
        title="Cricket"
        subtitle={`${playerName} · player #${playerId} · ${club.name}`}
        generatedAt={cricket.generatedAt}
      />

      <Scoreboard
        scores={[
          {
            label: 'Best bowling',
            value: bestBowling(bowling.bestBowling),
            note: `${bowling.overs} ov · ${bowling.maidens} mdns`,
          },
          {
            label: 'Wickets',
            value: formatNumber(bowling.wickets),
            note: `avg ${formatDecimal(bowling.average)} · econ ${formatDecimal(bowling.economy)}`,
          },
          {
            label: 'Bat HS',
            value: highScore(batting),
            note: `avg ${formatDecimal(batting.average)}`,
          },
          { label: 'Matches', value: formatNumber(batting.matches), note: `debut: ${debut}` },
        ]}
      />

      {seasons.length === 0 ? (
        <EmptyState message="No season data yet." />
      ) : (
        <>
          <div className="block">
            <Subhead title="Wickets" note="one ball for each wicket" />
            <ul className="wickets">
              {seasons.map((s) => (
                <li key={s.year}>
                  <strong>{s.year}</strong>
                  <span className="wicket-balls" aria-hidden="true">
                    {Array.from({ length: s.bowling.wickets }, (_, i) => (
                      <span key={i} />
                    ))}
                  </span>
                  <span className="wicket-count">{s.bowling.wickets}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="block">
            <Subhead title="By season" note="play-cricket.com" />
            <div className="scroll-x table-wrap">
              <table>
                <thead>
                  <tr className="groups">
                    <td colSpan={2} />
                    <th className="divider" colSpan={5} scope="colgroup">
                      Bowling
                    </th>
                    <th className="divider" colSpan={6} scope="colgroup">
                      Batting
                    </th>
                  </tr>
                  <tr>
                    <th scope="col">Season</th>
                    <th scope="col">Mat</th>
                    <th scope="col" className="divider">
                      Overs
                    </th>
                    <th scope="col">Wkts</th>
                    <th scope="col">Avg</th>
                    <th scope="col">Econ</th>
                    <th scope="col">Best</th>
                    <th scope="col" className="divider">
                      Inn
                    </th>
                    <th scope="col">NO</th>
                    <th scope="col">Runs</th>
                    <th scope="col">HS</th>
                    <th scope="col">Avg</th>
                    <th scope="col">50s</th>
                  </tr>
                </thead>
                <tbody>
                  {seasons.map((s) => (
                    <tr key={s.year}>
                      <th scope="row">{s.year}</th>
                      <td>{s.batting.matches}</td>
                      <td className="divider">{s.bowling.overs}</td>
                      <td className="wkts">{s.bowling.wickets}</td>
                      <td>{formatDecimal(s.bowling.average, 'N/A')}</td>
                      <td>{formatDecimal(s.bowling.economy)}</td>
                      <td>{bestBowling(s.bowling.bestBowling)}</td>
                      <td className="divider">{s.batting.innings}</td>
                      <td>{s.batting.notOuts}</td>
                      <td>{s.batting.runs}</td>
                      <td>{highScore(s.batting)}</td>
                      <td>{formatDecimal(s.batting.average, 'N/A')}</td>
                      <td>{s.batting.fifties}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
