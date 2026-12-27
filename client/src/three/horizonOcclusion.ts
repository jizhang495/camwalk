import {
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  Vector3,
  type Box3,
  type PerspectiveCamera,
} from 'three'

type Sample = {
  eye: Vector3
  view: Quaternion
  zoom: number
  aspect: number
  seen?: boolean
  start: number
}
type Slot = { mesh: Mesh; query: WebGLQuery; sample?: Sample; submitted?: boolean }

// A conservative depth test against buildings already drawn can rule out
// whole streets before a byte is fetched. Never read pixels or wait for the
// GPU. Only missed, stale or previously hidden views require another probe.
export class HorizonOcclusion {
  readonly group = new Group()
  private readonly box = new BoxGeometry()
  private readonly material = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, fog: false })
  private readonly results = new WeakMap<Box3, Sample>()
  private readonly slots: Slot[] = []
  private camera?: PerspectiveCamera
  private retryAt = 0
  constructor(private readonly gl: WebGL2RenderingContext) {
    // Opaque, with no colour or depth writes, after the street and terrain.
    this.group.renderOrder = 1000
    this.group.name = 'Horizon visibility'
    for (let i = 0; i < 6; i++) {
      const query = gl.createQuery()
      if (!query) break
      const mesh = new Mesh(this.box, this.material)
      mesh.frustumCulled = false
      mesh.visible = false
      const slot: Slot = { mesh, query }
      mesh.onBeforeRender = (_renderer, _scene, camera) => {
        if (camera === this.camera && slot.sample && !slot.submitted)
          gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE, query)
      }
      mesh.onAfterRender = (_renderer, _scene, camera) => {
        if (camera === this.camera && slot.sample && !slot.submitted) {
          gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE)
          slot.submitted = true
          mesh.visible = false
        }
      }
      this.group.add(mesh)
      this.slots.push(slot)
    }
  }

  prepare(camera: PerspectiveCamera, now: number) {
    this.camera = camera
    const gl = this.gl
    for (const slot of this.slots) {
      const s = slot.sample
      if (!s) continue
      if (slot.submitted && gl.getQueryParameter(slot.query, gl.QUERY_RESULT_AVAILABLE)) {
        // Chromium reports 0/1 here, other implementations return booleans.
        // An unavailable result must never hide scenery.
        const result = gl.getQueryParameter(slot.query, gl.QUERY_RESULT)
        s.seen = result !== false && result !== 0
      } else if (now - s.start > 450) {
        // A delayed driver or suspended tab must neither hide the skyline
        // nor force every later destination to download occluded streets.
        this.retryAt = now + 5000
        s.seen = true
      } else continue
      slot.mesh.visible = false
      slot.sample = undefined
      slot.submitted = false
    }
  }

  // undefined means pending. Retain existing geometry while refreshing.
  test(bounds: Box3, now: number) {
    const cam = this.camera
    if (!cam || now < this.retryAt || !this.slots.length || bounds.distanceToPoint(cam.position) < 150)
      return true
    const prev = this.results.get(bounds)
    if (prev) {
      if (prev.seen === undefined) return
      // A positive test is conservative until the eye moves. The CPU
      // frustum already rejects tiles left behind during a turn. Avoid
      // starving the outer cells with new probes on every tick of a zoom.
      const travel = prev.eye.distanceToSquared(cam.position)
      if (prev.seen && travel < 100) return true
      // A narrow lens or a few steps round a corner can expose an entire
      // street. Limit how far a negative result may follow the player.
      if (
        !prev.seen &&
        travel * cam.zoom ** 2 < 2.25 &&
        Math.abs(prev.view.dot(cam.quaternion)) > 1 - 0.0001 / cam.zoom ** 2 &&
        cam.zoom >= prev.zoom &&
        prev.aspect === cam.aspect
      )
        return false
    }
    const slot = this.slots.find((s) => !s.sample)
    if (!slot) return
    const sample = prev ?? { eye: new Vector3(), view: new Quaternion(), zoom: 1, aspect: 1, start: 0 }
    sample.eye.copy(cam.position)
    sample.view.copy(cam.quaternion)
    sample.zoom = cam.zoom
    sample.aspect = cam.aspect
    sample.start = now
    sample.seen = undefined
    this.results.set(bounds, sample)
    slot.sample = sample
    bounds.getCenter(slot.mesh.position)
    bounds.getSize(slot.mesh.scale).addScalar(6)
    slot.mesh.visible = true
  }

  dispose() {
    for (const s of this.slots) this.gl.deleteQuery(s.query)
    this.box.dispose()
    this.material.dispose()
    this.group.clear()
  }
}
