/* eslint-disable react-hooks/immutability -- three.js objects and the shared camera rig are mutated every frame by design */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { PROPS, Rod, neon } from './props'
import { RADIUS, angleOf, stations, type StationId } from './stations'
import { face, glow, sign, sky } from './textures'

export type Rig = { orbit: number; lift: number; dragged: number }

type Props = {
  active: StationId | null
  rig: RefObject<Rig>
  labels: RefObject<Map<string, HTMLElement>>
  onPick: (id: StationId) => void
  reduced: boolean
}

const spot = (angle: number, radius: number, y = 0) => new THREE.Vector3(Math.sin(angle) * radius, y, Math.cos(angle) * radius)

/** Bloom, so everything neon actually glows. */
function Effects() {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const fx = useMemo(() => {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 })
    const composer = new EffectComposer(gl, target)
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.62, 0.55, 1.05))
    composer.addPass(new OutputPass())
    return composer
  }, [gl, scene, camera])
  useEffect(() => {
    fx.setPixelRatio(gl.getPixelRatio())
    fx.setSize(size.width, size.height)
  }, [fx, gl, size])
  useFrame(() => fx.render(), 1)
  return null
}

function Studio() {
  const gl = useThree((s) => s.gl)
  const get = useThree((s) => s.get)
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    const { scene } = get()
    scene.environment = env
    scene.environmentIntensity = 0.35
    return () => {
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, get])
  return (
    <>
      <primitive object={sky()} attach="background" />
      <fog attach="fog" args={['#0a0822', 34, 74]} />
      <hemisphereLight args={['#b9b0ff', '#1a0f33', 0.9]} />
      <directionalLight position={[6, 14, 8]} intensity={1.5} color="#fff1e0" />
      <directionalLight position={[-10, 5, -8]} intensity={1.1} color="#7a5cff" />
    </>
  )
}

function Floor({ reflect }: { reflect: boolean }) {
  const mirror = useMemo(() => {
    const m = new Reflector(new THREE.CircleGeometry(19, 96), { textureWidth: 1024, textureHeight: 1024, color: 0x6a62a8 })
    m.rotation.x = -Math.PI / 2
    m.position.y = -0.06
    return m
  }, [])
  const stars = useMemo(() => {
    const p = new Float32Array(900 * 3)
    for (let i = 0; i < 900; i++) {
      // scattered on a shell, from a fixed sequence so the sky never changes
      const a = i * 2.39996
      const y = ((i * 0.6180339) % 1) * 0.9 - 0.15
      const r = 45 + ((i * 0.4142) % 1) * 15
      p.set([Math.cos(a) * r * Math.sqrt(1 - y * y), y * r, Math.sin(a) * r * Math.sqrt(1 - y * y)], i * 3)
    }
    return p
  }, [])
  return (
    <>
      <primitive object={mirror} visible={reflect} />
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[19, 96]} />
        <meshStandardMaterial color="#121033" transparent opacity={0.8} roughness={0.4} metalness={0.2} />
      </mesh>
      {[4.2, 8.4, 17, 18.9].map((r, i) => (
        <mesh key={r} rotation-x={-Math.PI / 2} position-y={0.01}>
          <ringGeometry args={[r, r + (i === 3 ? 0.14 : 0.035), 128]} />
          <meshBasicMaterial color={neon(i === 3 ? '#8b6cff' : '#4a3fb0', i === 3 ? 2 : 1)} toneMapped={false} />
        </mesh>
      ))}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#cfc8ff" size={0.16} fog={false} transparent opacity={0.75} />
      </points>
    </>
  )
}

const one = new THREE.Vector3()

