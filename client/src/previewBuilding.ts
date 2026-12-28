import * as T from 'three'
import { buildBuilding, type Building } from './export/building'
import { buildingDetails } from './three/blocks'
import { disposeGroup } from './three/kit'
import { probeScale, releaseSharedTextures } from './three/materials'
import { standingEyeHeight } from './three/motor'
import { loadOutdoorMap, outdoorProbe } from './three/Sky'
import { outdoor, textureURL } from './three/textureURL'
import { optionalMap } from './three/usePhoto'
import { horizonDepth } from './three/viewDepth'

type Preview = {
  id: string
  width: number
  height: number
  zoom: number
  pose?: { pos: [number, number]; heading: number; pitch: number; vfov: number; eyeY?: number }
}

const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
document.body.append(renderer.domElement)
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.1
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
  throw new Error(
    [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment)].join('\n')
  )
}

// Sunlight's dry daytime settings, with a fixed backdrop and a level floor.
const scene = new T.Scene()
scene.background = new T.Color('#cbd8e1')
const camera = new T.PerspectiveCamera(50, 1, 0.08, horizonDepth)
const ground = new T.Mesh(new T.PlaneGeometry(1000, 1000), new T.MeshStandardMaterial({ color: '#aaa99e' }))
ground.rotation.x = -Math.PI / 2
ground.receiveShadow = true
const sun = new T.DirectionalLight('#ffedd7', 3.92)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
sun.shadow.normalBias = 0.024
sun.shadow.bias = -0.00023
sun.shadow.radius = 2
scene.add(ground, sun, sun.target, new T.HemisphereLight('#dceaff', '#dec5ab', 0.66))

// Keep the probe independent of the per-building texture queue.
const lighting = optionalMap(
  loadOutdoorMap(outdoor.environment, textureURL(outdoor.environment), new T.LoadingManager()),
  () => ({ texture: null, prepared: false })
).then(({ texture, prepared }) => {
  if (!texture) return
  probeScale.value = prepared ? outdoor.range : 1
  scene.environmentIntensity = probeScale.value * 0.46
  const probe = outdoorProbe(scene, texture)
  probe.prepare(renderer)
  return probe
})

let current: Building | undefined
const box = new T.Box3()
const bounds = new T.Sphere()

function unload() {
  if (!current) return
  current.root.removeFromParent()
  disposeGroup(current.root)
  current = undefined
}

async function load(id: string) {
  if (current?.id === id) return current
  unload()
  // Hold the queue open across lazy pack imports, even if every scan is cached.
  // Checking texture.image would mistake the embedded scan previews for full maps.
  const manager = T.DefaultLoadingManager
  const { onLoad, onError } = manager
  const missing = new Set<string>()
  manager.onError = (url) => missing.add(url)
  const ready = new Promise<boolean>((resolve) => {
    manager.onLoad = () => resolve(true)
  })
  manager.itemStart(id)
  try {
    const building = await buildBuilding(id).finally(() => manager.itemEnd(id))
    if (!(await optionalMap(ready, () => false)) || missing.size) {
      disposeGroup(building.root)
      if (missing.size) throw new Error('Missing textures for ' + id + ' — ' + [...missing].join(', '))
      throw new Error('Timed out loading building textures for ' + id)
    }
    const { root, origin } = building
    root.position.fromArray(origin)
    scene.add(root)
    box.setFromObject(root).getBoundingSphere(bounds)
    ground.position.copy(root.position)
    ground.position.y -= 0.02
    const span = Math.max(36, bounds.radius)
    sun.target.position.copy(bounds.center)
    sun.position
      .set(6, 33, 48)
      .multiplyScalar(span / 36)
      .add(bounds.center)
    Object.assign(sun.shadow.camera, {
      left: -span,
      right: span,
      top: span,
      bottom: -span,
      far: (142 * span) / 36,
    })
    sun.shadow.camera.updateProjectionMatrix()
    current = building
    return building
  } finally {
    manager.onLoad = onLoad
    manager.onError = onError
  }
}

async function preview({ id, width, height, zoom, pose }: Preview) {
  const start = performance.now()
  const [{ origin }, probe] = await Promise.all([load(id), lighting])
  if (!probe) throw new Error('Could not load the daylight environment')
  if (renderer.getContext().isContextLost()) throw new Error('Building preview lost its WebGL context')
  if (renderer.domElement.width !== width || renderer.domElement.height !== height)
    renderer.setSize(width, height)
  camera.fov = pose?.vfov ?? 50
  camera.zoom = zoom
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  if (pose) {
    camera.position.set(pose.pos[0], pose.eyeY ?? origin[1] + standingEyeHeight, pose.pos[1])
    camera.rotation.set(pose.pitch, -T.MathUtils.degToRad(pose.heading), 0, 'YXZ')
    camera.updateMatrixWorld()
    const projection = new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if (!new T.Frustum().setFromProjectionMatrix(projection).intersectsBox(box))
      throw new Error('Building ' + id + ' is outside this camera view')
  } else {
    // Use the authored approach, but fit the entire model at 1× before zooming.
    const view = buildingDetails.get(id)?.view
    const direction = new T.Vector3(0.45, 0, 1)
    if (view) direction.set(view[0] - view[2], 0, view[1] - view[3])
    direction.normalize().setY(0.18).normalize()
    const half = Math.atan(Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect))
    camera.position.copy(bounds.center).addScaledVector(direction, (1.04 * bounds.radius) / Math.sin(half))
    camera.lookAt(bounds.center)
  }
  renderer.render(scene, camera)
  const image = renderer.domElement.toDataURL('image/webp', 0.95)
  const { calls, triangles } = renderer.info.render
  const { textures, geometries } = renderer.info.memory
  return { image, origin, elapsedMs: performance.now() - start, calls, triangles, textures, geometries }
}

declare global {
  interface Window {
    previewBuilding: typeof preview
  }
}

// Requests share a scene, loading manager and drawing buffer.
let pending = Promise.resolve()
window.previewBuilding = (request) => {
  const result = pending.then(() => preview(request))
  pending = result.then(
    () => {},
    () => {}
  )
  return result
}

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return
  unload()
  void lighting.then((probe) => probe?.release())
  releaseSharedTextures()
  ground.geometry.dispose()
  ground.material.dispose()
  sun.shadow.dispose()
  renderer.dispose()
})
