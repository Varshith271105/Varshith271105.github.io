import { useEffect, useRef, useState, type ReactNode } from 'react'
import { achievements, education, experience, exploring, githubSnapshot, person, projects, skillGroups, type Project } from '../data/profile'
import ContactForm from '../shared/ContactForm'
import Drawing, { DRAWINGS } from './drawings'
import { entries, MED_FIGURE, type Entry } from './entries'

const jobOf = (id: string) => experience.find((j) => j.org.toLowerCase().replace(/\s+/g, '-') === id)

/** The large picture at the top of a sheet. */
function Stage({ e }: { e: Entry }) {
  const project = projects.find((p) => p.slug === e.id)
  if (e.id === 'macro-equi-diff')
    return (
      <a className="diagram" href={MED_FIGURE} target="_blank" rel="noopener">
        <img src={MED_FIGURE} width={1600} height={1180} alt="Macro-Equi-Diff architecture. A transformer predicts anchor atoms on an acyclic molecule, equivariant diffusion generates a linker from noise, and the two are joined into a macrocycle." />
      </a>
    )
  if (e.logo)
    return (
      <div className="duo">
        <img src={e.logo.replace('-still', '')} alt={`${e.title} logo`} />
        {e.shot && <img src={e.shot} alt={`${e.title} home screen (sample data)`} />}
      </div>
    )
  if (project?.shots?.length) return (
      <a className="shot" href={project.shots[0].src} target="_blank" rel="noopener">
        <img className="screen" src={project.shots[0].src} alt={project.shots[0].alt} />
      </a>
    )
  if (project && DRAWINGS[e.id]) return <Drawing name={e.id} />
  return (
    <p className="giant">
      {e.big ?? e.title}
      <span>{e.note}</span>
    </p>
  )
}

