import {
  Box3,
  Color,
  DoubleSide,
  Fog,
  Frustum,
  Group,
  Matrix4,
  MeshStandardMaterial,
  PerspectiveCamera,
  Plane,
  Vector3,
  type Material,
} from 'three'
import { detailScale } from './zoom'
import { horizonDepth, streetDepth, streetHaze, treeCell, treeRadius } from './viewDepth'
import { fetchIndex, fetchTile, type HorizonCell, type HorizonFile } from './horizonData'
import { decodeTile, type HorizonTile } from './horizonTile'
import { HorizonOcclusion } from './horizonOcclusion'
import { horizonFoliage } from './horizonFoliage'

type Request = {
  controller: AbortController
  file: HorizonFile
  data?: ArrayBuffer
}

type Linking = { cancel(): void; pending(): boolean }

type Cell = HorizonCell & {
  loaded?: { tile: HorizonTile; file: HorizonFile }
  request?: Request
  retry: number
  upgradeAt: number
  seen: number
  priority: number
  distance: number
  desired?: HorizonFile
  fineDemand?: boolean
}

const range = horizonDepth - 20
// In the HDR pass a near-white fog colour merges pale limestone with the
// sky. Keep the band of intervening roofs and treetops a blue-grey instead.
const haze = new Color('#647d96')
const parallel = 3
const centre = new Vector3()
const radius = new Vector3()

// Error in pixels at the nearest possible depth. Include wheel intent while
// the lens is easing. Keep the neighbourhood responsible for close detail.
export function projectedError(camera: PerspectiveCamera, height: number, bounds: Box3, error: number) {
  bounds.getCenter(centre)
  bounds.getSize(radius).multiplyScalar(0.5)
  const e = camera.matrixWorldInverse.elements
  const depth =
    -centre.applyMatrix4(camera.matrixWorldInverse).z -
    Math.abs(e[2]) * radius.x -
    Math.abs(e[6]) * radius.y -
    Math.abs(e[10]) * radius.z
  return (
    (error * height * 0.5 * camera.projectionMatrix.elements[5] * detailScale(camera)) / Math.max(265, depth)
  )
}

function setDepth(camera: PerspectiveCamera, depth: number) {
  if (camera.far === depth) return
  camera.far = depth
  camera.updateProjectionMatrix()
}

/** One daylight layer, wholly independent of control and arrival readiness.
 * Retain the old mesh through a zoom upgrade. Only the owner ranges which
 * have no live counterpart take part in the draw. */
export class Horizon {
  readonly root = new Group()
  private readonly material = new MeshStandardMaterial({
    roughness: 0.94,
    vertexColors: true,
    flatShading: true,
    side: DoubleSide,
  })
  private readonly frustum = new Frustum()
  private readonly sightline = new Plane()
  private readonly leafRange = { value: 0 }
  private readonly foliage = horizonFoliage(this.leafRange)
  private readonly projection = new Matrix4()
  private readonly last = new Vector3(Infinity, Infinity, Infinity)
  private readonly aim = new Vector3()
  private settling = 0
  private readonly trees = new Map<string, [number, number]>()
  private cells?: Cell[]
  private index?: AbortController
  private retry = 0
  private memory = 0
  private x = 0
  private z = 0
  private scene?: { camera: PerspectiveCamera; fog: Fog; tint: Color }
  private occlusion?: HorizonOcclusion
  private linking?: Linking
  private live = true

  constructor(
    private readonly mounted: (owner: string, x: number, z: number) => boolean,
    private readonly budget = 28 * 1024 * 1024,
    private readonly source = { index: fetchIndex, tile: fetchTile }
  ) {
    this.root.name = 'Distant Cambridge'
    this.material.name = 'Distant daylight'
  }

  connect(gl: WebGL2RenderingContext, link?: (materials: Material[]) => Linking) {
    if (!this.occlusion) {
      this.occlusion = new HorizonOcclusion(gl)
      this.root.add(this.occlusion.group)
      this.linking = link?.([this.material, this.foliage])
    }
  }

  lost() {
    this.linking?.cancel()
    this.linking = undefined
    if (this.occlusion) {
      this.root.remove(this.occlusion.group)
      this.occlusion.dispose()
      this.occlusion = undefined
    }
    // One local upload at a time after restoration. The renderer no
    // longer holds these arrays, so let the HTTP cache provide them.
    for (const c of this.cells ?? []) this.drop(c)
    this.suspend()
  }

