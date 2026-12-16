// Card with a glow that follows the cursor.
export default function Cell({ n, t, p }) {
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`)
  }
  return (
    <div className="cell" onPointerMove={move}>
      <span className="n">{n}</span>
      <h3>{t}</h3>
      <p>{p}</p>
    </div>
  )
}
