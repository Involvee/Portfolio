import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from 'three'

/** Flat metal band: a rounded rectangle turned around the axis. */
function bandGeometry(radius, width, thickness, segments) {
  const [w, t, r] = [width / 2, thickness / 2, 0.022]
  const corners = [[1, -1, 0], [1, 1, 0.5], [-1, 1, 1], [-1, -1, 1.5]]
  const points = corners.flatMap(([sx, sy, turn]) =>
    [0, 0.25, 0.5, 0.75, 1].map((step) => {
      const angle = (turn - 0.5 + step * 0.5) * Math.PI
      return new Vector2(radius + sx * (t - r) + Math.cos(angle) * r, sy * (w - r) + Math.sin(angle) * r)
    }),
  )
  return new LatheGeometry([...points, points[0].clone()], segments)
}

/** A dark studio with a few light panels: this is what the metal reflects. */
function studio() {
  const scene = new Scene()
  scene.add(new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: '#14172a', side: BackSide })))
  const panel = (x, y, z, w, h, power, tint) => {
    const mesh = new Mesh(new BoxGeometry(w, h, 0.1), new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power) }))
    mesh.position.set(x, y, z)
    mesh.lookAt(0, 0, 0)
    scene.add(mesh)
  }
  panel(-6, 6, 5, 5, 1.6, 9, '#c4caf0')
  panel(7, 2, 3, 1, 7, 7, '#a3abdc')
  panel(-7, -3, -4, 1.4, 6, 6, '#868db8')
  panel(2, -7, 4, 9, 3, 4, '#4a4f6a')
  panel(0, 0, 9, 9, 5, 0.9, '#6d749c')
  panel(3, 8, -4, 6, 1.4, 8, '#dfe3ff')
  return scene
}

const disposeAll = (root) => root.traverse((object) => {
  object.geometry?.dispose()
  object.material?.dispose()
})

/**
 * Draws the rings. It has no animation of its own: GSAP changes `state`
 * and calls `render`, so the scene follows the same clock as the page.
 */
export function createRingsScene(canvas, { isSmall }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15

  const scene = new Scene()
  const room = studio()
  const pmrem = new PMREMGenerator(renderer)
  const environment = pmrem.fromScene(room, 0.015)
  scene.environment = environment.texture
  pmrem.dispose()
  disposeAll(room)
  const key = new DirectionalLight('#c3caff', 1.6)
  key.position.set(-4, 5, 6)
  scene.add(key)

  const segments = isSmall ? 96 : 200
  const metal = new MeshPhysicalMaterial({ color: '#a3a6bd', metalness: 1, roughness: 0.27, clearcoat: 0.6, clearcoatRoughness: 0.2, side: DoubleSide })
  const sculpture = new Group()
  scene.add(sculpture)

  // radius, width, tilt x, tilt z, own speed
  const rings = [
    [1.72, 0.5, 0.32, -0.2, 0.22],
    [1.5, 0.44, 1.25, 0.62, -0.3],
    [1.3, 0.38, 1.75, -0.85, 0.38],
  ].map(([radius, width, x, z, speed]) => {
    const tilt = new Group()
    tilt.rotation.set(x, 0, z)
    const ring = new Mesh(bandGeometry(radius, width, 0.075, segments), metal)
    tilt.add(ring)
    sculpture.add(tilt)
    return { tilt, speed, x, z }
  })

  const core = new Mesh(
    new IcosahedronGeometry(0.82, 0),
    new MeshPhysicalMaterial({ color: '#4a4f6a', metalness: 0.85, roughness: 0.3, flatShading: true, transparent: true, opacity: 0.8 }),
  )
  sculpture.add(core)

  // The bright orbit: a thin line with two wider, fainter ones around it as a glow.
  const orbit = new Group()
  orbit.rotation.set(1.2, 0.42, 0)
  for (const [tube, opacity] of [[0.008, 1], [0.03, 0.22], [0.075, 0.07]]) {
    orbit.add(new Mesh(
      new TorusGeometry(2.55, tube, 8, segments * 2),
      new MeshBasicMaterial({ color: '#c9d0ff', transparent: true, opacity, blending: AdditiveBlending, depthWrite: false, toneMapped: false }),
    ))
  }
  const orbitHolder = new Group()
  orbitHolder.add(orbit)
  scene.add(orbitHolder)

  const camera = new PerspectiveCamera(32, 1, 0.1, 50)
  const state = { time: 0, open: 1, scroll: 0, pointerX: 0, pointerY: 0 }

  const render = () => {
    const { time, open, scroll, pointerX, pointerY } = state
    const closed = 1 - open
    sculpture.rotation.set(0.15 + pointerY * 0.28 + scroll * 0.9, time * 0.16 + pointerX * 0.45 + closed * 2.4, scroll * 0.35)
    sculpture.position.y = Math.sin(time * 0.8) * 0.07
    sculpture.scale.setScalar(0.72 + open * 0.28)
    rings.forEach(({ tilt, speed, x, z }) => {
      tilt.rotation.x = x * open + time * speed * 0.35
      tilt.rotation.z = z * open + Math.sin(time * 0.35 + speed * 9) * 0.12
    })
    core.rotation.set(time * 0.2, -time * 0.28, 0)
    orbitHolder.rotation.set(pointerY * 0.12, pointerX * 0.2, 0.5 + scroll * 0.5 + closed * 0.9 + Math.sin(time * 0.3) * 0.04)
    orbitHolder.scale.setScalar(0.5 + open * 0.5)
    renderer.render(scene, camera)
  }

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.z = Math.max(8.6, 9.8 / camera.aspect)
    camera.updateProjectionMatrix()
    render()
  }
  resize()

  return {
    state,
    render,
    resize,
    dispose() {
      disposeAll(scene)
      environment.dispose()
      renderer.dispose()
    },
  }
}
