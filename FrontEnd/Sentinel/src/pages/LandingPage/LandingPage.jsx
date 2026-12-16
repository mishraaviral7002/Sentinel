import SignalField from '../../components/SignalField.jsx'
import Reveal from '../../components/Reveal.jsx'
import Decode from '../../components/Decode.jsx'
import Engine from '../../components/Engine.jsx'
import Cell from '../../components/Cell.jsx'
import { REPO, STACK, DECODE_LINES } from '../../data/data.js'
import './LandingPage.css'

export default function LandingPage() {
  return (
    <>
      <SignalField />
      <nav>
        <div className="mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z" strokeWidth="1.3" />
            <circle className="iris" cx="12" cy="12" r="3.2" fill="var(--accent)" stroke="none" />
          </svg>
          SENTINEL
        </div>
        <a className="pill" href={REPO} target="_blank" rel="noopener">GitHub ↗</a>
      </nav>

      <main>
        <div className="wrap">
          <header className="hero">
            <div className="tag"><i />Under construction</div>
            <h1>
              <span className="ln"><span>Engineering,</span></span>
              <span className="ln"><span>understood.</span></span>
            </h1>
            <p className="lede">
              Sentinel is an extensible engineering intelligence platform. It understands, analyzes and derives
              insight from engineering systems and their data, and its intelligence layer is built to evolve.
            </p>
            <div className="cta">
              <a className="btn solid" href="#engine">See how it grows</a>
              <a className="btn" href={REPO} target="_blank" rel="noopener">Follow the build</a>
            </div>
            <Decode lines={DECODE_LINES} />
          </header>

          <section id="engine">
            <Reveal>
              <div className="eyebrow">The core idea</div>
              <h2>Not a static ML app. A platform that gets smarter as its intelligence layer evolves.</h2>
            </Reveal>
            <Reveal d={100}><Engine /></Reveal>
          </section>

          <section>
            <Reveal>
              <div className="eyebrow">What it does</div>
              <h2>Three verbs, one platform.</h2>
            </Reveal>
            <Reveal d={100} cls="trio">
              <Cell n="01" t="Understand" p="Make sense of engineering systems and the data they produce." />
              <Cell n="02" t="Analyze" p="Run the ML engine over that data, today with traditional ML." />
              <Cell n="03" t="Derive insight" p="Turn analysis into something an engineer can act on." />
            </Reveal>
          </section>

          <section>
            <Reveal>
              <div className="eyebrow">Tech stack</div>
              <h2>What it’s built with.</h2>
            </Reveal>
            <Reveal d={100} cls="stack">
              {STACK.map((s) => (
                <div key={s.k} className={`chip${s.v ? '' : ' tbd'}`}>
                  <small>{s.k}</small>
                  <span>{s.v || 'To be decided'}</span>
                </div>
              ))}
            </Reveal>
          </section>

          <section className="end">
            <Reveal>
              <h2>
                Development starts soon.{' '}
                <em style={{ fontStyle: 'normal', color: 'var(--accent)' }}>Watch it take shape.</em>
              </h2>
              <div className="cta" style={{ opacity: 1, animation: 'none' }}>
                <a className="btn solid" href={REPO} target="_blank" rel="noopener">Open the repository ↗</a>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      <footer>
        <span>SENTINEL — engineering intelligence</span>
        <span>Built in the open</span>
      </footer>
    </>
  )
}