/** The centre piece: a slowly turning core that every station is cabled to. */
function Core({ reduced, quiet }: { reduced: boolean; quiet: boolean }) {
  const all = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const rings = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced) return
    const t = clock.elapsedTime
    if (all.current) all.current.scale.lerp(one.setScalar(quiet ? 0.55 : 1), 0.06)
    shell.current?.rotation.set(t * 0.2, t * 0.3, 0)
    rings.current?.children.forEach((r, i) => r.rotation.set(t * (0.3 + i * 0.12), t * 0.2 * (i + 1), i))
  })
  return (
    <group ref={all}>
      <mesh position-y={0.4}>
        <cylinderGeometry args={[2.4, 2.8, 0.8, 8]} />
        <meshStandardMaterial color="#221d59" metalness={0.7} roughness={0.3} />
      </mesh>
      <group position-y={3.3}>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial color="#c9b8ff" emissive="#7a4dff" emissiveIntensity={1.5} flatShading roughness={0.2} />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial color={neon('#35e0ff', 1.3)} wireframe toneMapped={false} />
        </mesh>
        <group ref={rings}>
          {['#ff4fa3', '#ffb43a', '#35e0ff'].map((c, i) => (
            <mesh key={c}>
              <torusGeometry args={[1.85 + i * 0.28, 0.025, 8, 100]} />
              <meshBasicMaterial color={neon(c)} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

/** Glowing cable from the core to a station, with a packet running along it. */
function Cable({ angle, color, hot, reduced }: { angle: number; color: string; hot: boolean; reduced: boolean }) {
  const packet = useRef<THREE.Mesh>(null)
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3([spot(angle, 2.6, 0.1), spot(angle + 0.16, 5.6, 0.06), spot(angle - 0.08, 8.2, 0.06), spot(angle, RADIUS - 2.4, 0.1)]),
    [angle],
  )
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 80, 0.05, 8), [curve])
  useFrame(({ clock }) => {
    if (packet.current) packet.current.position.copy(curve.getPointAt(reduced ? 0.6 : (clock.elapsedTime * (hot ? 0.7 : 0.18) + angle) % 1))
  })
  return (
    <>
      <mesh geometry={tube}>
        <meshBasicMaterial color={neon(color, hot ? 2.4 : 0.7)} toneMapped={false} />
      </mesh>
      <mesh ref={packet}>
        <sphereGeometry args={[hot ? 0.22 : 0.14, 16, 16]} />
        <meshBasicMaterial color={neon(color, 3)} toneMapped={false} />
      </mesh>
    </>
  )
}

/** The guide: a small hovering agent that flies to whatever you pick. */
function Agent({ active, reduced, labels, rig }: { active: StationId | null; reduced: boolean; labels: Props['labels']; rig: Props['rig'] }) {
  const body = useRef<THREE.Group>(null)
  const at = useRef({ angle: 0.3, radius: 5.5 })
  const p = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock, camera, size }, dt) => {
    const g = body.current
    if (!g) return
    const i = stations.findIndex((s) => s.id === active)
    // beside the station, a little toward the camera
    const goal = i < 0 ? { angle: rig.current!.orbit - 0.45, radius: 8.5 } : { angle: angleOf(i) - Math.atan(2.1 / (RADIUS + 1.4)), radius: RADIUS + 1.4 }
    const k = reduced ? 1 : 1 - Math.exp(-dt * 2.6)
    const turn = Math.atan2(Math.sin(goal.angle - at.current.angle), Math.cos(goal.angle - at.current.angle))
    at.current.angle += turn * k
    at.current.radius += (goal.radius - at.current.radius) * k
    g.position.copy(spot(at.current.angle, at.current.radius, 1.55 + (reduced ? 0 : Math.sin(clock.elapsedTime * 2.4) * 0.12)))
    g.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z)
    g.rotation.z = -turn * 0.25
    const bubble = labels.current?.get('agent')
    if (bubble) {
      p.copy(g.position)
      p.y += 0.95
      p.project(camera)
      const free = i >= 0 && size.width >= 900 ? size.width - Math.min(560, size.width * 0.46) : size.width
      const x = Math.max(128, Math.min(free - 128, ((p.x + 1) / 2) * size.width))
      bubble.style.transform = `translate(-50%,-100%) translate(${x}px, ${((1 - p.y) / 2) * size.height}px)`
    }
  })
  return (
    <group ref={body} scale={0.72}>
      <mesh>
        <sphereGeometry args={[0.6, 40, 40]} />
        <meshStandardMaterial color="#f2f0ff" metalness={0.3} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.04, 0.53]}>
        <planeGeometry args={[0.68, 0.36]} />
        <meshBasicMaterial map={face('#35e0ff')} color={neon('#ffffff', 1.3)} toneMapped={false} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.66, 0, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.2, 0.2, 0.14, 24]} />
          <meshStandardMaterial color="#8b6cff" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      <Rod a={[0, 0.55, 0]} b={[0, 0.95, 0]} color="#b9b0ff" />
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={neon('#ff4fa3', 3)} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.75, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.34, 0.05, 10, 48]} />
        <meshBasicMaterial color={neon('#35e0ff')} toneMapped={false} />
      </mesh>
    </group>
  )
}

