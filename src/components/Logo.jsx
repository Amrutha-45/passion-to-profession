import { useId } from 'react'

export default function Logo({ size = 'md', compact = false, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const mainGradId = `p2p-grad-${uid}`
  const lightGradId = `p2p-light-${uid}`
  const auraGradId = `p2p-aura-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={compact ? '0 0 264 60' : '0 0 322 68'}
      role="img"
      aria-label="P2P — Passion to Profession: Dream, Discover, Achieve"
      className={`p2p-logo p2p-logo--${size} ${className}`.trim()}
    >
      <defs>
        <linearGradient id={mainGradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={lightGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={auraGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0EAFE" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>

      <g transform="translate(2, 4)">
        <circle cx="30" cy="30" r="27" fill={`url(#${auraGradId})`} />
        <path
          d="M11 45 C14 29, 25 18, 43 13"
          fill="none"
          stroke={`url(#${mainGradId})`}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M18 47 C22 35, 31 26, 46 23"
          fill="none"
          stroke={`url(#${lightGradId})`}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M12 29 C12 20, 20 14, 29 14 C23 20, 21 26, 22 31 C17 31, 13 30, 12 29 Z"
          fill={`url(#${mainGradId})`}
          fillOpacity="0.88"
        />
        <path
          d="M46 5 L48.3 10.7 L54 13 L48.3 15.3 L46 21 L43.7 15.3 L38 13 L43.7 10.7 Z"
          fill={`url(#${mainGradId})`}
        />
      </g>

      {compact ? (
        <>
          <text
            x="66"
            y="26"
            fontFamily="'Plus Jakarta Sans', Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="-0.03em"
            fill="#0F172A"
          >
            P<tspan fill={`url(#${mainGradId})`}>2</tspan>P
          </text>
          <text
            x="66"
            y="43"
            fontFamily="'Plus Jakarta Sans', Inter, system-ui, sans-serif"
            fontWeight="600"
            fontSize="12.5"
            letterSpacing="-0.01em"
            fill="#475569"
          >
            Passion to Profession
          </text>
        </>
      ) : (
        <>
          <text
            x="68"
            y="25"
            fontFamily="'Plus Jakarta Sans', Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="22"
            letterSpacing="-0.03em"
            fill="#0F172A"
          >
            P<tspan fill={`url(#${mainGradId})`}>2</tspan>P
          </text>
          <text
            x="118"
            y="24"
            fontFamily="'Plus Jakarta Sans', Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="14.5"
            letterSpacing="-0.015em"
            fill="#0F172A"
          >
            Passion to Profession
          </text>
          <line x1="68" y1="33" x2="296" y2="33" stroke="#E2E8F0" strokeWidth="1" />
          <text
            x="68"
            y="49"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="600"
            fontSize="10.5"
            letterSpacing="0.08em"
            fill={`url(#${mainGradId})`}
          >
            DREAM • DISCOVER • ACHIEVE
          </text>
        </>
      )}
    </svg>
  )
}
