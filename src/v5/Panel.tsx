import { useState } from 'react'
import { moreProjects, achievements, education, experience, exploring, githubSnapshot, person, projects, skillGroups } from '../data/profile'
import ContactForm from '../shared/ContactForm'
import Project from '../v4/Project'
import { projectOf, stations, type Station, type StationId } from './stations'

function Skills({ go }: { go: (id: StationId) => void }) {
  const [skill, setSkill] = useState<string | null>(null)
  const used = skillGroups.flatMap((g) => g.skills).find((s) => s.name === skill)?.used ?? []
  const where = (name: string): StationId => stations.find((s) => projectOf(s)?.name === name)?.id ?? 'experience'
  return (
    <>
      <h2>Skills</h2>
      <p>Select a skill to see where it was used.</p>
      {skillGroups.map((g) => (
        <section key={g.id}>
          <h3>{g.title}</h3>
          <p>{g.blurb}</p>
          <p className="chipset">
            {g.skills.map((s) => (
              <button key={s.name} aria-pressed={skill === s.name} onClick={() => setSkill(skill === s.name ? null : s.name)}>
                {s.name}
              </button>
            ))}
          </p>
          {skill && g.skills.some((s) => s.name === skill) && (
            <p className="used" role="status">
              {used.length ? `${skill} was used in` : `${skill} is not tied to a project here.`}
              {used.map((u) => (
                <button key={u} className="btn small" onClick={() => go(where(u))}>
                  {u}
                </button>
              ))}
            </p>
          )}
        </section>
      ))}
      <section>
        <h3>Currently exploring</h3>
        {exploring.map((x) => (
          <p key={x.title}>
            <strong>{x.title}.</strong> {x.body}
          </p>
        ))}
      </section>
      <section>
        <h3>On GitHub</h3>
        <p>
          {githubSnapshot.repos} public repositories since {githubSnapshot.since}, as of {githubSnapshot.asOf}.
        </p>
        <ul className="repos">
          {[...githubSnapshot.selected, ...moreProjects.filter((p) => !githubSnapshot.selected.some((r) => r.href === p.href)).map((p) => ({ name: p.name, href: p.href, note: p.text, lang: p.stack }))].map((r) => (
            <li key={r.name}>
              <a href={r.href}>{r.name}</a> {r.note} <span className="meta">{r.lang}</span>
            </li>
          ))}
        </ul>
        <p>
          <a className="btn" href={person.github}>
            Open GitHub profile
          </a>
        </p>
      </section>
    </>
  )
}

function Contact() {
  const [copied, setCopied] = useState('')
  return (
    <>
      <h2>Say hello</h2>
      <p className="email">{person.email}</p>
      <p className="links">
        <button
          className="btn"
          onClick={() =>
            navigator.clipboard.writeText(person.email).then(
              () => setCopied('Email address copied.'),
              () => setCopied('Copy did not work. Select the address and copy it.'),
            )
          }
        >
          Copy address
        </button>
        <a className="btn" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}`} target="_blank" rel="noopener">
          Write in Gmail
        </a>
        <a className="btn ghost" href={`mailto:${person.email}`}>
          Mail app
        </a>
        <a className="btn ghost" href={person.linkedin}>
          LinkedIn
        </a>
        <a className="btn ghost" href={person.github}>
          GitHub
        </a>
      </p>
      <p aria-live="polite">{copied}</p>
      <ContactForm />
    </>
  )
}

export default function Panel({ station, go }: { station: Station; go: (id: StationId) => void }) {
  const project = projects.find((p) => p.slug === station.slug)
  if (project) return <Project key={project.slug} p={project} />
  if (station.id === 'skills') return <Skills go={go} />
  if (station.id === 'contact') return <Contact />
  if (station.id === 'experience')
    return (
      <>
        <h2>Experience</h2>
        {experience.map((j) => (
          <section key={j.org}>
            <h3>{j.org}</h3>
            <p className="meta">
              {j.role} · {j.period} · {j.place}
            </p>
            <p className="lead">{j.summary}</p>
            <ul>
              {j.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <ul className="chips">
              {j.stack.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
      </>
    )
  return (
    <>
      <h2>Awards and study</h2>
      {achievements.map((a) => (
        <section key={a.title + a.where}>
          <h3>{a.title}</h3>
          <p className="meta">{a.where}</p>
          <p>{a.note}</p>
          {a.href && (
            <p>
              <a className="btn" href={a.href}>
                Read the preprint
              </a>
            </p>
          )}
        </section>
      ))}
      {education.map((e) => (
        <section key={e.school}>
          <h3>{e.school}</h3>
          <p className="meta">
            {e.degree} · {e.period} · {e.place}
          </p>
          <p className="lead">{e.score}</p>
          <p>{e.detail}</p>
        </section>
      ))}
    </>
  )
}
