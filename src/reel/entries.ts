import { achievements, education, experience, facts, projects } from '../data/profile'
import { DRAWINGS } from './drawings'

export type Group = 'projects' | 'experience' | 'about'
export type Entry = { group: Group; tag: string; logo?: string; fit?: boolean; id: string; title: string; kind: string; year: string; color: string; ink: string; big?: string; note?: string; shot?: string }

const look: Record<string, [string, string]> = {
  cvcraft: ['#2b4bff', '#ffffff'],
  nidhi: ['#ffb000', '#1a1200'],
  'macro-equi-diff': ['#ff3d8b', '#ffffff'],
  'sketch-to-jewelry': ['#f1e3c2', '#231a05'],
  'medical-annotation': ['#00d1c1', '#00201d'],
}

// card look for each job; a job without one still gets a card
const jobs: Record<string, { color: string; ink: string; big: string; note: string }> = {
  'aiden-ai': { color: '#7a4dff', ink: '#ffffff', big: 'RAG + MCP', note: 'Retrieval pipelines and agent harnesses' },
  drugparadigm: { color: '#ff5a2c', ink: '#190500', big: '93%', note: 'Valid compound generation' },
}

export const MED_FIGURE = '/projects/med-architecture.svg'

export const entries: Entry[] = [
  ...projects.map((p, i) => ({ group: 'projects' as const, tag: `Project ${i + 1} of ${projects.length}`, logo: p.slug === 'nidhi' ? '/projects/nidhi-logo-still.svg' : undefined, fit: p.slug === 'macro-equi-diff', id: p.slug, title: p.name, kind: p.tag, year: p.period, color: look[p.slug]?.[0] ?? '#2c2668', ink: look[p.slug]?.[1] ?? '#ffffff', shot: p.slug === 'macro-equi-diff' ? MED_FIGURE : p.shots?.[0]?.src })),
  ...experience.map((j) => {
    const id = j.org.toLowerCase().replace(/\s+/g, '-')
    return { group: 'experience' as const, tag: 'Experience', id, title: j.org, kind: j.role, year: j.period, ...(jobs[id] ?? { color: '#2c2668', ink: '#ffffff', big: j.org, note: j.role }) }
  }),
  { group: 'about', tag: 'About me', id: 'skills', title: 'Skills', kind: 'Toolbox', year: '2023 – 2026', color: '#ffffff', ink: '#0b0b0c', big: 'Python', note: 'PyTorch, FastAPI, React, Qdrant and more' },
  { group: 'about', tag: 'About me', id: 'honours', title: 'Honours', kind: `${achievements.length} milestones`, year: '2024 – 2026', color: '#ffd400', ink: '#1b1600', big: facts.leetcode, note: 'LeetCode problems, hackathons, a preprint' },
  { group: 'about', tag: 'About me', id: 'education', title: 'Education', kind: 'B.Tech CSE', year: education.at(0)?.period ?? '', color: '#1b1b20', ink: '#ffffff', big: facts.cgpa, note: 'CGPA out of 10, KMIT Hyderabad' },
  { group: 'about', tag: 'About me', id: 'contact', title: 'Contact', kind: 'Say hello', year: 'Hyderabad', color: '#e8ff00', ink: '#0b0b0c', big: 'Hello.', note: 'Email, LinkedIn, GitHub' },
]

/** Paints an entry's cover: used on the spiral, in the list and on the detail page. */
function cover(e: Entry, image?: HTMLImageElement, logo?: HTMLImageElement) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 720
  const g = c.getContext('2d')!
  const font = (weight: number, size: number) => `${weight} ${size}px 'Archivo Variable', sans-serif`
  g.fillStyle = e.color
  g.fillRect(0, 0, 1024, 720)
  g.fillStyle = g.strokeStyle = e.ink

  // what kind of thing this is, on every card
  g.font = font(750, 36)
  const chip = g.measureText(e.tag).width + 48
  g.beginPath()
  g.roundRect(48, 36, chip, 62, 31)
  g.fill()
  g.fillStyle = e.color
  g.fillText(e.tag, 72, 79)
  g.fillStyle = e.ink

  if (logo?.naturalWidth) {
    // the app's own logo beside its home screen
    g.drawImage(logo, 48, 300, 530, (530 * 420) / 800)
    if (image?.naturalWidth) {
      g.save()
      g.beginPath()
      g.roundRect(610, 48, 350, 700, 30)
      g.clip()
      g.drawImage(image, 610, 48, 350, (350 * image.naturalHeight) / image.naturalWidth)
      g.restore()
    }
  } else if (image?.naturalWidth && e.fit) {
    // a figure is shown whole, on white
    g.fillStyle = '#fff'
    g.beginPath()
    g.roundRect(48, 205, 928, 440, 20)
    g.fill()
    const k = Math.min(896 / image.naturalWidth, 408 / image.naturalHeight)
    g.drawImage(image, 512 - (image.naturalWidth * k) / 2, 425 - (image.naturalHeight * k) / 2, image.naturalWidth * k, image.naturalHeight * k)
    g.fillStyle = e.ink
  } else if (image?.naturalWidth) {
    // screenshot set into the card
    const wide = image.naturalWidth > image.naturalHeight
    const w = wide ? 880 : 270
    const h = (w * image.naturalHeight) / image.naturalWidth
    g.save()
    g.beginPath()
    g.roundRect((1024 - w) / 2, 215, w, 540, 24)
    g.clip()
    g.drawImage(image, (1024 - w) / 2, 215, w, h)
    g.restore()
  } else if (DRAWINGS[e.id]) {
    g.save()
    g.translate(282, 200)
    g.scale(1.15, 1.15)
    g.lineWidth = 6
    g.lineCap = g.lineJoin = 'round'
    DRAWINGS[e.id].forEach((d) => g.stroke(new Path2D(d)))
    g.restore()
  } else {
    let size = 340
    g.font = font(900, size)
    while (g.measureText(e.big ?? e.title).width > 900) g.font = font(900, (size -= 10))
    g.fillText(e.big ?? e.title, 56, 480)
    g.font = font(500, 40)
    g.fillText(e.note ?? '', 60, 580)
  }

  const title = e.title.replace('Macro-Equi-Diff (MED)', 'Macro-Equi-Diff')
  let size = 68
  g.font = font(850, size)
  while (g.measureText(title).width > (logo ? 520 : 920)) g.font = font(850, (size -= 2))
  g.fillText(title, 52, 180)
  g.font = font(500, 30)
  g.textAlign = 'right'
  g.fillText(e.year, 976, 682)
  return c
}

const load = (src?: string) =>
  new Promise<HTMLImageElement | undefined>((done) => {
    if (!src) return done(undefined)
    const img = new Image()
    img.onload = img.onerror = () => done(img)
    img.src = src
  })

export async function paintCovers() {
  await document.fonts.load("900 100px 'Archivo Variable'").catch(() => undefined)
  return Promise.all(
    entries.map(
      (e) =>
        new Promise<HTMLCanvasElement>((done) => {
          Promise.all([load(e.shot), load(e.logo)]).then(([shot, logo]) => done(cover(e, shot, logo)))
        }),
    ),
  )
}
