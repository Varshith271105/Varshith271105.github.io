import { siCplusplus, siCss, siDocker, siFastapi, siFlask, siGit, siHtml5, siJavascript, siModelcontextprotocol, siMongodb, siMysql, siOpenjdk, siPostgresql, siPython, siPytorch, siQdrant, siReact, siSqlite, siTensorflow } from 'simple-icons'
import { achievements, education, experience, facts, moreProjects, person, skillGroups } from '../data/profile'
import { Body } from './Detail'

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
      <h1>Where I have put AI to work</h1>
      {experience.map((j, i) => (
        <section className="job" key={j.org} style={{ '--c': colors[i % colors.length] } as React.CSSProperties}>
          <header>
            <p className="when">
              {j.period.includes('Present') && <b>Now</b>}
              {j.period}
            </p>
            <h2>{j.headline}</h2>
            <p>
              {j.role} · {j.org} · {j.place}
            </p>
          </header>
          <div className="body">
            {/* a light runs along the steps, in the order the data takes */}
            <ol className="flow" aria-label="How the system works">
              {j.flow.map((x, n) => (
                <li key={x} style={{ animationDelay: `${n * 0.6}s`, animationDuration: `${j.flow.length * 0.6}s` }}>
                  {x}
                </li>
              ))}
            </ol>
            <ul className="points">
              {j.highlights.map(([big, text]) => (
                <li key={big}>
                  <strong>{big}</strong>
                  {text}
                </li>
              ))}
            </ul>
            <details>
              <summary>The full story</summary>
              <ul>
                {j.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p>Built with {j.stack.join(', ')}.</p>
            </details>
          </div>
        </section>
      ))}
    </main>
  )
}

export function About() {
  const numbers = [
    [facts.cgpa, 'CGPA out of 10'],
    [facts.leetcode, 'LeetCode problems'],
    [facts.mentored, 'students mentored'],
  ].filter(([v]) => v)
  return (
    <main className="page">
      <h1>I take AI from a model to a product</h1>
      <p className="intro">{person.about}</p>
      <p className="actions">
        <button className="pill solid" onClick={() => document.getElementById('say-hello')?.scrollIntoView({ behavior: 'smooth' })}>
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

      <h2>Tools I use</h2>
      <div className="tools">
        {skillGroups.map((g, i) => (
          <section key={g.id}>
            <h3>{g.title}</h3>
            {/* the list is drawn twice so the loop has no seam; the copy is decoration */}
            <div className="belt" style={{ '--secs': `${g.skills.length * 4}s`, '--way': i % 2 ? 'reverse' : 'normal' } as React.CSSProperties}>
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy || undefined}>
                  {g.skills.map((x) => (
                    <Tool key={x.name} name={x.name} />
                  ))}
                </ul>
              ))}
            </div>
          </section>
        ))}
      </div>

      <h2>Awards and publication</h2>
      <ul className="awards">
        {achievements.filter((a) => a.image).map((a) => (
          <li key={a.title + a.where}>
            <a href={a.image} target="_blank" rel="noopener">
              <img src={a.image} alt={`Proof: ${a.title}, ${a.where}. Open full size.`} loading="lazy" />
            </a>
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
      <ul className="rows">
        {achievements.filter((a) => !a.image).map((a) => (
          <li key={a.title + a.where}>
            <strong>{a.title}</strong>
            <span>
              {a.href ? <a href={a.href}>{a.where}</a> : a.where} · {a.note}
            </span>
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

      <section className="sheet contact" id="say-hello">
        <h2>Say hello</h2>
        <Body id="contact" />
      </section>
    </main>
  )
}
