import { useState, type ReactNode } from 'react'
import { Music } from 'lucide-react'

interface ThumbProps {
  src: string | null | undefined
  className?: string
  fallback?: ReactNode
}

/** Decorative picture. Shows the fallback when there is no picture or it fails to load. */
export function Thumb({ src, className = '', fallback = <Music size={20} /> }: ThumbProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (!src || failedSrc === src) {
    return (
      <span className={`thumb thumb-fallback ${className}`.trim()} aria-hidden="true">
        {fallback}
      </span>
    )
  }
  return (
    <img
      className={`thumb ${className}`.trim()}
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  )
}
