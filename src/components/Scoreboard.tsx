import type { CSSProperties } from 'react'

export interface Score {
  label: string
  value: string
  note?: string
}

/** One plate for each digit. Other characters (comma, dash, star) sit between the plates. */
function Plates({ value }: { value: string }) {
  return (
    <>
      <span className="visually-hidden">{value}</span>
      <span className="plates" aria-hidden="true">
        {Array.from(value).map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="plate" style={{ '--i': i } as CSSProperties}>
              {char}
            </span>
          ) : (
            <span key={i} className="plate-gap">
              {char}
            </span>
          ),
        )}
      </span>
    </>
  )
}

export function Scoreboard({ scores }: { scores: Score[] }) {
  return (
    <dl className="scoreboard">
      {scores.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd className="score-value">
            <Plates value={s.value} />
          </dd>
          {s.note ? <dd className="score-note">{s.note}</dd> : null}
        </div>
      ))}
    </dl>
  )
}
