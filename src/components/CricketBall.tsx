interface CricketBallProps {
  size: number
}

export function CricketBall({ size }: CricketBallProps) {
  return (
    <svg className="ball" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#C0281F" />
      <path
        d="M13 2.5Q21 20 13 37.5M27 2.5Q19 20 27 37.5"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeDasharray="3 2.4"
      />
    </svg>
  )
}