/** Camera moves in angle, radius and height, so it swings round the lab and never cuts through the core. */
function CameraRig({ active, rig, labels, reduced }: Omit<Props, 'onPick'>) {
  const cam = useRef({ angle: -1.4, radius: 58, y: 40, tr: 0, ty: 1, ox: 0, oy: 0 })
  const p = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size, scene }, dt) => {
    const c = cam.current
    const state = rig.current!
    const i = stations.findIndex((s) => s.id === active)
    const narrow = size.width < 900
    const open = i >= 0
    const panel = open && !narrow ? Math.min(560, size.width * 0.46) : 0
    const free = (size.width - panel) / (size.height * (open && narrow ? 0.45 : 1))
    const fit = Math.max(1, (open ? 1.05 : 1.55) / free) * (open && narrow ? 1.35 : 1)
    if (!open && !reduced && !state.dragged) state.orbit += dt * 0.045
    const portrait = narrow && size.height > size.width
    const fov = portrait ? 52 : 38
    ;(camera as THREE.PerspectiveCamera).fov = fov // applied by setViewOffset below
    const tan = Math.tan((fov * Math.PI) / 360)
    const near = Math.max(12, (4.2 * size.height) / (tan * size.width)) // one station across the screen
    let goal
    if (open) {
      goal = portrait
        ? { angle: angleOf(i), radius: RADIUS + near * 0.93, y: 1.9 + near * 0.24, tr: RADIUS, ty: 2.3, ox: 0, oy: size.height * 0.29 }
        : { angle: angleOf(i), radius: RADIUS + 10 * fit, y: 4.4 + 1.4 * (fit - 1), tr: RADIUS, ty: 1.9, ox: panel / 2, oy: narrow ? size.height * 0.25 : 0 }
    } else {
      // the whole disc, inside whatever the text and the dock leave free
      const box = (q: string) => document.querySelector(q)?.getBoundingClientRect()
      const dock = box('nav')
      const short = size.height <= 500
      const beside = !narrow || (short && !portrait) // text in a column left of the disc, not above it
      const left = beside ? (box('.side')?.right ?? 0) : 0
      const top = beside ? 0 : (box('.intro')?.bottom ?? 0)
      const bottom = (narrow || short) && dock?.height ? size.height - dock.top : 0
      // an upright screen looks down steeply, and flatter when little height is left
      const room = (0.85 * (size.height - top - bottom)) / size.width
      const tilt = portrait ? Math.asin(Math.min(0.89, Math.max(0.48, room))) : 0.47
      const across = (19.6 * (portrait ? 1.06 : 1.14) * size.height) / (tan * (size.width - left))
      const down = (19.6 * 1.25 * Math.sin(tilt) * size.height) / (tan * (size.height - top - bottom))
      const distance = Math.max(across, down)
      goal = { angle: state.orbit, radius: distance * Math.cos(tilt), y: distance * Math.sin(tilt) + state.lift, tr: 0, ty: 0.4, ox: -left / 2, oy: (bottom - top) / 2 }
    }
    const k = reduced ? 1 : 1 - Math.exp(-dt * 2.4)
    c.angle += Math.atan2(Math.sin(goal.angle - c.angle), Math.cos(goal.angle - c.angle)) * k
    for (const key of ['radius', 'y', 'tr', 'ty', 'ox', 'oy'] as const) c[key] += (goal[key] - c[key]) * k
    camera.position.copy(spot(c.angle, c.radius, c.y))
    camera.lookAt(spot(c.angle, c.tr, c.ty))
    ;(camera as THREE.PerspectiveCamera).setViewOffset(size.width, size.height, c.ox, c.oy, size.width, size.height)
    camera.updateMatrixWorld()
    const fog = scene.fog as THREE.Fog | null
    if (fog) {
      const distance = camera.position.distanceTo(spot(c.angle, c.tr, c.ty))
      fog.near += ((open ? distance + 4 : distance) - fog.near) * k
      fog.far += ((open ? distance + 30 : distance + 42) - fog.far) * k
    }

    stations.forEach((s, n) => {
      const el = labels.current?.get(s.id)
      if (!el) return
      p.copy(spot(angleOf(n), RADIUS + 2.7, 0.2)).project(camera)
      const edge = el.offsetWidth / 2 + 3
      const x = Math.max(edge, Math.min(size.width - edge, ((p.x + 1) / 2) * size.width))
      const y = ((1 - p.y) / 2) * size.height
      const near = camera.position.distanceTo(spot(angleOf(n), RADIUS, 2))
      // a sideways phone has no room for them; the dock names every station
      const show = !open && p.z < 1 && size.height > 500
      el.style.transform = `translate(-50%,-50%) translate(${x}px, ${y}px) scale(${narrow ? 1 : Math.max(0.72, Math.min(1.05, 30 / near))})`
      el.style.zIndex = String(Math.round(1000 - near * 10))
      el.style.visibility = show ? 'visible' : 'hidden'
    })
  })
  return null
}

