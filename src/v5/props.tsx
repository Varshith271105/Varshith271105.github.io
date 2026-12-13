// The object that stands at each station. All geometry is built in code.
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { experience } from '../data/profile'
import { card, keycap, shot } from './textures'
import type { StationId } from './stations'

export const neon = (hex: string, power = 2.2) => new THREE.Color(hex).multiplyScalar(power)

type V = [number, number, number]

export function Box({ size, at, color, r = 0.08, metal = 0.3, rough = 0.45, rot }: { size: V; at?: V; color: string; r?: number; metal?: number; rough?: number; rot?: V }) {
  const [w, h, d] = size
  const geo = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), [w, h, d, r])
  return (
    <mesh geometry={geo} position={at} rotation={rot}>
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} />
    </mesh>
  )
}

export function Light({ size, at, color, rot }: { size: V; at?: V; color: string; rot?: V }) {
  return (
    <mesh position={at} rotation={rot}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={neon(color)} toneMapped={false} />
    </mesh>
  )
}

function Screen({ map, size, at, rot }: { map: THREE.Texture; size: [number, number]; at?: V; rot?: V }) {
  return (
    <mesh position={at} rotation={rot}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} color="#cfcfd8" toneMapped={false} />
    </mesh>
  )
}

/** Runs `move` every frame on a group, unless motion is reduced. */
function Anim({ move, still, children }: { move: (g: THREE.Group, t: number) => void; still: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (ref.current && !still) move(ref.current, clock.elapsedTime)
  })
  return <group ref={ref}>{children}</group>
}

const DARK = '#1b1745'
const MID = '#2c2668'

function CvCraft({ still }: { still: boolean }) {
  return (
    <group>
      <Box size={[1.6, 0.3, 1]} at={[0, 0.15, 0]} color={MID} />
      <Box size={[0.25, 1, 0.2]} at={[0, 0.7, -0.1]} color={DARK} />
      <Box size={[4.1, 2.55, 0.18]} at={[0, 2.3, 0]} color={DARK} metal={0.7} />
      <Screen map={shot('/projects/cvcraft-dashboard.png')} size={[3.9, 2.3]} at={[0, 2.3, 0.1]} />
      <Light size={[4.1, 0.05, 0.05]} at={[0, 0.99, 0.08]} color="#35e0ff" />
      {[-1, 1].map((s) => (
        <Anim key={s} still={still} move={(g, t) => (g.position.y = Math.sin(t * 1.3 + s) * 0.15)}>
          <Screen map={card(s < 0 ? 'Resume' : 'Score', s < 0 ? ['Skills', 'Projects', 'Experience'] : ['ATS check', 'Job match', 'Feedback'], '#35e0ff')} size={[0.9, 1.15]} at={[s * 2.65, 1.7, 0.7]} rot={[0, -s * 0.45, s * 0.06]} />
        </Anim>
      ))}
    </group>
  )
}

function Nidhi({ still }: { still: boolean }) {
  const screen = useRef<THREE.MeshBasicMaterial>(null)
  const coins = useRef<THREE.Group>(null)
  const list = ['/projects/nidhi-daily.jpg', '/projects/nidhi-stats-pie.jpg', '/projects/nidhi-jar-road.jpg']
  useFrame(({ clock }) => {
    if (still) return
    const m = screen.current
    const next = shot(list[Math.floor(clock.elapsedTime / 3) % list.length])
    if (m && m.map !== next) m.map = next
    coins.current?.children.forEach((c, i) => {
      const u = (clock.elapsedTime * 0.45 + i / 4) % 1
      c.position.y = 3 - u * u * 2.2
      c.rotation.x = u * 8
    })
  })
  return (
    <group>
      <group position={[-0.7, 2.05, 0]} rotation={[0, 0.18, 0]}>
        <Box size={[1.85, 3.75, 0.22]} color={DARK} r={0.1} metal={0.8} rough={0.3} />
        <mesh position={[0, 0, 0.12]}>
          <planeGeometry args={[1.68, 3.55]} />
          <meshBasicMaterial ref={screen} map={shot(list[0])} color="#cfcfd8" toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[1.35, 0.75, 0.4]}>
        <cylinderGeometry args={[0.65, 0.65, 1.3, 32, 1, true]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.22} roughness={0.05} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[1.35 + ((i % 3) - 1) * 0.12, 0.18 + i * 0.09, 0.4 + ((i % 2) - 0.5) * 0.15]}>
          <cylinderGeometry args={[0.4, 0.4, 0.08, 24]} />
          <meshStandardMaterial color="#ffc53d" metalness={1} roughness={0.25} />
        </mesh>
      ))}
      <group ref={coins} position={[1.35, 0, 0.4]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 2 + i * 0.3, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.06, 24]} />
            <meshStandardMaterial color="#ffc53d" metalness={1} roughness={0.2} emissive="#6b4300" />
          </mesh>
        ))}
      </group>
    </group>
  )
}


