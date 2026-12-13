import { useEffect, useRef, useState } from 'react'
import type { Project as P } from '../data/profile'

export default function Project({ p, highlight, reduced }: { p: P; highlight: boolean; reduced: boolean }) {
  const [shot, setShot] = useState(0)
  const [step, setStep] = useState(-1)
  const [running, setRunning] = useState(false)
  const zoom = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(
      () => {
        if (step >= p.architecture.length - 1) setRunning(false)
        else setStep(step + 1)
      },
      reduced ? 1200 : 700,
    )
    return () => window.clearTimeout(id)
  }, [running, step, p.architecture.length, reduced])

  return (
    <article id={`p-${p.slug}`} className={highlight ? 'project highlight' : 'project'}>
      <header>
        <h3>{p.name}</h3>
        <p className="meta">
          {p.tag} · {p.period}
          {p.status ? ` · ${p.status}` : ''}
        </p>
        <p className="links">
          {p.extra?.map((l) => (
            <a key={l.href} className="btn" href={l.href}>
              {l.label}
            </a>
          ))}
          {p.github && (
            <a className="btn ghost" href={p.github}>
              Source code on GitHub
            </a>
          )}
        </p>
      </header>

      <dl className="outcomes">
        {p.outcomes.map((o) => (
          <div key={o.label}>
            <dt>{o.label}</dt>
            <dd>
              <strong>{o.value}</strong>
              {o.note && <span>{o.note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="cols">
        <div>
          <h4>The problem</h4>
          <p>{p.problem}</p>
          <h4>The solution</h4>
          <p>{p.overview}</p>
          <h4>Built with</h4>
          <ul className="chips">
            {p.stack.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>My part</h4>
          <ul>
            {p.contribution.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <h4>Features</h4>
          <ul>
            {p.features.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pipeline">
        <div className="pipeline-head">
          <h4>How data moves</h4>
          <button
            className="btn ghost small"
            onClick={() => {
              setStep(0)
              setRunning(true)
            }}
          >
            {running ? 'Running…' : 'Run the pipeline'}
          </button>
        </div>
        <ol>
          {p.architecture.map((a, i) => (
            <li key={a}>
              <button
                aria-pressed={step === i}
                data-done={step >= i}
                onClick={() => {
                  setRunning(false)
                  setStep(i)
                }}
              >
                <span>Step {i + 1}</span>
                {a}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {p.shots && (
        <div className="gallery">
          <button className="shot" onClick={() => zoom.current?.showModal()} aria-label={`Enlarge: ${p.shots[shot].alt}`}>
            <img src={p.shots[shot].src} alt={p.shots[shot].alt} loading="lazy" />
          </button>
          {p.shots.length > 1 && (
            <div className="thumbs">
              {p.shots.map((s, i) => (
                <button key={s.src} aria-pressed={i === shot} aria-label={s.alt} onClick={() => setShot(i)}>
                  <img src={s.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <p className="meta">{p.shots[shot].alt}. Select the image to enlarge it.</p>
          <dialog ref={zoom} onClick={() => zoom.current?.close()}>
            <img src={p.shots[shot].src} alt={p.shots[shot].alt} />
            <button className="btn">Close</button>
          </dialog>
        </div>
      )}
    </article>
  )
}
