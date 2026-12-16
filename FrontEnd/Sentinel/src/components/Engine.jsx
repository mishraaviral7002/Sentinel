import { useEffect, useState } from 'react'
import { STAGES } from '../data/data.js'

const RADII = [62, 100, 138, 176]
const C = 200

// The core gains an orbit layer as the intelligence layer evolves.
export default function Engine() {
  const [stage, setStage] = useState(0)
  const [hold, setHold] = useState(false)

  useEffect(() => {
    if (hold) return
    const id = setInterval(() => setStage((v) => (v + 1) % STAGES.length), 3600)
    return () => clearInterval(id)
  }, [hold])

  return (
    <div className="engine">
      <div className="orb">
        <svg viewBox="0 0 400 400" aria-label="Sentinel core with layers added as the engine evolves">
          <circle className="halo" cx={C} cy={C} r="20" />
          {RADII.map((r, i) => {
            const n = 3 + i * 2
            return (
              <g key={i} className="orbit"
                 style={{ opacity: i <= stage ? 1 : 0, animation: `spin ${14 + i * 9}s linear infinite ${i % 2 ? 'reverse' : ''}` }}>
                <circle className="ring" cx={C} cy={C} r={r} />
                {Array.from({ length: n }, (_, k) => {
                  const a = (k / n) * Math.PI * 2
                  return <circle key={k} className="node" cx={C + r * Math.cos(a)} cy={C + r * Math.sin(a)}
                                 r={i === stage ? 4.5 : 3}
                                 style={{ opacity: i === stage ? 1 : 0.55, transition: 'all .6s' }} />
                })}
              </g>
            )
          })}
          <circle className="core" cx={C} cy={C} r="18" />
        </svg>
      </div>
      <ul className="stages" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        {STAGES.map((g, i) => (
          <li key={g.n} className={i === stage ? 'act' : ''} onClick={() => setStage(i)}>
            <b><small>0{i + 1}</small>{g.n}</b>
            <p>{g.t}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