function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Block({ title, children, wide }: { title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className={wide ? 'block wide' : 'block'}>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)

function ProjectBody({ p }: { p: Project }) {
  const zoom = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState(0)
  // the first screenshot is already the hero, except where the logo shares it
  const gallery = p.shots?.slice(1) ?? []
  return (
    <>
      <div className="numbers">
        {p.outcomes.map((o) => (
          <p key={o.label}>
            <strong>{o.value}</strong>
            {o.label}
            <span>{o.note}</span>
          </p>
        ))}
      </div>
      {gallery.length > 0 && (
        <div className="gallery">
          {gallery.map((s, i) => (
            <button
              key={s.src}
              aria-label={`Enlarge: ${s.alt}`}
              onClick={() => {
                setShot(i)
                zoom.current?.showModal()
              }}
            >
              <img src={s.src} alt={s.alt} loading="lazy" />
            </button>
          ))}
          <dialog ref={zoom} onClick={() => zoom.current?.close()}>
            <img src={gallery[shot].src} alt={gallery[shot].alt} />
            <button className="pill">Close</button>
          </dialog>
        </div>
      )}
      <details className="more">
        <summary>Read more</summary>
      <div className="story">
        <Block title="The problem">
          <p className="large">{p.problem}</p>
        </Block>
        <Block title="What I did">
          <List items={p.contribution} />
        </Block>
        <Block title="How it works" wide>
          <ol className="steps">
            {p.architecture.map((x, i) => (
              <li key={x}>
                <b>{i + 1}</b>
                {x}
              </li>
            ))}
          </ol>
        </Block>
        <Block title="What it does" wide>
          <List items={p.features} />
        </Block>
      </div>
      <Facts
        items={[
          ['Kind', p.tag],
          ['When', p.period],
          ['Built with', p.stack.join(', ')],
        ]}
      />
      </details>
    </>
  )
}

export function Body({ id }: { id: string }) {
  const [copied, setCopied] = useState('')
  const project = projects.find((p) => p.slug === id)
  if (project) return <ProjectBody p={project} />
  const job = jobOf(id)
  if (job)
    return (
      <>
        <Facts
          items={[
            ['Role', job.role],
            ['Where', job.place],
            ['Built with', job.stack.join(', ')],
          ]}
        />
        <ol className="steps tall">
          {job.points.map((x, i) => (
            <li key={x}>
              <b>{i + 1}</b>
              {x}
            </li>
          ))}
        </ol>
      </>
    )
  if (id === 'skills')
    return (
      <>
        <div className="cards">
          {skillGroups.map((g) => (
            <section key={g.id}>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.skills.map((s) => (
                  <li key={s.name} title={s.used.length ? `Used in ${s.used.join(', ')}` : undefined}>
                    {s.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <details className="more">
          <summary>Exploring now and GitHub</summary>
          <div className="story">
          <Block title="Exploring now">
            {exploring.map((x) => (
              <p key={x.title}>
                <strong>{x.title}.</strong> {x.body}
              </p>
            ))}
          </Block>
          <Block title="On GitHub">
            <p>
              {githubSnapshot.repos} public repositories since {githubSnapshot.since}, as of {githubSnapshot.asOf}.
            </p>
            <ul>
              {githubSnapshot.selected.map((r) => (
                <li key={r.name}>
                  <a href={r.href}>{r.name}</a>: {r.note}
                </li>
              ))}
            </ul>
          </Block>
          </div>
        </details>
      </>
    )
  if (id === 'honours')
    return (
      <ul className="timeline">
        {achievements.map((a) => (
          <li key={a.title + a.where}>
            <span>{a.where}</span>
            <div>
              <h3>{a.title}</h3>
              <p>{a.note}</p>
              {a.href && (
                <a className="pill" href={a.href}>
                  Read the preprint
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    )
  if (id === 'education')
    return (
      <div className="cards two">
        {education.map((e) => (
          <section key={e.school}>
            <p className="score">{e.score}</p>
            <h3>{e.school}</h3>
            <p>
              {e.degree}. {e.place}, {e.period}.
            </p>
            <p>{e.detail}</p>
          </section>
        ))}
      </div>
    )
  return (
    <>
      <p className="email">{person.email}</p>
      <p className="actions">
        <button
          className="pill solid"
          onClick={() =>
            navigator.clipboard.writeText(person.email).then(
              () => setCopied('Email address copied.'),
              () => setCopied('Copy did not work. Select the address and copy it.'),
            )
          }
        >
          Copy address
        </button>
        <a className="pill" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}`} target="_blank" rel="noopener">
          Write in Gmail
        </a>
        <a className="pill" href={`mailto:${person.email}`}>
          Mail app
        </a>
        <a className="pill" href={person.linkedin}>
          LinkedIn
        </a>
        <a className="pill" href={person.github}>
          GitHub
        </a>
      </p>
      <p aria-live="polite">{copied}</p>
      <ContactForm />
    </>
  )
}

function lead(e: Entry) {
  const project = projects.find((p) => p.slug === e.id)
  if (project) return project.overview.split(/(?<=\.)\s/)[0]
  return jobOf(e.id)?.summary ?? e.note
}

export default function Detail({ index, covers, open, close }: { index: number; covers: string[]; open: (i: number) => void; close: () => void }) {
  const e = entries[index]
  const project = projects.find((p) => p.slug === e.id)
  // "next" stays inside the same group, so projects lead to projects
  const peers = entries.map((_, i) => i).filter((i) => entries[i].group === e.group)
  const next = peers[(peers.indexOf(index) + 1) % peers.length]
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scroller.current?.scrollTo(0, 0)
    scroller.current?.focus()
  }, [index])
  return (
    <div
      className="detail"
      ref={scroller}
      tabIndex={-1}
      role="dialog"
      aria-label={e.title}
      style={{ '--c': e.color, '--on': e.ink } as React.CSSProperties}
      onClick={(ev) => ev.target === ev.currentTarget && close()}
    >
      <button className="shut" onClick={close} aria-label="Close">
        ✕
      </button>
      <article className="sheet" key={e.id}>
        {e.group === 'projects' && (
          <div className="hero">
            <Stage e={e} />
          </div>
        )}
        {e.id === 'macro-equi-diff' && (
          <p className="credit">
            Redrawn from Figure 1 of our <a href={person.preprint}>bioRxiv preprint</a>. <a href={MED_FIGURE}>Open full size</a>
          </p>
        )}
        <div className="paper">
          <header>
            <div>
              <p className="tag">{e.id === 'contact' ? 'Say hello' : e.tag}</p>
              <h2>{e.title}</h2>
            </div>
            <div>
              <p className="lead">{lead(e)}</p>
              <p className="actions">
                {project?.github && (
                  <a className="pill solid" href={project.github}>
                    Source code
                  </a>
                )}
                {project?.extra?.map((l) => (
                  <a key={l.href} className="pill" href={l.href}>
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          </header>
          <Body id={e.id} />
        </div>
      </article>
      {e.group === 'projects' && (
        <button className="next" onClick={() => open(next)}>
          <span>Next project</span>
          <strong>{entries[next].title}</strong>
          <img src={covers[next]} alt="" />
        </button>
      )}
    </div>
  )
}
