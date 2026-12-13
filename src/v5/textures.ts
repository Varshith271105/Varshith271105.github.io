import * as THREE from 'three'

const cache = new Map<string, THREE.Texture>()
export const images = new Map<string, HTMLImageElement>()

export const SHOTS = [
  '/projects/cvcraft-dashboard.png',
  '/projects/cvcraft-enhance-cv.png',
  '/projects/nidhi-daily.jpg',
  '/projects/nidhi-stats-pie.jpg',
  '/projects/nidhi-jar-road.jpg',
]

function paint(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  let t = cache.get(key)
  if (!t) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    draw(c.getContext('2d')!)
    t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    cache.set(key, t)
  }
  return t
}

const font = (size: number) => `800 ${size}px 'Bricolage Grotesque Variable', sans-serif`

/** Neon lettering on a transparent ground. */
export const sign = (text: string, color: string) =>
  paint(`sign-${text}`, 1024, 256, (g) => {
    let size = 150
    g.font = font(size)
    while (g.measureText(text).width > 920) g.font = font((size -= 6))
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.shadowColor = color
    g.shadowBlur = 36
    g.fillStyle = color
    g.fillText(text, 512, 132)
    g.shadowBlur = 8
    g.fillStyle = '#fff'
    g.fillText(text, 512, 132)
  })

export const glow = () =>
  paint('glow', 256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    r.addColorStop(0, 'rgba(255,255,255,0.9)')
    r.addColorStop(0.45, 'rgba(255,255,255,0.25)')
    r.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 256, 256)
  })

export const card = (title: string, lines: string[], color: string) =>
  paint(`card-${title}`, 512, 640, (g) => {
    g.fillStyle = '#f4f2ff'
    g.fillRect(0, 0, 512, 640)
    g.fillStyle = color
    g.fillRect(0, 0, 512, 18)
    g.fillStyle = '#17123a'
    g.font = font(58)
    g.fillText(title, 36, 100)
    g.font = font(34)
    lines.forEach((l, i) => g.fillText(l, 36, 180 + i * 64))
    g.fillStyle = '#c9c4ee'
    for (let y = 200 + lines.length * 64; y < 600; y += 40) g.fillRect(36, y, 300 + ((y * 7) % 140), 14)
  })

export const keycap = (text: string, color: string) =>
  paint(`key-${text}`, 256, 256, (g) => {
    g.fillStyle = color
    g.fillRect(0, 0, 256, 256)
    g.fillStyle = '#120d2e'
    let size = 68
    g.font = font(size)
    while (g.measureText(text).width > 220) g.font = font((size -= 4))
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text, 128, 132)
  })

export const face = (color: string) =>
  paint('face', 256, 128, (g) => {
    g.fillStyle = '#0a0820'
    g.fillRect(0, 0, 256, 128)
    g.fillStyle = color
    g.shadowColor = color
    g.shadowBlur = 20
    for (const x of [76, 180]) {
      g.beginPath()
      g.roundRect(x - 20, 36, 40, 56, 20)
      g.fill()
    }
  })

export function shot(src: string) {
  let t = cache.get(src)
  if (!t) {
    t = new THREE.Texture(images.get(src))
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    t.needsUpdate = true
    cache.set(src, t)
  }
  return t
}