  private covered = (key: string) => {
    if (!key.startsWith('tree:')) return this.mounted(key, this.x, this.z)
    let point = this.trees.get(key)
    if (!point) {
      const [i, j] = key.slice(5).split(',').map(Number)
      point = [(i + 0.5) * treeCell, (j + 0.5) * treeCell]
      this.trees.set(key, point)
    }
    return (point[0] - this.x) ** 2 + (point[1] - this.z) ** 2 < treeRadius ** 2
  }

  private async start() {
    const job = (this.index = new AbortController())
    const timer = setTimeout(() => job.abort(), 10000)
    try {
      const cells = await this.source.index(job.signal)
      if (this.live)
        this.cells = cells.map((c) => ({
          ...c,
          seen: -Infinity,
          priority: 0,
          distance: 0,
          retry: 0,
          upgradeAt: 0,
        }))
    } catch {
      // Offline, missing builds and more limited browsers keep street fog.
      this.retry = performance.now() + 60000
    } finally {
      clearTimeout(timer)
      this.index = undefined
    }
  }

  private async load(cell: Cell, file: HorizonFile) {
    const job = (cell.request = { file, controller: new AbortController() } as Request)
    const timer = setTimeout(() => job.controller.abort(), 12000)
    try {
      const data = await this.source.tile(file, job.controller.signal)
      if (cell.request === job) job.data = data
    } catch {
      if (cell.request === job) {
        cell.request = undefined
        this.backoff(cell, file)
      }
    } finally {
      clearTimeout(timer)
    }
  }

  private backoff(c: Cell, file: HorizonFile) {
    // Failure of a zoom upgrade must leave the base tile eligible.
    if (file.hash === c.coarse.hash) c.retry = performance.now() + 30000
    if (file.hash === c.fine.hash) c.upgradeAt = performance.now() + 30000
  }

  private drop(c: Cell) {
    if (!c.loaded) return
    const { tile } = c.loaded
    this.memory -= tile.bytes
    this.root.remove(tile.mesh)
    tile.dispose()
    c.loaded = undefined
  }

  private cancel(c: Cell) {
    c.request?.controller.abort()
    c.request = undefined
  }

  private install(c: Cell) {
    const job = c.request!
    c.request = undefined
    try {
      const tile = decodeTile(job.data!, this.material, this.foliage)
      if (tile.bytes !== job.file.memory) {
        tile.dispose()
        throw new Error('Horizon size does not match the index')
      }
      this.drop(c)
      this.root.add(tile.mesh)
      c.loaded = { tile, file: job.file }
      this.memory += tile.bytes
    } catch {
      // A bad upgrade must never remove a valid, lower resolution mesh.
      this.backoff(c, job.file)
    }
  }

