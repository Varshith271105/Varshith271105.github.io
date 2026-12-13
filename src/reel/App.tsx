import { useEffect, useRef, useState } from 'react'
import { person } from '../data/profile'
import { setHash } from '../shared/history'
import Detail from './Detail'
import { entries, paintCovers, type Group } from './entries'
import { About, Experience, MoreProjects } from './Pages'
import { createSpiral } from './spiral'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const sections: [Group, string][] = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['about', 'About me'],
]
// a phone is too narrow for the spiral: it opens on the list, where every picture fills the width
const narrow = window.matchMedia('(max-width: 52rem)').matches
const total = entries.filter((e) => e.group === 'projects').length // projects come first
const fromHash = () => entries.findIndex((e) => `#${e.id}` === location.hash)

export default function App() {
  const [covers, setCovers] = useState<HTMLCanvasElement[] | null>(null)
  const [urls, setUrls] = useState<string[]>([])
  const [layout, setLayout] = useState<'spiral' | 'list'>(reduced || narrow ? 'list' : 'spiral')
  const [section, setSection] = useState<Group>(() => entries[fromHash()]?.group ?? 'projects')
  const view = section === 'projects' ? layout : 'list'
  const [front, setFront] = useState(0)
  const [open, setOpen] = useState(fromHash)
  // long enough to be seen, not flash past
  const [waited, setWaited] = useState(reduced || !!location.hash)
  const canvas = useRef<HTMLCanvasElement>(null)
  const spiral = useRef<ReturnType<typeof createSpiral> | null>(null)
  const loaded = !!covers && waited
  const opener = useRef<HTMLElement | null>(null)

  const show = (i: number) => {
    // remember where the visitor was, to put them back there on close
    if (i >= 0 && !document.querySelector('.detail')) opener.current = document.activeElement as HTMLElement
    setOpen(i)
    setHash(i < 0 ? null : entries[i].id)
  }

  useEffect(() => {
    const back = () => {
      const i = fromHash()
      setOpen(i)
      if (i >= 0) setSection(entries[i].group)
    }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  useEffect(() => {
    if (open < 0) opener.current?.focus()
  }, [open])

  useEffect(() => {
    let live = true
    paintCovers().then((c) => {
      if (!live) return
      setCovers(c)
      setUrls(c.map((x) => x.toDataURL('image/jpeg', 0.85)))
    })
    const id = window.setTimeout(() => setWaited(true), 1400)
    return () => {
      live = false
      window.clearTimeout(id)
    }
  }, [])

  useEffect(() => {
    if (view !== 'spiral' || !loaded || !canvas.current) return
    let made
    try {
      // the projects go round twice so the helix never shows a gap
      const work = covers.slice(0, total)
      made = createSpiral(canvas.current, { covers: [...work, ...work], reduced, onFront: (i) => setFront(i % total), onPick: (i) => show(i % total) })
    } catch {
      // no WebGL: the list shows the same work
      queueMicrotask(() => setLayout('list'))
      return
    }
    spiral.current = made
    return () => {
      made.dispose()
      spiral.current = null
    }
  }, [view, loaded, covers])

  useEffect(() => {
    spiral.current?.pause(open >= 0)
    document.body.style.overflow = open >= 0 ? 'hidden' : ''
  }, [open, loaded, view])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, textarea, dialog')) return
      if (e.key === 'Escape') show(-1)
      if (open < 0 && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) spiral.current?.step(1)
      if (open < 0 && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) spiral.current?.step(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const now = entries[front]

  return (
    <div className={`reel ${view}`}>
      <nav inert={open >= 0}>
        <a className="pill" href="/">
          3D lab
        </a>
        <div className="toggle" role="group" aria-label="Section">
          {sections.map(([id, label]) => (
            <button
              key={id}
              aria-pressed={section === id}
              onClick={() => {
                setSection(id)
                window.scrollTo(0, 0)
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <button className="pill solid" onClick={() => show(entries.findIndex((e) => e.id === 'contact'))}>
          Contact
        </button>
      </nav>

      {loaded && view === 'spiral' && (
        <main className="stage" inert={open >= 0}>
          <h1 aria-label={person.name}>
            {person.name.split(' ').map((w, i) => (
              <span key={w} aria-hidden="true">
                <i style={{ animationDelay: `${0.2 + i * 0.18}s` }}>{w}</i>
              </span>
            ))}
          </h1>
          <canvas ref={canvas} aria-label="Spiral of work. Use the list view to read it as text." />
          <p className="who"><strong>{person.name}</strong><br />{person.about}</p>
          <p className="cue">Scroll or drag to spin</p>
          <button className="pill switch" onClick={() => setLayout('list')}>
            All projects
          </button>
          <button className="now" onClick={() => show(front)} key={front}>
            {urls[front] && <img src={urls[front]} alt="" />}
            <span>
              <strong>{now.title}</strong>
              {now.kind}
            </span>
            <em>Open</em>
          </button>
        </main>
      )}

      {loaded && view === 'list' && section === 'projects' && (
        <main className="index" inert={open >= 0}>
          <header>
            <h1>Projects</h1>
            <p>{person.about}</p>
            <button className="pill" onClick={() => setLayout('spiral')}>
              Spiral view
            </button>
          </header>
          <ul>
            {entries.map((e, i) => e.group === 'projects' && (
              <li key={e.id} style={{ animationDelay: `${i * 0.1}s` }}>
                <button onClick={() => show(i)}>
                  <span className="frame">{urls[i] && <img src={urls[i]} alt="" />}</span>
                  <strong>{e.title}</strong>
                  <span>{e.kind}</span>
                </button>
              </li>
            ))}
          </ul>
          <MoreProjects />
        </main>
      )}

      {loaded && section !== 'projects' && (
        <div inert={open >= 0}>
          {section === 'experience' ? <Experience /> : <About contact={() => show(entries.findIndex((e) => e.id === 'contact'))} open={(slug) => show(entries.findIndex((e) => e.id === slug))} />}
        </div>
      )}

      {open >= 0 && <Detail index={open} covers={urls} open={show} close={() => show(-1)} />}

      {!loaded && (
        <div className="loading" role="status">
          <div className="deck" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>{person.name}</span>
        </div>
      )}
    </div>
  )
}
