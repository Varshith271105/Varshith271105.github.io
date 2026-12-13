import { useRef, useState } from 'react'
import type { Project as P } from '../data/profile'

export default function Project({ p }: { p: P }) {
  const [shot, setShot] = useState(0)
  const zoom = useRef<HTMLDialogElement>(null)

  return (
    <article id={`p-${p.slug}`} className="project">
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

      <p className="lead">{p.overview.split(/(?<=\.)\s/)[0]}</p>

      {!!p.shots?.length && (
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
      <details className="more">
        <summary>Read more</summary>
        <h4>The problem</h4>
        <p>{p.problem}</p>
        <h4>My part</h4>
        <ul>
          {p.contribution.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h4>How it works</h4>
        <ol>
          {p.architecture.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <h4>Features</h4>
        <ul>
          {p.features.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h4>Built with</h4>
        <ul className="chips">
          {p.stack.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </details>
    </article>
  )
}