  private select(
    cells: Cell[],
    camera: PerspectiveCamera,
    height: number,
    now: number,
    jumped: boolean,
    paused: boolean
  ) {
    const pos = camera.position
    this.occlusion?.prepare(camera, now)
    camera.updateMatrixWorld()
    const e = camera.matrixWorldInverse.elements
    const zoomed = camera.zoom * detailScale(camera) >= 2
    if (zoomed) this.sightline.setComponents(e[0], e[4], e[8], e[12])
    // The edges of a narrow view sweep through several streets in one
    // pan. Keep the centre sharp, but let a degree of movement postpone
    // starting a new peripheral upgrade until the lens steadies.
    const direction = centre.set(e[2], e[6], e[10])
    if (jumped || !zoomed || this.aim.dot(direction) < 0.99985) {
      this.aim.copy(direction)
      this.settling = jumped || !zoomed ? 0 : now + 240
    }
    this.frustum.setFromProjectionMatrix(
      this.projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    )
    this.frustum.planes[4].setComponents(e[2], e[6], e[10], e[14] + range)
    const candidates: Cell[] = []
    for (const c of cells) {
      const shown = this.frustum.intersectsBox(c.bounds) && c.bounds.distanceToPoint(pos) < range
      if (shown) {
        c.distance = c.bounds.distanceToPoint(pos)
        const lateral = Math.abs(c.bounds.getCenter(centre).applyMatrix4(camera.matrixWorldInverse).x)
        // Continue down the player's street first, then fill the wings.
        c.priority = c.distance + 1.6 * lateral
        candidates.push(c)
      } else {
        if (c.loaded) c.loaded.tile.mesh.visible = false
        if (c.request && (jumped || now - c.seen > 240)) this.cancel(c)
      }
    }
    candidates.sort((a, b) => a.priority - b.priority)
    const visible: Cell[] = []
    let busy = false,
      remaining = this.budget,
      pending = 0
    for (const c of candidates) {
      const show = paused || !this.occlusion ? true : this.occlusion.test(c.bounds, now)
      if (show === undefined) busy = true
      // Count a failed downgrade at its actual cost until it can be retried.
      const base = c.loaded && now < c.retry ? c.loaded.file : c.coarse
      if (show === false || base.memory > remaining) {
        if (c.loaded) c.loaded.tile.mesh.visible = false
        if (c.request && now - c.seen > 250) {
          this.cancel(c)
        }
        continue
      }
      if (show === undefined && !c.loaded && !c.request) {
        pending += 1 / (160 + c.priority)
        continue
      }
      c.seen = now
      remaining -= base.memory
      c.desired = base
      visible.push(c)
    }
    // Buy first coverage before upgrading. The more expensive zoom tier
    // has separate enter/leave thresholds to avoid toggling on a boundary.
    for (const c of visible) {
      if (c.desired === c.fine) continue
      const px = projectedError(camera, height, c.bounds, c.coarse.error)
      const useful = c.loaded ? c.loaded.tile.hasDistantDetail : c.distance > 150
      // At a short drawing-buffer height a tower can improve only when
      // the camera turns away and its view depth falls. Prefer the cells
      // crossing the centre of a zoomed view, even above the reticle.
      const focused = zoomed && c.bounds.intersectsPlane(this.sightline)
      c.fineDemand = useful && px > (c.fineDemand ? 3.8 : focused ? 4.1 : 4.8)
      const extra = c.fine.memory - c.coarse.memory
      if (extra <= remaining && c.fineDemand && c.upgradeAt <= now) {
        if (
          now < this.settling &&
          !focused &&
          c.loaded?.file !== c.fine &&
          c.request?.file !== c.fine &&
          extra > 0
        ) {
          busy = true
          continue
        }
        remaining -= extra
        c.desired = c.fine
      }
    }
    // Keep spare zoom detail after easing out only if it doesn't deprive
    // another visible street of a requested upgrade.
    for (const c of visible) {
      if (c.desired === c.fine) continue
      const extra = c.fine.memory - c.coarse.memory
      if (c.loaded?.file === c.fine && extra <= remaining) {
        c.desired = c.fine
        remaining -= extra
      }
    }
    return { visible, busy, pending }
  }

  private makeRoom(bytes: number, now: number) {
    const need = this.memory + bytes - this.budget
    if (need <= 0) return true
    // A single offscreen detailed mesh can often make room for the new
    // view. Give smaller tiles one short pan of extra retention to avoid
    // rebuilding a whole strip on the return. Older views still age out.
    const retainUntil = (c: Cell) => c.seen + (c.loaded!.tile.bytes < need ? 3000 : 0)
    const old = this.cells!.filter((c) => c.loaded && c.seen !== now)
    old.sort((a, b) => retainUntil(a) - retainUntil(b))
    for (const c of old) {
      this.drop(c)
      if (this.memory + bytes <= this.budget) return true
    }
    return false
  }

