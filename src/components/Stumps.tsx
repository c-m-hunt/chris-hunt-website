import { useState } from 'react'
import { CricketBall } from './CricketBall'

/** Click to bowl. A new `key` restarts the animation on each click. */
export function Stumps() {
  const [deliveries, setDeliveries] = useState(0)

  return (
    <button
      type="button"
      className="stumps"
      aria-label="Bowl at the stumps"
      onClick={() => setDeliveries((n) => n + 1)}
    >
      <span key={deliveries} className={deliveries > 0 ? 'stumps-set is-bowled' : 'stumps-set'}>
        <span className="stumps-ball">
          <CricketBall size={24} />
        </span>
        <svg viewBox="0 0 76 92" width="76" height="92" aria-hidden="true">
          <g fill="#C98A3C">
            <rect className="stump-1" x="12" y="14" width="9" height="78" rx="3" />
            <rect className="stump-2" x="34" y="14" width="9" height="78" rx="3" />
            <rect className="stump-3" x="56" y="14" width="9" height="78" rx="3" />
          </g>
          <g fill="#8A5620">
            <rect className="bail-1" x="14" y="8" width="23" height="6" rx="3" />
            <rect className="bail-2" x="40" y="8" width="23" height="6" rx="3" />
          </g>
        </svg>
      </span>
    </button>
  )
}
