import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './Results.css'

// Slice definitions — coaching is gold, rest are dark muted tones
const SLICE_META = [
  { label: 'Coaching',             color: '#c9a84c' },
  { label: 'Admin',                color: '#1a1a28' },
  { label: 'Proposals',            color: '#1e1a14' },
  { label: 'Marketing',            color: '#22201a' },
  { label: 'Other',                color: '#2a2420' },
  { label: 'Unaccounted',          color: '#151518' },
]

// Build SVG arc path for a donut segment
function arcPath(cx, cy, R, r, startRad, endRad) {
  const cos = Math.cos, sin = Math.sin
  const x1 = cx + R * cos(startRad),  y1 = cy + R * sin(startRad)
  const x2 = cx + R * cos(endRad),    y2 = cy + R * sin(endRad)
  const ix1 = cx + r * cos(startRad), iy1 = cy + r * sin(startRad)
  const ix2 = cx + r * cos(endRad),   iy2 = cy + r * sin(endRad)
  const large = endRad - startRad > Math.PI ? 1 : 0
  return [
    `M ${x1} ${y1}`,
    `A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`,
    `L ${ix2} ${iy2}`,
    `A ${r} ${r} 0 ${large} 0 ${ix1} ${iy1}`,
    'Z',
  ].join(' ')
}

function AnimatedDonut({ slices, coachingPct }) {
  const SIZE = 240
  const cx = SIZE / 2, cy = SIZE / 2
  const R = 108, r = 68
  const GAP = 0.025 // small gap between slices in radians

  const total = slices.reduce((s, sl) => s + sl.value, 0)
  const [revealed, setRevealed] = useState(0) // 0→1 animation progress

  useEffect(() => {
    let start = null
    const DURATION = 1100
    function step(ts) {
      if (!start) start = ts
      const t = Math.min((ts - start) / DURATION, 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setRevealed(eased)
      if (t < 1) requestAnimationFrame(step)
    }
    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (total === 0) return null

  let angle = -Math.PI / 2
  const paths = slices.map((sl, i) => {
    const fraction = sl.value / total
    const sweep = fraction * 2 * Math.PI
    const end = angle + sweep
    // clip by revealed progress — each slice reveals proportionally
    const revealedEnd = angle + sweep * revealed
    const path = arcPath(cx, cy, R, r, angle + GAP / 2, Math.max(angle + GAP / 2, revealedEnd - GAP / 2))
    angle = end
    return { path, color: sl.color, label: sl.label, value: sl.value, pct: Math.round(fraction * 100) }
  })

  return (
    <svg
      className="donut-svg"
      width={SIZE}
      height={SIZE}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
    >
      {paths.map((p, i) => (
        <path key={i} d={p.path} fill={p.color} />
      ))}
      {/* Coaching % in centre */}
      <text
        x={cx} y={cy - 14}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="32"
        fontWeight="700"
        fontFamily="DM Sans, sans-serif"
        fill="#c9a84c"
      >
        {Math.round(coachingPct * revealed)}%
      </text>
      <text
        x={cx} y={cy + 16}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="13"
        fontFamily="DM Sans, sans-serif"
        fill="#7a7570"
      >
        yours
      </text>
    </svg>
  )
}

export default function Results({ answers, onRestart }) {
  const [total, coaching, admin, proposals, marketing, other] = answers
  const unaccounted = Math.max(0, total - coaching - admin - proposals - marketing - other)

  const automatable = admin + proposals
  const automatablePerMonth = Math.round(automatable * 4.33)
  const missedSessions = Math.round(automatable)
  const coachingPct = total > 0 ? Math.round((coaching / total) * 100) : 0

  const slices = [
    { label: SLICE_META[0].label, color: SLICE_META[0].color, value: coaching },
    { label: SLICE_META[1].label, color: SLICE_META[1].color, value: admin },
    { label: SLICE_META[2].label, color: SLICE_META[2].color, value: proposals },
    { label: SLICE_META[3].label, color: SLICE_META[3].color, value: marketing },
    { label: SLICE_META[4].label, color: SLICE_META[4].color, value: other },
    { label: SLICE_META[5].label, color: SLICE_META[5].color, value: unaccounted },
  ].filter(s => s.value > 0)

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  })

  return (
    <motion.div
      className="results"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="results-inner">

        {/* Title */}
        <motion.h1 className="results-title" {...fadeUp(0.1)}>
          Your Time Audit
        </motion.h1>

        {/* Donut chart */}
        <motion.div className="chart-section" {...fadeUp(0.2)}>
          <AnimatedDonut slices={slices} coachingPct={coachingPct} />
          <div className="legend">
            {slices.map((s, i) => (
              <div className="legend-item" key={i}>
                <span
                  className="legend-dot"
                  style={{
                    background: s.color,
                    border: s.color === '#1a1a28' || s.color === '#1e1a14' || s.color === '#151518'
                      ? '1px solid rgba(255,255,255,0.12)'
                      : 'none',
                  }}
                />
                <span className="legend-label">{s.label}</span>
                <span className="legend-hrs">{s.value}h</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero stat — hours lost */}
        <motion.div className="hero-stat-block" {...fadeUp(0.3)}>
          <div className="hero-number">{automatable}</div>
          <div className="hero-label">hours per week lost to tasks that could be automated.</div>
        </motion.div>

        {/* Two smaller stat cards */}
        <motion.div className="stat-cards" {...fadeUp(0.4)}>
          <div className="stat-card">
            <div className="stat-card-number">{automatablePerMonth}</div>
            <div className="stat-card-label">hours lost per month</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-number">{missedSessions}</div>
            <div className="stat-card-label">coaching sessions not delivered</div>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.hr className="divider" {...fadeUp(0.5)} />

        {/* Quote */}
        <motion.blockquote className="bandwidth-quote" {...fadeUp(0.55)}>
          "Your practice ceiling isn't your capability. It's your bandwidth."
        </motion.blockquote>

        {/* CTA */}
        <motion.div className="cta-block" {...fadeUp(0.65)}>
          <motion.a
            href="https://cal.com/nwachukwu-cyril-st5fot/15min?overlayCalendar=true"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Book a free 30-min Workflow Audit with Cyril
          </motion.a>
          <p className="cta-note">
            No pitch. Just a clear look at what could be automated in your practice.
          </p>
        </motion.div>

        {/* Restart */}
        <motion.button className="btn-restart" onClick={onRestart} {...fadeUp(0.72)}>
          ← Start over
        </motion.button>

      </div>
    </motion.div>
  )
}
