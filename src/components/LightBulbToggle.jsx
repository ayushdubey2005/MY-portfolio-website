import React, { useRef, useState } from 'react'

/**
 * Interactive Hanging Light Bulb Theme Toggle
 * - Pull the cord or click the bulb to swing, flicker, and toggle themes
 *   with a radial illumination wave originating from the filament.
 * - Optional image override: pass `bulbOnSrc` / `bulbOffSrc` (e.g. "/bulb-on.png")
 *   if you'd like to swap the vector Edison bulb for a custom image.
 */
export default function LightBulbToggle({
  theme,
  onToggle,
  bulbOnSrc = null,
  bulbOffSrc = null,
  compact = false,
}) {
  const bulbRef = useRef(null)
  const [pulling, setPulling] = useState(false)
  const [swinging, setSwinging] = useState(false)
  const [flickering, setFlickering] = useState(false)
  const isLight = theme === 'light'

  const handlePull = () => {
    if (pulling) return
    setPulling(true)
    setSwinging(true)
    setFlickering(true)

    const rect = bulbRef.current?.getBoundingClientRect()
    const originX = rect ? rect.left + rect.width / 2 : window.innerWidth - 72
    const originY = rect ? rect.top + rect.height * 0.62 : 90

    window.setTimeout(() => setPulling(false), 260)
    window.setTimeout(() => setFlickering(false), 480)
    window.setTimeout(() => setSwinging(false), 1850)

    onToggle(originX, originY)
  }

  const label = isLight
    ? 'Switch to dark mode (Dark Red & Black)'
    : 'Turn on light mode (Off-White & Blue)'

  const customSrc = isLight ? bulbOnSrc : bulbOffSrc

  return (
    <div
      className={`bulb-rig ${compact ? 'bulb-rig--compact' : ''} ${
        isLight ? 'is-on' : 'is-off'
      } ${swinging ? 'is-swinging' : ''} ${flickering ? 'is-flickering' : ''}`}
      aria-label="Theme light bulb fixture"
    >
      {/* Ceiling canopy / mount */}
      <div className="bulb-mount" aria-hidden="true" />

      {/* Swinging assembly */}
      <div className="bulb-pendulum">
        <div className="bulb-cord" aria-hidden="true" />

        <button
          ref={bulbRef}
          type="button"
          className="bulb-button"
          onClick={handlePull}
          aria-label={label}
          aria-pressed={isLight}
          title={isLight ? 'Pull to go dark' : 'Pull to turn on light'}
        >
          {/* Ambient radial glow halo directly behind the bulb */}
          <span className="bulb-halo" aria-hidden="true" />

          {customSrc ? (
            <img
              src={customSrc}
              alt={isLight ? 'Lit light bulb' : 'Dim light bulb'}
              className="bulb-custom-img"
              draggable="false"
            />
          ) : (
            <svg
              className="bulb-svg"
              viewBox="0 0 84 116"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient
                  id="bulbGlassOn"
                  cx="50%"
                  cy="54%"
                  r="52%"
                  fx="46%"
                  fy="46%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="38%" stopColor="#dbeafe" stopOpacity="0.96" />
                  <stop offset="72%" stopColor="#60a5fa" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.58" />
                </radialGradient>

                <radialGradient
                  id="bulbGlassOff"
                  cx="50%"
                  cy="52%"
                  r="54%"
                  fx="42%"
                  fy="38%"
                >
                  <stop offset="0%" stopColor="#5a1820" stopOpacity="0.9" />
                  <stop offset="48%" stopColor="#260c10" stopOpacity="0.94" />
                  <stop offset="100%" stopColor="#100507" stopOpacity="0.98" />
                </radialGradient>

                <linearGradient id="bulbSocket" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#27272a" />
                  <stop offset="35%" stopColor="#52525b" />
                  <stop offset="68%" stopColor="#3f3f46" />
                  <stop offset="100%" stopColor="#18181b" />
                </linearGradient>

                <filter id="filamentGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="3.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Top socket collar */}
              <rect x="29" y="0" width="26" height="10" rx="3" fill="url(#bulbSocket)" />
              <rect x="26" y="8" width="32" height="15" rx="4" fill="url(#bulbSocket)" />
              {/* Socket threads */}
              <line x1="27" y1="12.5" x2="57" y2="12.5" stroke="#18181b" strokeWidth="1.5" />
              <line x1="27" y1="16.5" x2="57" y2="16.5" stroke="#18181b" strokeWidth="1.5" />
              <line x1="27" y1="20.5" x2="57" y2="20.5" stroke="#18181b" strokeWidth="1.5" />
              <rect x="24" y="22" width="36" height="6" rx="2.5" fill="url(#bulbSocket)" />

              {/* Bulb glass envelope */}
              <path
                d="M27 28 C27 42 12 49 12 72 C12 91 25.5 106 42 106 C58.5 106 72 91 72 72 C72 49 57 42 57 28 Z"
                fill={isLight ? 'url(#bulbGlassOn)' : 'url(#bulbGlassOff)'}
                stroke={isLight ? 'rgba(29, 78, 216, 0.52)' : 'rgba(240, 62, 77, 0.42)'}
                strokeWidth="1.5"
              />

              {/* Inner glass stem */}
              <path
                d="M36 28 L39 58 M48 28 L45 58"
                stroke={isLight ? 'rgba(30, 58, 138, 0.45)' : 'rgba(245, 205, 210, 0.24)'}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle
                cx="42"
                cy="58"
                r="2.4"
                fill={isLight ? '#1d4ed8' : '#7f1d1d'}
                opacity="0.7"
              />

              {/* Coiled Edison filament */}
              <g filter="url(#filamentGlow)">
                <path
                  d="M39 58 C35 64 31 70 34 76 C37 82 40 72 42 78 C44 72 47 82 50 76 C53 70 49 64 45 58"
                  stroke={isLight ? '#2563eb' : '#f03e4d'}
                  strokeWidth={isLight ? '2.6' : '2'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="bulb-filament"
                />
                {isLight && (
                  <path
                    d="M39 58 C35 64 31 70 34 76 C37 82 40 72 42 78 C44 72 47 82 50 76 C53 70 49 64 45 58"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                )}
              </g>

              {/* Specular glass reflection */}
              <path
                d="M23 56 C19 64 19 76 23 84"
                stroke="#ffffff"
                strokeOpacity={isLight ? '0.78' : '0.26'}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle
                cx="26"
                cy="49"
                r="1.8"
                fill="#ffffff"
                fillOpacity={isLight ? '0.85' : '0.28'}
              />

              {/* Light rays when ON */}
              {isLight && (
                <g
                  className="bulb-rays"
                  stroke="#2563eb"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.58"
                >
                  <line x1="4" y1="72" x2="0.5" y2="72" />
                  <line x1="80" y1="72" x2="83.5" y2="72" />
                  <line x1="12" y1="96" x2="7.5" y2="100.5" />
                  <line x1="72" y1="96" x2="76.5" y2="100.5" />
                  <line x1="42" y1="111" x2="42" y2="115" />
                </g>
              )}
            </svg>
          )}
        </button>

        {/* Dangling interactive pull-cord */}
        <button
          type="button"
          className={`bulb-pullstring ${pulling ? 'is-pulled' : ''}`}
          onClick={handlePull}
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="pull-chain" />
          <span className="pull-bead" />
        </button>

        {/* Tiny floating mode pill */}
        <span className="bulb-hint font-mono" aria-hidden="true">
          {isLight ? 'LIGHT · ON' : 'PULL · LIGHT'}
        </span>
      </div>
    </div>
  )
}