export function Rod({ a, b, color, r = 0.03 }: { a: V; b: V; color: THREE.Color | string; r?: number }) {
  const { mid, quat, len } = useMemo(() => {
    const from = new THREE.Vector3(...a)
    const dir = new THREE.Vector3(...b).sub(from)
    return { mid: from.clone().addScaledVector(dir, 0.5), len: dir.length(), quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()) }
  }, [a, b])
  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 10]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

const atoms: V[] = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return [Math.cos(a) * (1.05 + (i % 2) * 0.14), Math.sin(a) * (1.05 + (i % 2) * 0.14), Math.sin(a * 3) * 0.28]
})
const branches: [number, V][] = [
  [1, [1.75, 0.8, 0.2]],
  [6, [-1.5, 1.45, -0.2]],
  [11, [-0.9, -1.75, 0.3]],
]

function Med({ still }: { still: boolean }) {
  const tint = ['#ff4fa3', '#e9e6ff', '#35e0ff', '#e9e6ff']
  return (
    <group>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.9, 2.05, 0.5, 48]} />
        <meshStandardMaterial color={MID} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.53, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.7, 0.04, 8, 64]} />
        <meshBasicMaterial color={neon('#ff4fa3')} toneMapped={false} />
      </mesh>
      <group position={[0, 2.5, 0]}>
        <Anim still={still} move={(g, t) => g.rotation.set(Math.sin(t * 0.5) * 0.25, t * 0.45, 0)}>
          {atoms.map((p, i) => (
            <group key={i}>
              <mesh position={p}>
                <sphereGeometry args={[0.17, 24, 24]} />
                <meshStandardMaterial color={tint[i % 4]} emissive={tint[i % 4]} emissiveIntensity={i % 2 ? 0.15 : 0.9} roughness={0.2} metalness={0.3} />
              </mesh>
              <Rod a={p} b={atoms[(i + 1) % atoms.length]} color="#8f86c9" r={0.04} />
            </group>
          ))}
          {branches.map(([i, p]) => (
            <group key={i}>
              <Rod a={atoms[i]} b={p} color="#8f86c9" r={0.04} />
              <mesh position={p}>
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshStandardMaterial color="#9dff6a" emissive="#4bbf20" roughness={0.2} />
              </mesh>
            </group>
          ))}
        </Anim>
      </group>
    </group>
  )
}

function Jewelry({ still }: { still: boolean }) {
  return (
    <group>
      {[[1.3, 0.5, 0.25], [1, 0.7, 0.8]].map(([r, h, y]) => (
        <mesh key={y} position={[0.6, y, 0]}>
          <cylinderGeometry args={[r, r, h, 48]} />
          <meshStandardMaterial color={MID} metalness={0.5} roughness={0.35} />
        </mesh>
      ))}
      <group position={[0.6, 2.15, 0]}>
        <Anim still={still} move={(g, t) => (g.rotation.y = t * 0.7)}>
          <mesh rotation={[0.25, 0, 0]}>
            <torusGeometry args={[0.75, 0.13, 24, 96]} />
            <meshStandardMaterial color="#ffcb52" metalness={1} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.98, 0.24]}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#7fd9ff" emissiveIntensity={0.7} metalness={0.4} roughness={0.02} flatShading />
          </mesh>
        </Anim>
      </group>
      <group position={[-1.75, 1.75, 0.3]} rotation={[0, 0.5, 0]}>
        <Box size={[1.45, 1.8, 0.1]} color={DARK} />
        <Screen map={card('Sketch', ['Pix2Pix GAN', 'TensorFlow'], '#ffd76a')} size={[1.3, 1.65]} at={[0, 0, 0.06]} />
        <Box size={[0.1, 1.2, 0.1]} at={[-0.45, -1.25, -0.15]} color={MID} />
        <Box size={[0.1, 1.2, 0.1]} at={[0.45, -1.25, -0.15]} color={MID} />
      </group>
    </group>
  )
}

