import { achievements, builds, education, experience, facts, person, projects, skillGroups } from '../data/profile'

const colors = ['#7a4dff', '#ff5a2c', '#00d1c1', '#ffb000']

/** Experience and About me are read straight off the page, with nothing to open first. */
export function Experience() {
  return (
    <main className="page">
      <h1>Where I have worked</h1>
      {experience.map((j, i) => (
        <section className="job" key={j.org} style={{ '--c': colors[i % colors.length] } as React.CSSProperties}>
          <header>
            <p>
              {j.period} · {j.place}
            </p>
            <h2>{j.headline}</h2>
            <p>
              <strong>{j.role}</strong> at {j.org}
            </p>
          </header>
          <ul className="points">
            {j.highlights.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                {text}
              </li>
            ))}
          </ul>
          <details>
            <summary>Full details</summary>
            <ul>
              {j.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p>Built with {j.stack.join(', ')}.</p>
          </details>
        </section>
      ))}
    </main>
  )
}

export function About({ contact, open }: { contact: () => void; open: (slug: string) => void }) {
  const numbers = [
    [facts.cgpa, 'CGPA out of 10'],
    [facts.leetcode, 'LeetCode problems'],
    [projects.length, 'projects built'],
  ].filter(([v]) => v)
  return (
    <main className="page">
      <h1>Software engineer who builds AI products</h1>
      <p className="intro">{person.about}</p>
      <p className="actions">
        <button className="pill solid" onClick={contact}>
          Get in touch
        </button>
        <a className="pill" href={person.github}>
          GitHub
        </a>
        <a className="pill" href={person.linkedin}>
          LinkedIn
        </a>
      </p>
      <ul className="stats">
        {numbers.map(([v, k]) => (
          <li key={k}>
            <strong>{v}</strong>
            {k}
          </li>
        ))}
      </ul>

      <h2>What I build</h2>
      <div className="tiles">
        {builds.map((b, i) => (
          <section key={b.title} style={{ '--c': colors[i % colors.length] } as React.CSSProperties}>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
            <p className="proof">
              {projects
                .filter((p) => b.slugs.includes(p.slug))
                .map((p) => (
                  <button key={p.slug} onClick={() => open(p.slug)}>
                    See {p.name}
                  </button>
                ))}
            </p>
          </section>
        ))}
      </div>

      <h2>Tools I use</h2>
      <dl className="tools">
        {skillGroups.map((g) => (
          <div key={g.id}>
            <dt>{g.title}</dt>
            <dd>{g.skills.map((s) => s.name).join(' · ')}</dd>
          </div>
        ))}
      </dl>

      <h2>Awards and publication</h2>
      <ul className="rows">
        {achievements.map((a) => (
          <li key={a.title + a.where}>
            <strong>{a.title}</strong>
            {a.href ? <a href={a.href}>{a.where}</a> : <span>{a.where}</span>}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul className="rows">
        {education.map((e) => (
          <li key={e.school}>
            <strong>{e.school}</strong>
            <span>
              {e.degree} · {e.period} · {e.score}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}
