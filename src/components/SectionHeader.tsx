import { formatDate } from '../lib/format'
import { Stumps } from './Stumps'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  generatedAt?: string
}

export function SectionHeader({ title, subtitle, generatedAt }: SectionHeaderProps) {
  return (
    <header className="section-head">
      <div>
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
        {generatedAt ? <p className="section-updated">Updated {formatDate(generatedAt)}</p> : null}
      </div>
      <Stumps />
    </header>
  )
}

interface SubheadProps {
  title: string
  note?: string
}

export function Subhead({ title, note }: SubheadProps) {
  return (
    <div className="subhead">
      <h3>{title}</h3>
      {note ? <span>{note}</span> : null}
    </div>
  )
}
