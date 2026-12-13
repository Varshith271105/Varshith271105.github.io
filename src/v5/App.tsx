import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { facts, person } from '../data/profile'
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

const groups = [
  ['Projects', stations.filter((s) => s.slug)],
  ['More', stations.filter((s) => !s.slug)],
] as const

const fromHash = () => stations.find((s) => `#${s.id}` === location.hash)?.id ?? null

export default function App() {
  const [done, setDone] = useState(0)
  const [active, setActive] = useState<StationId | null>(fromHash)
  const [menu, setMenu] = useState<string | null>(null)
  const rig = useRef<Rig>({ orbit: 0, lift: 0, dragged: 0 })
  const labels = useRef(new Map<string, HTMLElement>())
  const panel = useRef<HTMLElement>(null)
  const touch = useRef({ x: 0, y: 0 })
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

  const go = useCallback((id: StationId | null) => {
    setActive(id)
    setMenu(null)
    setHash(id)
  }, [])

  useEffect(() => {
    const back = () => setActive(fromHash())
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  useEffect(() => {
    panel.current?.scrollTo(0, 0)
    panel.current?.classList.remove('up')
    const current = document.querySelector<HTMLElement>('nav [aria-current="true"]')
    const bar = current?.closest('nav')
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
    <div
      className={`app${station ? ' open' : ''}${params.has('card') ? ' card' : ''}`}
      // on touch screens, swiping sideways inside a station walks to its neighbour
      onTouchStart={(e) => {
        const t = e.touches[0]
        // a second finger, a form field or an enlarged picture means this is not a swipe
        const skip = e.touches.length > 1 || (e.target as HTMLElement).closest('input, textarea, dialog')
        touch.current = { x: skip ? NaN : t.clientX, y: t.clientY }
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current.x
        const dy = e.changedTouches[0].clientY - touch.current.y
        if (station && Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy)) go(stations[(i + (dx < 0 ? 1 : stations.length - 1)) % stations.length].id)
      }}
    >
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

      {!station && (
        <>
          {/* one column, so the box can never sit on top of the introduction */}
          <div className="side">
            <header className="intro">
              <h1>{person.name}</h1>
              <p>{person.about}</p>
              {/* small screens have no room for the "Now" card, so its numbers go here */}
              <p className="key">
                {[facts.mentored && `${facts.mentored} students mentored`, facts.leetcode && `LeetCode ${facts.leetcode}`, facts.cgpa && `CGPA ${facts.cgpa}`].filter(Boolean).join(' · ')}
              </p>
              <p className="hint">Drag to look around. Select an object or a name to go there.</p>
              {!ready && <p role="status">Powering up the lab…</p>}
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
              {groups.map(([title, list]) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <ul>
                    {list.map((s) => (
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
              <dt>Mentored</dt>
              <dd>{facts.mentored}</dd>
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
          <p className="swipe">Swipe left or right to move on</p>
          <div className="panel-body" key={station.id} style={{ '--c': station.color } as React.CSSProperties}>
            <Panel station={station} go={go} />
          </div>
        </aside>
      )}

      {/* a wide screen shows every name in one bar; a phone shows two buttons that open them */}
      <nav aria-label="Stations">
        {groups.map(([title, list]) => (
          <div className="group" key={title}>
            <button className="tab" aria-expanded={menu === title} onClick={() => setMenu(menu === title ? null : title)}>
              {title}
            </button>
            <div className={`items${menu === title ? ' shown' : ''}`}>
              {list.map((s) => (
                <button key={s.id} style={{ '--c': s.color } as React.CSSProperties} aria-current={s.id === active} onClick={() => go(s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  )
}
