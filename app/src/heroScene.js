/* Hero depth layer: a slow field of blueprint marks hanging in space behind
   the name and around the cut-out photo. Loaded lazily, never on first paint.
   One LineSegments draw call plus one Points draw call. */

import * as THREE from 'three'

const INK = 0x0f0f0e
const CREAM = 0xf4eada
const TEAL = 0x4fd1e0

const stats = { frameMs: [], renderMs: [] }
if (typeof window !== 'undefined') window.__heroStats = stats

export default function mountHeroScene(canvas) {
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reduceQuery.matches) return () => {}

  const phone = window.innerWidth < 760
  const dprCap = phone ? 1.25 : 1.5

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
      stencil: false,
      depth: true
    })
  } catch (err) {
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap))
  renderer.setClearAlpha(0)

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(INK, 0.055)

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40)
  camera.position.set(0, 0, 7)

  const field = new THREE.Group()
  scene.add(field)

  /* --- marks: short axis-aligned brackets, ringed around the figure -------
     Positions are picked in frame space (NDC ring) so every mark lands in the
     outer band of the viewport at whatever depth it sits, then converted to
     world units for that depth. The middle stays empty: his face and the name
     own it. */
  const FOV = 42
  const CAM_Z = 7
  const halfAt = (z) => (CAM_Z - z) * Math.tan((FOV / 2) * Math.PI / 180)

  const viewAspect = () => {
    const w = canvas.clientWidth || window.innerWidth || 1
    const h = canvas.clientHeight || window.innerHeight || 1
    return w / h
  }
  let aspect = viewAspect()

  const positions = []
  const colors = []
  const tmp = new THREE.Color()
  const mark = (ax, ay, az, bx, by, bz, color) => {
    positions.push(ax, ay, az, bx, by, bz)
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b)
  }

  const markCount = phone ? 108 : 168
  let placed = 0
  let guard = 0
  while (placed < markCount && guard < markCount * 40) {
    guard++
    const z = -11 + Math.random() * 12          /* -11 .. 1 */
    const halfH = halfAt(z)
    const halfW = halfH * aspect
    const ang = Math.random() * Math.PI * 2
    /* two bands: an outer ring hugging the frame, an inner field for depth */
    const rad = Math.random() < 0.58 ? 0.9 + Math.random() * 0.28 : 0.3 + Math.random() * 0.52
    const nx = Math.cos(ang) * rad
    const ny = Math.sin(ang) * rad * 0.9
    /* leave the bottom band to the caption, and the middle to him */
    if (ny < -0.58) continue
    const x = nx * halfW
    const y = ny * halfH

    const teal = Math.random() < 0.13
    const lift = teal ? 0.55 + Math.random() * 0.25 : 0.2 + Math.random() * 0.2
    tmp.setHex(teal ? TEAL : CREAM).multiplyScalar(lift)

    const s = halfH * (0.016 + Math.random() * 0.02)
    if (Math.random() < 0.5) {
      mark(x, y, z, x, y + s, z, tmp)
      mark(x, y, z, x + s * 0.85, y, z, tmp)
    } else {
      mark(x, y, z, x, y + s * 0.85, z, tmp)
      mark(x, y, z, x, y, z + s, tmp)
    }
    placed++
  }

  const lineGeo = new THREE.BufferGeometry()
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: true
  })
  const lines = new THREE.LineSegments(lineGeo, lineMat)
  field.add(lines)

  /* --- nodes: a few brighter points for depth cues ------------------------ */
  const nodeCount = phone ? 18 : 28
  const nodePos = []
  const nodeCol = []
  guard = 0
  let nodesPlaced = 0
  while (nodesPlaced < nodeCount && guard < nodeCount * 60) {
    guard++
    const z = -11 + Math.random() * 12
    const halfH = halfAt(z)
    const halfW = halfH * aspect
    const ang = Math.random() * Math.PI * 2
    const rad = 0.85 + Math.random() * 0.32
    if (Math.sin(ang) * rad * 0.9 < -0.55) continue
    nodePos.push(Math.cos(ang) * rad * halfW, Math.sin(ang) * rad * 0.92 * halfH, z)
    tmp.setHex(Math.random() < 0.6 ? TEAL : CREAM).multiplyScalar(0.55 + Math.random() * 0.35)
    nodeCol.push(tmp.r, tmp.g, tmp.b)
    nodesPlaced++
  }
  const nodeGeo = new THREE.BufferGeometry()
  nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePos, 3))
  nodeGeo.setAttribute('color', new THREE.Float32BufferAttribute(nodeCol, 3))
  const nodeMat = new THREE.PointsMaterial({
    size: phone ? 2.2 : 2.6,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: true
  })
  const nodes = new THREE.Points(nodeGeo, nodeMat)
  field.add(nodes)

  /* --- sizing ------------------------------------------------------------ */
  const parent = canvas.parentElement || canvas
  const resize = () => {
    const w = parent.clientWidth || window.innerWidth
    const h = parent.clientHeight || window.innerHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    aspect = w / h
  }
  resize()
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
  if (ro) ro.observe(parent)
  window.addEventListener('resize', resize, { passive: true })

  /* --- parallax input ---------------------------------------------------- */
  const aim = { x: 0, y: 0 }
  const eased = { x: 0, y: 0 }
  const onPointer = (e) => {
    if (phone) return
    aim.x = (e.clientX / window.innerWidth - 0.5) * 2
    aim.y = (e.clientY / window.innerHeight - 0.5) * 2
  }
  if (!phone) window.addEventListener('pointermove', onPointer, { passive: true })

  let scrollAim = 0
  const onScroll = () => {
    const r = parent.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)))
    scrollAim = p
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  /* --- run / pause ------------------------------------------------------- */
  let raf = 0
  let running = false
  let inView = true
  let visible = !document.hidden
  let last = 0
  const clockStart = performance.now()

  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now

    eased.x += (aim.x - eased.x) * 0.045
    eased.y += (aim.y - eased.y) * 0.045

    const t = (now - clockStart) / 1000
    field.rotation.y = t * 0.012
    field.rotation.x = Math.sin(t * 0.16) * 0.02
    field.position.y = -scrollAim * 0.9
    camera.position.x = eased.x * 0.5
    camera.position.y = -eased.y * 0.3
    camera.lookAt(0, 0, 0)

    const r0 = performance.now()
    renderer.render(scene, camera)
    const r1 = performance.now()

    const bucket = stats.frameMs
    bucket.push(now - (bucket.last || now))
    bucket.last = now
    if (bucket.length > 240) bucket.splice(0, bucket.length - 240)
    const rBucket = stats.renderMs
    rBucket.push(r1 - r0)
    if (rBucket.length > 240) rBucket.splice(0, rBucket.length - 240)
  }

  const start = () => {
    if (running || !inView || !visible) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(frame)
    canvas.classList.add('is-live')
  }
  const stop = () => {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        inView = entries.some((e) => e.isIntersecting)
        if (inView) start()
        else stop()
      }, { threshold: 0 })
    : null
  if (io) io.observe(parent)
  else inView = true

  const onVisibility = () => {
    visible = !document.hidden
    if (visible) start()
    else stop()
  }
  document.addEventListener('visibilitychange', onVisibility)

  const onReduceChange = () => {
    if (reduceQuery.matches) {
      stop()
      canvas.classList.remove('is-live')
    } else start()
  }
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onReduceChange)

  start()

  return function dispose() {
    stop()
    if (io) io.disconnect()
    if (ro) ro.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('scroll', onScroll)
    if (reduceQuery.removeEventListener) reduceQuery.removeEventListener('change', onReduceChange)
    lineGeo.dispose(); lineMat.dispose()
    nodeGeo.dispose(); nodeMat.dispose()
    renderer.dispose()
  }
}
