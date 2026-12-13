import { experience, facts, person, projects } from '../data/profile'
import { Body } from './Detail'

/** Experience and About me are read straight off the page, with nothing to open first. */
export function Experience() {
  return (
    <main className="sheet page">
      <div className="paper">
        <h1>Experience</h1>
        {experience.map((j) => (
          <section className="part" key={j.org}>
            <p className="tag">{j.period}</p>
            <h2>
              {j.role}, {j.org}
            </h2>
            <p className="place">{j.place}</p>
            <p className="lead">{j.summary}</p>
            <ul className="chips">
              {j.stack.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <details className="more">
              <summary>What I did</summary>
              <ul>
                {j.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
          </section>
        ))}
      </div>
    </main>
  )
}

export function About({ contact }: { contact: () => void }) {
  const numbers = [
    ['CGPA', facts.cgpa],
    ['LeetCode', facts.leetcode],
    ['Projects', projects.length],
  ].filter(([, v]) => v)
  return (
    <main className="sheet page">
      <div className="paper">
        <h1>About me</h1>
        <p className="lead">{person.about}</p>
        <div className="numbers">
          {numbers.map(([k, v]) => (
            <p key={k}>
              <strong>{v}</strong>
              {k}
            </p>
          ))}
        </div>
        {[
          ['education', 'Education'],
          ['skills', 'Skills'],
          ['honours', 'Awards'],
        ].map(([id, title]) => (
          <section className="part" key={id}>
            <h2>{title}</h2>
            <Body id={id} />
          </section>
        ))}
        <p className="actions">
          <button className="pill solid" onClick={contact}>
            Get in touch
          </button>
        </p>
      </div>
    </main>
  )
}