function Medical({ still }: { still: boolean }) {
  return (
    <group>
      <mesh position={[0, 1.9, -0.4]}>
        <torusGeometry args={[1.55, 0.45, 28, 72]} />
        <meshStandardMaterial color="#dcd9f7" metalness={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.9, 0.02]}>
        <torusGeometry args={[1.12, 0.035, 8, 72]} />
        <meshBasicMaterial color={neon('#6ad0ff')} toneMapped={false} />
      </mesh>
      <Box size={[1.6, 0.6, 0.9]} at={[0, 0.3, -0.4]} color={MID} />
      <Box size={[1, 0.18, 2.6]} at={[0, 1.15, 0.4]} color={DARK} />
      <Box size={[0.3, 0.8, 0.3]} at={[0, 0.65, 1.3]} color={MID} />
      <mesh position={[0, 1.5, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.24, 1.1, 8, 20]} />
        <meshStandardMaterial color="#8b6cff" roughness={0.6} />
      </mesh>
      <Anim still={still} move={(g, t) => (g.position.z = Math.sin(t * 1.1) * 0.9 + 0.4)}>
        <mesh position={[0, 1.55, 0]}>
          <planeGeometry args={[1.5, 1.2]} />
          <meshBasicMaterial color={neon('#6ad0ff', 1.4)} transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
      </Anim>
    </group>
  )
}

// one tower per recent job, newest on the left
const TOWERS = [
  { x: -1.1, h: 3.6, color: '#8b6cff' },
  { x: 1.1, h: 2.9, color: '#ff4fa3' },
]

function Experience({ still }: { still: boolean }) {
  const leds = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (still) return
    leds.current?.children.forEach((l, i) => (l.visible = Math.sin(clock.elapsedTime * 3 + i * 1.9) > -0.3))
  })
  return (
    <group>
      {TOWERS.map((t, n) => (
        <group key={t.x} position={[t.x, 0, 0]}>
          <Box size={[1.7, t.h, 1.1]} at={[0, t.h / 2, 0]} color={DARK} metal={0.7} />
          {Array.from({ length: Math.floor(t.h / 0.45) - 3 }, (_, i) => (
            <Box key={i} size={[1.45, 0.26, 0.06]} at={[0, 0.35 + i * 0.42, 0.56]} color={MID} />
          ))}
          {experience[n] && (
            <mesh position={[0, t.h - 0.55, 0.57]}>
              <planeGeometry args={[1.45, 0.75]} />
              <meshBasicMaterial map={keycap(experience[n].org, t.color)} toneMapped={false} color="#d8d8e0" />
            </mesh>
          )}
          <Light size={[1.7, 0.06, 1.1]} at={[0, t.h + 0.02, 0]} color={t.color} />
        </group>
      ))}
      <group ref={leds}>
        {Array.from({ length: 10 }, (_, i) => (
          <Light key={i} size={[0.09, 0.09, 0.03]} at={[(i < 5 ? -1.1 : 1.1) + 0.55, 0.35 + (i % 5) * 0.42, 0.6]} color={i % 3 ? '#4dffc3' : '#ffb43a'} />
        ))}
      </group>
    </group>
  )
}

const keys = [
  ['Python', 'PyTorch', 'RAG', 'MCP'],
  ['FastAPI', 'Flask', 'React', 'Docker'],
  ['Qdrant', 'MongoDB', 'Java', 'C++'],
]

function Skills({ still }: { still: boolean }) {
  const board = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (still) return
    board.current?.children.forEach((k, i) => {
      if (i) k.position.y = Math.max(0, Math.sin(clock.elapsedTime * 2.2 - i * 0.7)) ** 8 * -0.16
    })
  })
  const colors = ['#4dffc3', '#35e0ff', '#ffb43a', '#ff4fa3']
  return (
    <group position={[0, 1.7, 0]} rotation={[0.95, 0, 0]}>
      <group ref={board}>
        <Box size={[4.3, 0.3, 3.3]} at={[0, -0.3, 0]} color={DARK} metal={0.7} />
        {keys.flatMap((row, r) =>
          row.map((k, c) => (
            <group key={k}>
              <group position={[(c - 1.5) * 1.02, 0, (r - 1) * 1.02]}>
                <Box size={[0.9, 0.45, 0.9]} color={colors[(r + c) % 4]} r={0.14} />
                <mesh position={[0, 0.231, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.7, 0.7]} />
                  <meshBasicMaterial map={keycap(k, colors[(r + c) % 4])} color="#d0d0d8" toneMapped={false} />
                </mesh>
              </group>
            </group>
          )),
        )}
      </group>
    </group>
  )
}

