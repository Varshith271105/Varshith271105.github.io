import { siCplusplus, siCss, siDocker, siFastapi, siFlask, siGit, siHtml5, siJavascript, siModelcontextprotocol, siMongodb, siMysql, siOpenjdk, siPostgresql, siPython, siPytorch, siQdrant, siReact, siSqlite, siTensorflow } from 'simple-icons'
import { achievements, builds, education, experience, facts, moreProjects, person, projects, skillGroups } from '../data/profile'

const colors = ['#7a4dff', '#ff5a2c', '#00d1c1', '#ffb000']

const icons: Record<string, { path: string; hex: string }> = {
  Python: siPython, PyTorch: siPytorch, TensorFlow: siTensorflow, FastAPI: siFastapi, Flask: siFlask, Qdrant: siQdrant,
  PostgreSQL: siPostgresql, MongoDB: siMongodb, MySQL: siMysql, SQLite: siSqlite, React: siReact, JavaScript: siJavascript,
  'HTML / CSS': siHtml5, 'MERN stack': siMongodb, Docker: siDocker, Git: siGit, 'C / C++': siCplusplus, Java: siOpenjdk,
  MCP: siModelcontextprotocol, 'DDP on A100 GPUs': siPytorch, CSS: siCss,
}

/** A brand mark where one exists, otherwise the first letters. */
function Tool({ name }: { name: string }) {
  const icon = icons[name]
  return (
    <li>
      {icon ? (
        <svg viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <b aria-hidden="true">{name.slice(0, 2)}</b>
      )}
      {name}
    </li>
  )
}

export function MoreProjects() {
  return (
    <details className="others">
      <summary>Show {moreProjects.length} more projects</summary>
      <ul>
        {moreProjects.map((p) => (
          <li key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <p className="meta">{p.stack}</p>
            <p className="links">
              <a className="pill" href={p.href}>
                Code
              </a>
              {p.live && (
                <a className="pill" href={p.live}>
                  {p.live.includes('youtu') ? 'Video demo' : 'Live site'}
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </details>
  )
}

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
      <div className="tools">
        {skillGroups.map((g) => (
          <section key={g.id}>
            <h3>{g.title}</h3>
            <ul>
              {g.skills.map((x) => (
                <Tool key={x.name} name={x.name} />
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h2>Awards and publication</h2>
      <ul className="awards">
        {achievements.map((a) => (
          <li key={a.title + a.where}>
            {a.image && (
              <a href={a.image} target="_blank" rel="noopener">
                <img src={a.image} alt={`Proof: ${a.title}, ${a.where}. Open full size.`} loading="lazy" />
              </a>
            )}
            <h3>{a.title}</h3>
            {a.href ? <a href={a.href}>{a.where}</a> : <span>{a.where}</span>}
            <p>{a.note}</p>
            {a.slide && (
              <p>
                <a className="pill" href={a.slide} target="_blank" rel="noopener">
                  See our technical approach
                </a>
              </p>
            )}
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