  private stream(visible: Cell[], now: number) {
    for (const c of visible) {
      // A finished base mesh can bridge a zoom while the finer one loads.
      // Do not let a late replacement displace the currently preferred mesh.
      if (c.request && c.request.file !== c.desired && (c.loaded || c.request.file === c.fine)) this.cancel(c)
    }
    const shrinking = (c: Cell) => c.loaded && c.loaded.tile.bytes > c.desired!.memory
    // Make space before installing larger replacements. Keep accepted
    // responses while waiting for room, even on abrupt changes of view.
    const next = visible.find((c) => c.request?.data && shrinking(c)) ?? visible.find((c) => c.request?.data)
    if (next) {
      const delta = next.request!.file.memory - (next.loaded?.tile.bytes ?? 0)
      if (this.makeRoom(delta, now)) this.install(next)
    }
    const needs = visible.filter((c) => {
      const wanted = c.desired!
      return c.loaded?.file.hash !== wanted.hash && (wanted === c.coarse ? c.retry : c.upgradeAt) <= now
    })
    if (!needs.length) return false
    let slots = parallel
    for (const c of this.cells!) if (c.request) slots--
    const reductions = needs.filter(shrinking)
    if (reductions.length) {
      // A change of view can fill every slot with work that cannot fit
      // until one finer cell is replaced. Reserve one slot for that case.
      if (slots <= 0 && !reductions.some((c) => c.request)) {
        const last =
          this.cells!.find((c) => c.request && c.seen !== now) ??
          needs
            .slice()
            .reverse()
            .find((c) => c.request)
        if (last) {
          this.cancel(last)
          slots++
        }
      }
    }
    for (const c of reductions.length ? reductions : needs) {
      if (slots <= 0) break
      if (!c.request) {
        slots--
        void this.load(c, c.desired!)
      }
    }
    return true
  }

  // A ground-level jump must not reveal empty terrain behind the player's
  // new street before the first distant owners are available.
  update(camera: PerspectiveCamera, fog: Fog, height: number, now: number, paused = false) {
    if (!this.live) return false
    if (this.scene?.fog !== fog || this.scene.camera !== camera) {
      this.restoreView()
      this.scene = { camera, fog, tint: fog.color.clone() }
    }
    if (!this.cells) {
      if (!this.index && !paused && now >= this.retry) void this.start()
      return !!this.index
    }

    // Overlap shader linking with the index fetch. Drawing on first use
    // can synchronously wait for two lighting programs during entry.
    if (this.linking?.pending()) return true
    this.linking = undefined

    const pos = camera.position
    const jumped = pos.distanceToSquared(this.last) > 200 ** 2
    this.last.copy(pos)
    this.x = pos.x
    this.z = pos.z
    if (jumped) fog.far = streetHaze
    if (!paused && this.occlusion) setDepth(camera, horizonDepth)
    this.root.visible = true
    const selection = this.select(this.cells, camera, height, now, jumped, paused)
    const { visible, pending } = selection
    let busy = (!paused && this.stream(visible, now)) || selection.busy
    let missing = pending,
      weight = pending
    // A one-metre spray becomes subpixel here. Use the actual lens as
    // it eases, and radial distance so panning cannot switch one tree
    // between two kinds of shading. The shader fades before this cutoff.
    this.leafRange.value = (height * 0.5 * camera.projectionMatrix.elements[5]) / 0.8
    for (const c of visible) {
      const importance = 1 / (160 + c.priority)
      weight += importance
      if (c.loaded) c.loaded.tile.update(this.covered, c.distance < this.leafRange.value)
      else missing += importance
    }

    // Fade the horizon in after the first layers have arrived. Turning or
    // zooming inside the same street should never pump the fog in and out.
    const ready = weight ? 1 - missing / weight : 0
    const target = streetHaze + (range - streetHaze) * Math.min(1, ready * 1.15)
    if (target > fog.far && !paused) {
      fog.far = Math.min(target, fog.far + Math.max(16, (target - fog.far) * 0.18))
      if (target - fog.far > 1) busy = true
    }
    fog.color.lerpColors(this.scene.tint, haze, (fog.far - streetHaze) / (range - streetHaze))
    // A depth probe must be able to see beyond the original street plane.
    // If data is absent or broken, return to the original projection.
    setDepth(camera, fog.far > streetHaze || (this.occlusion && busy && !paused) ? horizonDepth : streetDepth)
    return busy
  }

  private restoreView() {
    if (this.scene) {
      const { camera, fog, tint } = this.scene
      setDepth(camera, streetDepth)
      fog.far = streetHaze
      fog.color.copy(tint)
      this.scene = undefined
    }
  }

  suspend() {
    this.restoreView()
    this.root.visible = false
    for (const c of this.cells ?? []) if (c.request) this.cancel(c)
  }

  dispose() {
    this.live = false
    this.index?.abort()
    this.lost()
    this.material.dispose()
    this.foliage.dispose()
  }
}
