import { projects } from '../data/profile'

export type StationId = 'cvcraft' | 'nidhi' | 'med' | 'jewelry' | 'medical' | 'experience' | 'skills' | 'awards' | 'contact'

export type Station = { id: StationId; label: string; sign: string; color: string; line: string; slug?: string }

export const RADIUS = 12.5

export const stations: Station[] = [
  { id: 'cvcraft', label: 'CVCraft', sign: 'CVCRAFT', color: '#35e0ff', line: 'Resumes in, structured feedback out.', slug: 'cvcraft' },
  { id: 'nidhi', label: 'Nidhi', sign: 'NIDHI', color: '#ffb43a', line: 'A money app that never goes online.', slug: 'nidhi' },
  { id: 'med', label: 'Macro-Equi-Diff', sign: 'MED LAB', color: '#ff4fa3', line: 'Diffusion that closes molecular rings.', slug: 'macro-equi-diff' },
  { id: 'jewelry', label: 'Sketch to Jewelry', sign: 'ATELIER', color: '#ffd76a', line: 'A sketch goes in, gold comes out.', slug: 'sketch-to-jewelry' },
  { id: 'medical', label: 'Medical Imaging', sign: 'SCANNER', color: '#6ad0ff', line: 'Highlights the regions worth a look.', slug: 'medical-annotation' },
  { id: 'experience', label: 'Experience', sign: 'WORK', color: '#8b6cff', line: 'Aiden AI now. Drugparadigm before.' },
  { id: 'skills', label: 'Skills and GitHub', sign: 'TOOLBOX', color: '#4dffc3', line: 'Everything in the toolbox.' },
  { id: 'awards', label: 'Awards and study', sign: 'TROPHIES', color: '#ff7a59', line: 'Hackathons, a preprint, a 9.2 CGPA.' },
  { id: 'contact', label: 'Contact', sign: 'SAY HELLO', color: '#ff5ce1', line: 'Send a signal.' },
]

export const angleOf = (i: number) => (i / stations.length) * Math.PI * 2

export const projectOf = (s: Station) => projects.find((p) => p.slug === s.slug)

/** Where a search passage anchor lives in the lab. */
export function stationFor(anchor: string): StationId {
  const project = stations.find((s) => s.slug && anchor === `p-${s.slug}`)
  if (project) return project.id
  if (anchor.startsWith('e-')) return 'experience'
  if (anchor === 'skills' || anchor === 'now') return 'skills'
  if (anchor === 'education' || anchor === 'achievements') return 'awards'
  return 'contact'
}