/** Neon sign that always turns to face the visitor. */
function Sign({ text, color, hot, mode }: { text: string; color: string; hot: boolean; mode: 'all' | 'mine' | 'other' }) {
  const ref = useRef<THREE.Mesh>(null)
  const parent = useMemo(() => new THREE.Quaternion(), [])
  useFrame(({ camera, size }) => {
    const m = ref.current
    if (!m?.parent) return
    m.visible = mode !== 'all' || size.width >= 900 || size.width > size.height
    const paint = m.material as THREE.MeshBasicMaterial
    paint.opacity += ((mode === 'other' ? 0.12 : 1) - paint.opacity) * 0.08
    m.quaternion.copy(m.parent.getWorldQuaternion(parent).invert()).multiply(camera.quaternion)
  })
  return (
    <mesh ref={ref} position={[0, 4.75, -0.3]}>
      <planeGeometry args={[4.6, 1.15]} />
      <meshBasicMaterial map={sign(text, color)} color={neon('#ffffff', mode === 'mine' ? 0.95 : hot ? 1.4 : 1.1)} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

/** Grows out of the floor when the visitor enters, and lifts when pointed at. */
function Stop({ index, hot, overview, reduced, children }: { index: number; hot: boolean; overview: boolean; reduced: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const since = useRef(0)
  useFrame(({ size }, dt) => {
    const g = ref.current
    if (!g) return
    since.current += Math.min(dt, 0.05)
    const u = reduced ? 1 : Math.min(1, Math.max(0, (since.current - 0.25 - index * 0.14) / 0.7))
    // overshoot a little, then settle
    const grow = u === 0 ? 0.001 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2
    // bigger objects on an upright phone, where the disc is only as wide as the screen
    g.scale.setScalar(grow * (overview && size.width < 900 && size.height > size.width ? 1.5 : 1))
    g.position.y += ((hot && !reduced ? 0.22 : 0) - g.position.y) * 0.12
  })
  return (
    <group ref={ref} scale={reduced ? 1 : 0.001}>
      {children}
    </group>
  )
}

/** Drops resolution and the floor reflection if this device cannot keep up. */
function Pace({ onSlow }: { onSlow: () => void }) {
  const seen = useRef({ frames: 0, time: 0, done: false })
  useFrame((_, dt) => {
    const s = seen.current
    // long gaps mean the tab was hidden, not that drawing is slow
    if (s.done || dt > 0.25) return
    s.frames++
    if (s.frames <= 60) return
    s.time += dt
    if (s.frames === 240) {
      s.done = true
      if (s.time / 180 > 1 / 34) onSlow()
    }
  })
  return null
}

function World(props: Props) {
  const { active, rig, onPick, reduced } = props
  const [hover, setHover] = useState<StationId | null>(null)
  const [slow, setSlow] = useState(false)
  const setDpr = useThree((s) => s.setDpr)
  const ease = useCallback(() => {
    setSlow(true)
    setDpr(1)
  }, [setDpr])
  useEffect(() => {
    document.body.style.cursor = hover && !active ? 'pointer' : ''
  }, [hover, active])
  return (
    <>
      <Studio />
      <Floor reflect={!slow} />
      <Pace onSlow={ease} />
      <Core reduced={reduced} quiet={!!active} />
      {stations.map((s, i) => {
        const angle = angleOf(i)
        const Prop = PROPS[s.id]
        const hot = hover === s.id || active === s.id
        return (
          <group key={s.id}>
            <Cable angle={angle} color={s.color} hot={hot} reduced={reduced} />
            <group
              position={spot(angle, RADIUS)}
              rotation-y={angle}
              onPointerOver={(e) => {
                e.stopPropagation()
                setHover(s.id)
              }}
              onPointerOut={() => setHover(null)}
              onClick={(e) => {
                e.stopPropagation()
                if (rig.current!.dragged < 8) onPick(s.id)
              }}
            >
              <mesh position-y={0.04} rotation-x={-Math.PI / 2}>
                <planeGeometry args={[8.4, 8.4]} />
                <meshBasicMaterial map={glow()} color={s.color} transparent opacity={hot ? 0.85 : 0.42} blending={THREE.AdditiveBlending} depthWrite={false} />
              </mesh>
              <mesh position-y={0.06} rotation-x={-Math.PI / 2}>
                <ringGeometry args={[2.5, 2.58, 6]} />
                <meshBasicMaterial color={neon(s.color, hot ? 2.6 : 1.4)} toneMapped={false} />
              </mesh>
              <Stop index={i} hot={hot} overview={!active} reduced={reduced}>
                <Prop still={reduced} />
                <Sign text={s.sign} color={s.color} hot={hot} mode={!active ? 'all' : active === s.id ? 'mine' : 'other'} />
              </Stop>
            </group>
          </group>
        )
      })}
      <Agent active={active} reduced={reduced} labels={props.labels} rig={rig} />
      <CameraRig {...props} />
      <Effects />
    </>
  )
}

export default function Lab(props: Props) {
  const drag = useRef<{ x: number; y: number } | null>(null)
  const move = (x: number, y: number) => {
    const d = drag.current
    const r = props.rig.current!
    if (!d) return
    r.orbit -= (x - d.x) * 0.005
    r.lift = Math.max(-8, Math.min(12, r.lift + (y - d.y) * 0.04))
    r.dragged += Math.abs(x - d.x) + Math.abs(y - d.y)
    drag.current = { x, y }
  }
  return (
    <div
      className="lab"
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, y: e.clientY }
        props.rig.current!.dragged = 0
      }}
      onPointerMove={(e) => move(e.clientX, e.clientY)}
      onPointerUp={() => {
        drag.current = null
      }}
      onPointerLeave={() => {
        drag.current = null
      }}
    >
      <Canvas dpr={[1, 1.5]} camera={{ fov: 38, near: 0.5, far: 160 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <World {...props} />
      </Canvas>
    </div>
  )
}
