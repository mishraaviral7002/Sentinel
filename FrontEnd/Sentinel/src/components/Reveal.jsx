import { useEffect, useRef } from 'react'

// Fades and lifts its children in when scrolled into view.
export default function Reveal({ children, d = 0, cls = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('on'); o.disconnect() }
    }, { threshold: 0.15 })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className={`rv ${cls}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>
}
