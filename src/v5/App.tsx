import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { facts, person, projects } from '../data/profile'
import { setHash } from '../shared/history'
import Panel from './Panel'
import type { Rig } from './Lab'
import { stations, type StationId } from './stations'
import { SHOTS, images } from './textures'

const Lab = lazy(() => import('./Lab'))
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const params = new URLSearchParams(location.search)
const TEXT = '?view=text'

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <p className="fallback">
        The 3D lab could not start on this device. <a href={TEXT}>Open the text version</a>.
      </p>
    )
  }
}

const fromHash = () => stations.find((s) => `#${s.id}` === location.hash)?.id ?? null

export default function App() {
  const [done, setDone] = useState(0)
  const [entered, setEntered] = useState(params.has('skipintro') || !!location.hash)
  const [active, setActive] = useState<StationId | null>(fromHash)
  const rig = useRef<Rig>({ orbit: 0, lift: 0, dragged: 0, entered })
  const labels = useRef(new Map<string, HTMLElement>())
  const panel = useRef<HTMLElement>(null)
  const total = SHOTS.length + 1
  const ready = done >= total

  // load fonts and screenshots before the scene paints them onto its objects
  useEffect(() => {
    let live = true
    const tick = () => {
      if (live) setDone((n) => n + 1)
    }
    document.fonts.load("800 100px 'Bricolage Grotesque Variable'").then(tick, tick)
    for (const src of SHOTS) {
      const img = new Image()
      img.onload = img.onerror = () => {
        images.set(src, img)
        tick()
      }
      img.src = src
    }
    return () => {
      live = false
      setDone(0)
    }
  }, [])

  useEffect(() => {
    rig.current.entered = entered
  }, [entered])

  const go = useCallback((id: StationId | null) => {
    setActive(id)
    setEntered(true)
    setHash(id)
  }, [])

  useEffect(() => {
    const back = () => {
      const id = fromHash()
      setActive(id)
      if (id) setEntered(true)
    }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  useEffect(() => {
    panel.current?.scrollTo(0, 0)
    panel.current?.classList.remove('up')
    const current = document.querySelector<HTMLElement>('nav [aria-current="true"]')
    const bar = current?.parentElement
    if (current && bar) bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2
  }, [active])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, textarea, dialog')) return
      const i = stations.findIndex((s) => s.id === active)
      if (e.key === 'Escape') go(null)
      if (e.key === 'ArrowRight') go(stations[(i + 1) % stations.length].id)
      if (e.key === 'ArrowLeft') go(stations[(i <= 0 ? stations.length : i) - 1].id)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [active, go])

  const i = stations.findIndex((s) => s.id === active)
  const station = stations[i]

  return (
    <div className={`app${station ? ' open' : ''}${params.has('card') ? ' card' : ''}`}>
      {ready && (
        <Boundary>
          <Suspense fallback={null}>
            <Lab active={active} rig={rig} labels={labels} onPick={go} reduced={reduced} />
          </Suspense>
        </Boundary>
      )}

      <div className="labels">
        {stations.map((s) => (
          <button
            key={s.id}
            ref={(el) => {
              if (el) labels.current.set(s.id, el)
              else labels.current.delete(s.id)
            }}
            style={{ '--c': s.color, visibility: 'hidden' } as React.CSSProperties}
            onClick={() => go(s.id)}
          >
            {s.label}
          </button>
        ))}
        <p
          className="bubble"
          ref={(el) => {
            if (el) labels.current.set('agent', el)
            else labels.current.delete('agent')
          }}
        >
          {station ? station.line : 'Hi, I am the guide. Pick anything.'}
        </p>
      </div>

      {entered && !station && (
        <>
          {/* one column, so the box can never sit on top of the introduction */}
          <div className="side">
            <header className="intro">
              <h1>{person.name}</h1>
              <p>AI engineer. RAG systems, MCP agents and LLM applications. {facts.job && `${facts.job.role} at ${facts.job.org}, `}{person.location}.</p>
              <p>Drag to look around. Select an object or a name to go there.</p>
              <p className="links">
                <button className="btn" onClick={() => go(stations[0].id)}>
                  Take me through
                </button>
                <a className="btn ghost" href={TEXT}>
                  Text version
                </a>
              </p>
            </header>
            <section className="directory" aria-label="Directory">
              {[
                ['Projects', stations.filter((s) => s.slug)],
                ['More', stations.filter((s) => !s.slug)],
              ].map(([title, list]) => (
                <div key={title as string}>
                  <h2>{title as string}</h2>
                  <ul>
                    {(list as typeof stations).map((s) => (
                      <li key={s.id}>
                        <button style={{ '--c': s.color } as React.CSSProperties} onClick={() => go(s.id)}>
                          {s.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
          <dl className="now">
            {facts.job && (
              <div className="wide">
                <dt>Now</dt>
                <dd>
                  {facts.job.role} at {facts.job.org}
                </dd>
              </div>
            )}
            <div>
              <dt>Projects</dt>
              <dd>{projects.length}</dd>
            </div>
            {facts.leetcode && (
              <div>
                <dt>LeetCode</dt>
                <dd>{facts.leetcode}</dd>
              </div>
            )}
            {facts.cgpa && (
              <div>
                <dt>CGPA</dt>
                <dd>{facts.cgpa}</dd>
              </div>
            )}
          </dl>
        </>
      )}

      {station && (
        <aside
          className="panel"
          ref={panel}
          aria-label={station.label}
          // on phones the sheet rises to full height once the visitor reads on
          onScroll={(e) => {
            const el = e.currentTarget
            if (el.scrollTop === 0) el.classList.remove('up')
            else if (el.scrollTop > 30 && el.scrollHeight - el.clientHeight > window.innerHeight * 0.5) el.classList.add('up')
          }}
        >
          <div className="panel-bar">
            <button className="btn ghost small" onClick={() => go(null)}>
              Back to lab
            </button>
            <span>
              <button className="btn ghost small" onClick={() => go(stations[(i + stations.length - 1) % stations.length].id)}>
                Previous
              </button>
              <button className="btn small" onClick={() => go(stations[(i + 1) % stations.length].id)}>
                Next
              </button>
            </span>
          </div>
          <div className="panel-body" key={station.id} style={{ '--c': station.color } as React.CSSProperties}>
            <Panel station={station} go={go} reduced={reduced} />
          </div>
        </aside>
      )}

      {entered && (
        <nav aria-label="Stations">
          {stations.map((s) => (
            <button key={s.id} style={{ '--c': s.color } as React.CSSProperties} aria-current={s.id === active} onClick={() => go(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>
      )}

      {!entered && (
        <div className="gate">
          <h1>{person.name}</h1>
          <p>An AI engineer's lab. Every object is something I built.</p>
          <span className="bar">
            <i style={{ transform: `scaleX(${Math.min(1, done / total)})` }} />
          </span>
          <button className="btn" disabled={!ready} onClick={() => setEntered(true)}>
            {ready ? 'Enter the lab' : 'Powering up…'}
          </button>
          <a href={TEXT}>Skip to the text version</a>
        </div>
      )}
    </div>
  )
}