function Trophy({ at, color, s = 1 }: { at: V; color: string; s?: number }) {
  const profile = useMemo(() => [[0, 0], [0.34, 0], [0.34, 0.1], [0.09, 0.17], [0.07, 0.5], [0.3, 0.65], [0.42, 1.15], [0.37, 1.15], [0, 0.75]].map(([x, y]) => new THREE.Vector2(x, y)), [])
  return (
    <mesh position={at} scale={s}>
      <latheGeometry args={[profile, 40]} />
      <meshStandardMaterial color={color} metalness={1} roughness={0.2} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Awards({ still }: { still: boolean }) {
  return (
    <group>
      <Box size={[1.4, 1.5, 1.1]} at={[0, 0.75, 0]} color={MID} />
      <Box size={[1.4, 1.05, 1.1]} at={[-1.45, 0.52, 0]} color={DARK} />
      <Box size={[1.4, 0.7, 1.1]} at={[1.45, 0.35, 0]} color={DARK} />
      <Light size={[1.4, 0.05, 0.05]} at={[0, 1.5, 0.56]} color="#ff7a59" />
      <Trophy at={[0, 1.5, 0]} color="#ffcb52" s={1.25} />
      <Trophy at={[-1.45, 1.05, 0]} color="#d8dcec" />
      <Trophy at={[1.45, 0.7, 0]} color="#d9925a" />
      <Anim still={still} move={(g, t) => (g.position.y = Math.sin(t * 1.2) * 0.12)}>
        <group position={[0, 3.75, 0]} rotation={[0.2, 0.5, 0]}>
          <Box size={[1.5, 0.1, 1.5]} color="#120d2e" r={0.03} />
          <Box size={[0.8, 0.35, 0.8]} at={[0, -0.22, 0]} color="#120d2e" />
          <Light size={[0.05, 0.6, 0.05]} at={[0.7, -0.3, 0.5]} color="#ffb43a" />
        </group>
      </Anim>
    </group>
  )
}

function Contact({ still }: { still: boolean }) {
  const waves = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    waves.current?.children.forEach((w, i) => {
      const u = still ? (i + 1) / 4 : (clock.elapsedTime * 0.5 + i / 3) % 1
      w.scale.setScalar(0.3 + u * 1.8)
      w.position.z = 0.2 + u * 1.4
      ;((w as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 1 - u
    })
  })
  const dish = useMemo(() => Array.from({ length: 12 }, (_, i) => new THREE.Vector2((i / 11) * 1.5, (i / 11) ** 2 * 0.6)), [])
  return (
    <group>
      <Box size={[1.3, 0.3, 1.3]} at={[0, 0.15, 0]} color={MID} />
      <mesh position={[0, 0.9, -0.2]}>
        <cylinderGeometry args={[0.14, 0.24, 1.5, 16]} />
        <meshStandardMaterial color={DARK} metalness={0.7} />
      </mesh>
      <group position={[0, 2.25, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <latheGeometry args={[dish, 48]} />
          <meshStandardMaterial color="#e4e0ff" metalness={0.6} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.85]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshBasicMaterial color={neon('#ff5ce1')} toneMapped={false} />
        </mesh>
        <Rod a={[0, 0, 0]} b={[0, 0, 0.85]} color="#8f86c9" />
        <group ref={waves}>
          {[0, 1, 2].map((i) => (
            <mesh key={i}>
              <torusGeometry args={[0.6, 0.02, 8, 64]} />
              <meshBasicMaterial color={neon('#ff5ce1', 1.8)} transparent toneMapped={false} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

export const PROPS: Record<StationId, (p: { still: boolean }) => ReactNode> = {
  cvcraft: CvCraft,
  nidhi: Nidhi,
  med: Med,
  jewelry: Jewelry,
  medical: Medical,
  experience: Experience,
  skills: Skills,
  awards: Awards,
  contact: Contact,
}
