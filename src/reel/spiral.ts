// A helix of bent cards that turns with scroll and drag, and ripples with speed.
import * as THREE from 'three'

type Options = { covers: HTMLCanvasElement[]; reduced: boolean; onFront: (i: number) => void; onPick: (i: number) => void }

const vertexShader = `
  uniform float uSpeed;
  uniform float uTime;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec3 p = position;
    vec4 w = modelMatrix * vec4(p, 1.0);
    // wrap each card round the helix
    float radius = length(modelMatrix[3].xz);
    // the card's own scale counts, or narrow screens wrap it too far round
    float along = p.x * length(modelMatrix[0].xyz) / radius;
    float a = atan(modelMatrix[3].x, modelMatrix[3].z) + along;
    w.x = sin(a) * radius;
    w.z = cos(a) * radius;
    w.y += sin(uv.x * 3.14159 + uTime * 2.0) * uSpeed * 0.35;
    w.z += sin(uv.y * 3.14159) * uSpeed * 0.5;
    vec4 view = viewMatrix * w;
    vDepth = -view.z;
    gl_Position = projectionMatrix * view;
  }
`

const fragmentShader = `
  uniform sampler2D uMap;
  uniform float uHover;
  uniform float uSpeed;
  uniform float uNear;
  uniform float uFar;
  varying vec2 vUv;
  varying float vDepth;
  float corner(vec2 uv) {
    vec2 half_ = vec2(0.711, 0.5);
    vec2 q = abs((uv - 0.5) * half_ * 2.0) - half_ + 0.045;
    return length(max(q, 0.0)) - 0.045;
  }
  void main() {
    if (corner(vUv) > 0.0) discard;
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    uv = (uv - 0.5) * (1.0 - uHover * 0.05) + 0.5;
    float split = uSpeed * 0.004;
    vec3 c = vec3(
      texture2D(uMap, uv + vec2(split, 0.0)).r,
      texture2D(uMap, uv).g,
      texture2D(uMap, uv - vec2(split, 0.0)).b
    );
    // cards at the back sink into the dark
    float near = 1.0 - smoothstep(uNear, uFar, vDepth);
    c = mix(vec3(dot(c, vec3(0.3, 0.6, 0.1))) * 0.25, c, near);
    if (!gl_FrontFacing) c *= 0.3;
    gl_FragColor = vec4(c, 0.25 + 0.75 * near);
    #include <colorspace_fragment>
  }
`

export function createSpiral(canvas: HTMLCanvasElement, { covers, reduced, onFront, onPick }: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  const geometry = new THREE.PlaneGeometry(3.4, 2.39, 32, 16)
  const COUNT = covers.length
  const STEP = 0.77 // radians between neighbours, wide enough that cards never cut into each other
  const RISE = 0.62

  const cards = covers.map((cover, i) => {
    const map = new THREE.CanvasTexture(cover)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 8
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: { uMap: { value: map }, uSpeed: { value: 0 }, uTime: { value: 0 }, uHover: { value: 0 }, uNear: { value: 0 }, uFar: { value: 1 } },
    })
    const mesh = new THREE.Mesh(geometry, material)
    mesh.userData.index = i
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  })

  let offset = reduced ? 0 : -9 // flies in from below on arrival
  let goal = 0
  let front = -1
  let hovered: THREE.Object3D | null = null
  let drag: { x: number; y: number; moved: number } | null = null
  let paused = false
  let frame = 0
  let last = performance.now()
  let idle = 0
  const pointer = new THREE.Vector2(5, 5)
  const tilt = new THREE.Vector2()
  const ray = new THREE.Raycaster()

  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()

  const wrap = (v: number) => ((((v + COUNT / 2) % COUNT) + COUNT) % COUNT) - COUNT / 2

  /** Approximate: the ray meets each card as a flat plane, before the shader bends it. */
  const pick = () => {
    const sorted = [...cards].sort((a, b) => b.position.z - a.position.z)
    ray.setFromCamera(pointer, camera)
    return sorted.find((c) => ray.intersectObject(c).length) ?? null
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (paused) return
    idle += dt
    // always come to rest with one card in front, and move on slowly when left alone
    if (!drag && idle > 0.35) goal += (Math.round(goal) - goal) * Math.min(1, dt * 4)
    if (!reduced && !drag && !hovered && idle > 4) {
      goal = Math.round(goal) + 1
      idle = 0
    }
    const before = offset
    offset += (goal - offset) * (reduced ? 1 : 1 - Math.exp(-dt * 3.2))
    const speed = reduced ? 0 : THREE.MathUtils.clamp((offset - before) / Math.max(dt, 0.001) / 9, -1, 1)

    const narrow = camera.aspect < 0.9
    const radius = narrow ? 4.1 : 5
    const distance = radius + (narrow ? 11.5 : 9.5)
    tilt.lerp(pointer.x > 2 ? new THREE.Vector2() : pointer, 0.04)
    camera.position.set(tilt.x * 0.7, 0.4 + tilt.y * 0.5, distance)
    camera.lookAt(0, 0, 0)

    cards.forEach((card, i) => {
      const k = wrap(i - offset)
      const a = k * STEP
      card.position.set(Math.sin(a) * radius, -k * (narrow ? 1.05 : RISE), Math.cos(a) * radius)
      card.rotation.y = a
      card.scale.setScalar(narrow ? 0.88 : 1)
      const u = card.material.uniforms
      u.uSpeed.value = speed
      u.uTime.value = now / 1000
      u.uHover.value += ((hovered === card ? 1 : 0) - u.uHover.value) * 0.1
      u.uNear.value = distance - radius * 0.6
      u.uFar.value = distance + radius * (narrow ? 2 : 1)
    })

    const at = ((Math.round(offset) % COUNT) + COUNT) % COUNT
    if (at !== front) {
      front = at
      onFront(at)
    }
    renderer.render(scene, camera)
  }
  frame = requestAnimationFrame(tick)

  const point = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
  }
  const wheel = (e: WheelEvent) => {
    e.preventDefault()
    goal += e.deltaY * 0.0042
    idle = 0
  }
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, moved: 0 }
    canvas.setPointerCapture(e.pointerId)
    point(e)
  }
  const move = (e: PointerEvent) => {
    point(e)
    if (drag) {
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      drag.moved += Math.abs(dx) + Math.abs(dy)
      goal -= (dx + dy) * 0.008
      drag.x = e.clientX
      drag.y = e.clientY
      idle = 0
    } else {
      hovered = pick()
      canvas.style.cursor = hovered ? 'pointer' : 'grab'
    }
  }
  const up = (e: PointerEvent) => {
    point(e)
    if (drag && drag.moved < 8) {
      const hit = pick()
      if (hit) onPick(hit.userData.index)
    }
    drag = null
  }
  const leave = () => {
    hovered = null
    pointer.set(5, 5)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  canvas.addEventListener('wheel', wheel, { passive: false })
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointerleave', leave)

  return {
    step(n: number) {
      goal = Math.round(goal) + n
      idle = 0
    },
    pause(v: boolean) {
      paused = v
    },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('wheel', wheel)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointerleave', leave)
      geometry.dispose()
      cards.forEach((c) => c.material.dispose())
      renderer.dispose()
    },
  }
}
