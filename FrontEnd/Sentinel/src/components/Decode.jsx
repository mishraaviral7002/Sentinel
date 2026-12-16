import { useEffect, useState } from 'react'

const NOISE = '01<>/\\|+-=_#'

// Letters resolve out of noise, one line after another.
export default function Decode({ lines }) {
  const [txt, setTxt] = useState('')

  useEffect(() => {
    let alive = true, i = 0
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    async function run() {
      while (alive) {
        const s = lines[i % lines.length]
        for (let f = 0; f <= s.length * 2.2 && alive; f++) {
          const k = Math.floor(f / 2.2)
          const tail = [...s.slice(k)]
            .map((ch) => (ch === ' ' ? ' ' : NOISE[(Math.random() * NOISE.length) | 0]))
            .join('')
            .slice(0, Math.max(0, Math.min(6, s.length - k)))
          setTxt(s.slice(0, k) + tail)
          await wait(28)
        }
        setTxt(s)
        await wait(2400)
        i++
      }
    }
    run()
    return () => { alive = false }
  }, [lines])

  return <div className="scanline">&gt; {txt}<span style={{ opacity: 0.6 }}>▍</span></div>
}
