import { useEffect, useRef } from 'react'

// Dot grid + a sentinel sweep + cursor disturbance, drawn on a fixed canvas.
export default function SignalField() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    const x = c.getContext('2d')
    let w, hh, dpr, pts = [], raf
    let col = '124,245,196'
    const m = { x: -999, y: -999 }
    const t0 = performance.now()
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let lastSec = -1

    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; hh = innerHeight
      c.width = w * dpr; c.height = hh * dpr
      x.setTransform(dpr, 0, 0, dpr, 0, 0)
      pts = []
      const g = w < 700 ? 30 : 36
      for (let i = g / 2; i < w; i += g) for (let j = g / 2; j < hh; j += g) pts.push([i, j])
    }

    function frame(now) {
      const sec = Math.floor(now / 1000)
      if (sec !== lastSec) {
        lastSec = sec
        col = getComputedStyle(document.documentElement).getPropertyValue('--dot').trim() || col
      }
      const t = (now - t0) / 1000
      const sw = ((t * 140) % (w + 500)) - 250
      x.clearRect(0, 0, w, hh)
      for (const p of pts) {
        const dx = p[0] - m.x, dy = p[1] - m.y, d = Math.hypot(dx, dy)
        let ox = 0, oy = 0
        if (d < 130) { const f = (1 - d / 130) ** 2 * 18; ox = dx / d * f; oy = dy / d * f }
        const s = Math.abs(p[0] + p[1] * 0.25 - sw)
        const b = s < 90 ? 1 - s / 90 : 0
        const a = 0.10 + b * 0.75 + (d < 130 ? (1 - d / 130) * 0.5 : 0)
        x.fillStyle = `rgba(${col},${a.toFixed(3)})`
        x.beginPath(); x.arc(p[0] + ox, p[1] + oy, 1 + b * 1.4, 0, 6.283); x.fill()
      }
      if (!reduce) raf = requestAnimationFrame(frame)
    }

    const move = (e) => { m.x = e.clientX; m.y = e.clientY }
    size()
    addEventListener('resize', size)
    addEventListener('pointermove', move)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="field" />
}
