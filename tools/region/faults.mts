// node --import tsx tools/region/faults.mts [--json] <building ID> [more IDs]
// Finds four kinds of fault in finished models, each with its size, position and source lines:
// WALK     a drawn part at body height that a walker goes straight through
// BLOCKED  solid ground without anything drawn there, before the drawn walls
// HOLE     an opening through which one looks into the inside of a roof or a wall
// FLICKER  two colours in one plane
// See "Find faults before you land" in tools/buildings/README.md. Runs from the root of a checkout.
import { readdirSync } from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import * as T from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { MeshBVH } from 'three-mesh-bvh'
import type { Feature, Vec2 } from '../../client/src/geo'

type Vec = [number, number, number]
type Kind = 'WALK' | 'BLOCKED' | 'HOLE' | 'FLICKER'
export type Fault = {
  kind: Kind
  id: string
  size: number
  at: number[]
  eye?: number[]
  text: string
  source: string[]
  /** A piece of furniture that seems to have nothing drawn on it. */
  solid?: Feature
}

// Vite collects the models and places. Here they load one at a time, as they are asked for.
const three = path.resolve('client/src/three')
const files = (folder: string, names: RegExp) =>
  readdirSync(path.join(three, folder)).filter((name) => names.test(name))
const open = async (folder: string, name: string) => (await import(path.join(three, folder, name))).default
const shared = globalThis as unknown as { faultModels: unknown; faultPlaces: unknown }
shared.faultModels = files('blocks', /^[wr]\d+(\.\d+)?\.ts$/).map((name) => ({
  ids: [name.slice(0, -3)],
  load: async () => [await open('blocks', name)],
}))
shared.faultPlaces = Object.fromEntries(
  files('regional/places', /\.ts$/).map((name) => ['./places/' + name, () => open('regional/places', name)])
)
registerHooks({
  load(url, context, next) {
    if (url.includes('/three/blocks/discovery.ts'))
      return {
        format: 'module',
        shortCircuit: true,
        source: 'export const eager = {}; export const deferred = globalThis.faultModels',
      }
    const result = next(url, context)
    const own = /\/(placePainters|districtRoster)\.ts/.exec(url)?.[1]
    if (!own || !result.source) return result
    const files = own === 'placePainters' ? 'globalThis.faultPlaces' : '({})'
    return {
      ...result,
      source: String(result.source).replace(/import\.meta\.glob(?:<[^(]*>)?\([^)]*\)/g, files),
    }
  },
})
T.TextureLoader.prototype.load = () => new T.Texture()
RGBELoader.prototype.load = () => new T.DataTexture()

const { terrainHeight } = await import('../../shared')
const { surveyHeight } = await import('../../client/src/geo/heights')
const { regionalHeight } = await import('../../client/src/geo/regionalHeights')
const { region } = await import('../../client/src/geo/region')
const { city } = await import('../../client/src/geo')
const { collisionRing, occupies, regionalFurniture, streetClear } = await import(
  '../../client/src/three/streetPlan'
)
const { homePieces } = await import('../../client/src/three/regional/homePlan')
const { blockPieces } = await import('../../client/src/three/regional/homeBlockPlan')
const { places, placeHomes } = await import('../../client/src/three/regional/places')
const { packsFor, painters } = await import('../../client/src/three/regional/placePainters')
const { buildingDetails } = await import('../../client/src/three/blocks')
const { paintRegionalBuilding } = await import('../../client/src/three/Region')
const { rigid } = await import('../../client/src/three/kit')
const { foundationLevel } = await import('../../client/src/three/foundations')
const { walkHeight } = await import('../../client/src/three/walkHeight')
type Kit = import('../../client/src/three/kit').Kit

// Leaves give way, blades and paint lie flat, and lettering hangs on something else.
const leafy = /^(foliage|xuLeaves)|[lL]ea(f|ves)|ivy|petal/
const slight = /^(plain|blades|grass|marking|litter|soil|water|sign|light|!)/

/** Everything that a painter draws, as triangles in metres from `origin`, with the line it came from. */
class Recorder {
  readonly scope = 'district'
  // Some painters lay bricks with a pen that inherits from this one. It must fill the same store.
  private store = { position: new Float32Array(9 * 20000), part: new Uint32Array(20000), count: 0 }
  parts: { tint: string; kind: string; owner: number; draped: boolean; at?: Error }[] = []
  owner = 0
  private base = new T.Matrix4()
  private level: true | number = 0
  private shapes = new Map<string, Float32Array>()
  constructor(readonly origin: Vec) {}

  place(level: true | number, paint: () => void) {
    const before = this.level
    this.level = level
    try {
      paint()
    } finally {
      this.level = before
    }
  }
  absolute(paint: () => void) {
    this.place(0, paint)
  }
  at(x: number, y: number, z: number, yaw: number, paint: () => void) {
    const before = this.base
    this.base = before.clone().multiply(new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    try {
      paint()
    } finally {
      this.base = before
    }
  }
  ground(x: number, z: number) {
    const m = this.base.elements
    return terrainHeight(x * m[0] + z * m[8] + m[12], x * m[2] + z * m[10] + m[14])
  }
  get position() {
    return this.store.position
  }
  get part() {
    return this.store.part
  }
  get count() {
    return this.store.count
  }
  private begin(tint: string, kind: string, draped = false) {
    // Reading a stack costs far more than taking it, so `source` does that for a fault alone.
    this.parts.push({ tint, kind, owner: this.owner, draped, at: this.owner ? undefined : new Error() })
  }
  private add(a: T.Vector3, b: T.Vector3, c: T.Vector3) {
    const { store } = this
    if (store.count === store.part.length) {
      const { position, part } = store
      store.position = new Float32Array(position.length * 2)
      store.position.set(position)
      store.part = new Uint32Array(part.length * 2)
      store.part.set(part)
    }
    let i = store.count * 9
    for (const p of [a, b, c]) {
      store.position[i++] = p.x - this.origin[0]
      store.position[i++] = p.y - this.origin[1]
      store.position[i++] = p.z - this.origin[2]
    }
    store.part[store.count++] = this.parts.length - 1
  }
  private corners = [new T.Vector3(), new T.Vector3(), new T.Vector3()] as const
  private shape(key: string, make: () => T.BufferGeometry, matrix: T.Matrix4) {
    let points = this.shapes.get(key)
    if (!points) {
      const geometry = make()
      points = Float32Array.from(
        (geometry.index ? geometry.toNonIndexed() : geometry).attributes.position.array
      )
      this.shapes.set(key, points)
    }
    const [a, b, c] = this.corners
    for (let i = 0; i < points.length; i += 9) {
      a.fromArray(points, i).applyMatrix4(matrix)
      b.fromArray(points, i + 3).applyMatrix4(matrix)
      c.fromArray(points, i + 6).applyMatrix4(matrix)
      this.add(a, b, c)
    }
  }
  private solid(
    key: string,
    make: () => T.BufferGeometry,
    p: Vec,
    size: Vec,
    tint: string,
    turn: T.Quaternion
  ) {
    const matrix = new T.Matrix4()
      .compose(new T.Vector3(...p), turn, new T.Vector3(...size))
      .premultiply(this.base)
    const m = matrix.elements
    if (this.level === true) {
      const [x, z] = [m[12], m[14]]
      // A long rail or wall follows the ground at both of its ends, as in Kit.
      if (key === 'box' && Math.max(size[0], size[2]) >= 1 && Math.min(size[0], size[2]) < 0.75) {
        const i = size[0] > size[2] ? 0 : 8
        const a = terrainHeight(x - m[i] / 2, z - m[i + 2] / 2),
          b = terrainHeight(x + m[i] / 2, z + m[i + 2] / 2)
        m[i + 1] += b - a
        m[13] += (a + b) / 2
      } else m[13] += terrainHeight(x, z)
    } else m[13] += this.level
    // Of the neighbours only what can hide something or stands in the way matters.
    if (this.owner && Math.max(...size) < 0.4) return
    this.begin(tint, key.slice(0, 3))
    this.shape(key, make, matrix)
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, tint: string, a = 0, b = 0, c = 0) {
    const turn = new T.Quaternion().setFromEuler(new T.Euler(a, b, c))
    this.solid('box', () => new T.BoxGeometry(), [x, y, z], [w, h, d], tint, turn)
  }
  cyl(
    ...[x, y, z, top, foot, h, tint, sides = 12, a = 0, b = 0, c = 0]: [
      ...[x: number, y: number, z: number, top: number, foot: number, h: number, tint: string],
      ...[sides?: number, a?: number, b?: number, c?: number],
    ]
  ) {
    const r = Math.max(top, foot, 0.0001),
      turn = new T.Quaternion().setFromEuler(new T.Euler(a, b, c))
    const key = ['cyl', sides, (top / r).toFixed(3), (foot / r).toFixed(3)].join(' ')
    this.solid(key, () => new T.CylinderGeometry(top / r, foot / r, 1, sides), [x, y, z], [r, h, r], tint, turn)
  }
  rod(
    ...[x, y, z, u, v, w, r, tint, sides = 8]: [...[...Vec, ...Vec, r: number, tint: string], sides?: number]
  ) {
    const line = new T.Vector3(u - x, v - y, w - z),
      long = line.length()
    if (long < 0.00001) return
    const turn = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), line.normalize())
    const middle: Vec = [(x + u) / 2, (y + v) / 2, (z + w) / 2]
    this.solid('cyl' + sides, () => new T.CylinderGeometry(1, 1, 1, sides), middle, [r, long, r], tint, turn)
  }
  ball(x: number, y: number, z: number, a: number, b: number, d: number, tint: string) {
    this.solid('ball', () => new T.IcosahedronGeometry(1, 1), [x, y, z], [a, b, d], tint, new T.Quaternion())
  }
  tri(a: Vec, b: Vec, c: Vec, tint: string) {
    const flat = this.level === true && Math.max(a[1], b[1], c[1]) - Math.min(a[1], b[1], c[1]) < 0.0005
    this.begin(tint, 'tri', flat)
    const world = [a, b, c].map((p, i) => this.corners[i].fromArray(p).applyMatrix4(this.base))
    if (this.level === true) this.drape(world[0], world[1], world[2])
    else {
      for (const v of world) v.y += this.level
      this.add(world[0], world[1], world[2])
    }
  }
  /** Kit cuts what lies on the terrain at its folds, so a long sheet follows each hollow. */
  private drape(a: T.Vector3, b: T.Vector3, c: T.Vector3) {
    const ground = (v: T.Vector3) => terrainHeight(v.x, v.z)
    const sides = [
      [a, b, c],
      [b, c, a],
      [c, a, b],
    ].map(([u, v, w]) => ({ u, v, w, long: Math.hypot(u.x - v.x, u.z - v.z) }))
    const bent = ({ u, v, long }: (typeof sides)[0]) =>
      long > 1.5 &&
      [0.25, 0.5, 0.75].some((s) => {
        const straight = ground(u) * (1 - s) + ground(v) * s
        return Math.abs(terrainHeight(u.x + (v.x - u.x) * s, u.z + (v.z - u.z) * s) - straight) > 0.015
      })
    const { u, v, w, long } = sides.reduce((m, s) => (s.long > m.long ? s : m))
    if (long > 12 || sides.some(bent)) {
      const middle = u.clone().lerp(v, 0.5)
      this.drape(u, middle, w)
      this.drape(middle, v, w)
      return
    }
    const [p, q, r] = [a, b, c].map((v) => v.clone().setY(v.y + ground(v)))
    this.add(p, q, r)
  }
  convexGround(ring: Vec2[], y: number, tint: string) {
    const [a, ...rest] = ring.map(([x, z]): Vec => [x, y, z])
    for (let i = 1; i < rest.length; i++) this.tri(a, rest[i - 1], rest[i], tint)
  }
  groundWall(a: Vec, b: Vec, c: Vec, d: Vec, tint: string) {
    this.tri(a, b, c, tint)
    this.tri(a, c, d, tint)
  }
  sign(...[x, y, z, w, h, , , , yaw = 0]: [...Vec, number, number, string, string, string, number?, unknown?]) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial())
    mesh.position.set(x, y, z)
    mesh.rotation.y = yaw
    this.mountSign(mesh)
  }
  mountSign(mesh: T.Mesh) {
    mesh.updateMatrix()
    const matrix = mesh.matrix.clone().premultiply(this.base),
      m = matrix.elements
    m[13] += this.level === true ? terrainHeight(m[12], m[14]) : this.level
    this.begin('sign', 'sign')
    this.shape('sign' + mesh.geometry.uuid, () => mesh.geometry, matrix)
  }
  prism(ring: Vec2[], foot: number, top: number) {
    this.begin('plain', 'plain')
    const [a, b, c] = this.corners
    ring.forEach(([x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      this.add(a.set(x, foot, z), b.set(u, foot, v), c.set(u, top, v))
      this.add(a.set(x, foot, z), b.set(u, top, v), c.set(x, top, z))
    })
  }
  attach(object: T.Object3D) {
    object.updateMatrixWorld(true)
    object.traverse((mesh) => {
      if (!(mesh instanceof T.Mesh) || mesh instanceof T.InstancedMesh) return
      this.begin('sign', 'sign')
      this.shape('mesh' + mesh.geometry.uuid, () => mesh.geometry, mesh.matrixWorld)
    })
  }
}

/** The way from the model to the line that drew a part, innermost first, without the shared pens. */
const pens = /^(kit|Region|regionalBuilding|regional\/homeFinish)\.ts$/
function source(at?: Error) {
  const lines = (at?.stack ?? '').split('\n').flatMap((line) => {
    const found = /client\/src\/three\/([^:?]+)[^:]*:(\d+):\d+\)?$/.exec(line)
    return found && !pens.test(found[1]) ? [[found[1], found[2]]] : []
  })
  // Of each run through one file its first and its last line are enough.
  const ends = lines.filter(([file], i) => file !== lines[i - 1]?.[0] || file !== lines[i + 1]?.[0])
  return ends.slice(0, 5).map(([file, line]) => file + ':' + line)
}

/** A square raster whose values are worked out when somebody asks. */
class Raster {
  readonly w: number
  readonly h: number
  private known: Float32Array
  constructor(
    readonly x0: number,
    readonly z0: number,
    x1: number,
    z1: number,
    readonly step: number,
    private ask: (x: number, z: number) => number
  ) {
    this.w = Math.ceil((x1 - x0) / step) + 1
    this.h = Math.ceil((z1 - z0) / step) + 1
    this.known = new Float32Array(this.w * this.h).fill(NaN)
  }
  index(x: number, z: number) {
    const i = Math.round((x - this.x0) / this.step),
      j = Math.round((z - this.z0) / this.step)
    return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i
  }
  point(i: number): Vec2 {
    return [this.x0 + (i % this.w) * this.step, this.z0 + Math.floor(i / this.w) * this.step]
  }
  value(i: number) {
    if (Number.isNaN(this.known[i])) this.known[i] = this.ask(...this.point(i))
    return this.known[i]
  }
  at(x: number, z: number) {
    const i = this.index(x, z)
    return i < 0 ? NaN : this.value(i)
  }
}

type Box = { west: number; north: number; east: number; south: number }
const boxOf = (points: Vec2[], by = 0): Box => ({
  west: Math.min(...points.map((p) => p[0])) - by,
  north: Math.min(...points.map((p) => p[1])) - by,
  east: Math.max(...points.map((p) => p[0])) + by,
  south: Math.max(...points.map((p) => p[1])) + by,
})
const meet = (a: Box, b: Box) => a.west < b.east && b.west < a.east && a.north < b.south && b.north < a.south
const inside = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !odd : odd
  }, false)
const boxes = new Map(region.buildings.map((b) => [b, boxOf(b.points)]))
const ways = [...region.roads, ...city.roads].filter((f) => f.tags.highway && !f.tags.tunnel)
/** Metres a cell of the plan. */
const step = 0.1
/** The share of backs round a point which lies inside a building. */
const enclosed = 0.7
/** Step of the second look into a hole, in metres. */
const hand = 0.12
// A court holds more cells than a call takes arguments.
const most = (values: number[]) => values.reduce((a, b) => (b > a ? b : a), -Infinity)
const least = (values: number[]) => values.reduce((a, b) => (b < a ? b : a), Infinity)
const m1 = (v: number) => v.toFixed(1)
const m2 = (v: number) => v.toFixed(2)

/** Paint a building with what stands close to it, then look for the faults of the building. */
async function check(site: Feature) {
  const outline = boxOf(site.points)
  const [cx, cz] = [(outline.west + outline.east) / 2, (outline.north + outline.south) / 2]
  const level = foundationLevel(site)
  const k = new Recorder([cx, level, cz])
  const around = boxOf(site.points, 12)
  const beside = region.buildings.filter((b) => b !== site && meet(boxes.get(b)!, around))
  const grounds = [...places].flatMap(([name, { bounds: b }]) =>
    b && meet({ west: b[0], north: b[1], east: b[2], south: b[3] }, boxOf(site.points, 1)) ? [name] : []
  )
  const all = [site, ...beside]
  const packs = packsFor([...grounds, ...all.flatMap((b) => placeHomes.get(b.id) ?? [])])
  await Promise.all((buildingDetails.tile(all, packs)?.packs ?? []).map((pack) => pack.load()))
  // Lines that a fault needs are deep below the shared helpers of a street or a campus.
  Error.stackTraceLimit = 14
  const owners = [site.id]
  const kit = k as unknown as Kit
  rigid(kit, level, () => paintRegionalBuilding(kit, site.id))
  const own = k.count
  for (const b of beside) {
    k.owner = owners.push(b.id) - 1
    rigid(kit, foundationLevel(b), () => paintRegionalBuilding(kit, b.id))
  }
  for (const name of grounds) {
    k.owner = owners.push('place ' + name) - 1
    for (const _ of painters.get(name)?.paint?.(kit) ?? []) continue
  }
  if (!own) return []
  // Houses further off and those of the centre only hide things, so plain walls do.
  k.owner = owners.push('') - 1
  const far = boxOf(site.points, 48)
  for (const b of [...region.buildings, ...city.buildings]) {
    if (all.includes(b) || !meet(boxOf(b.points), far)) continue
    const foot = foundationLevel(b)
    // A parapet or a gable stands above the eaves.
    const survey = surveyHeight(b.id) ?? regionalHeight(b.id)
    const tall = survey ? (survey.eaves + survey.ridge) / 2 : Number.parseFloat(b.tags.height) || 6
    k.prism(b.points, foot - 2, foot + tall)
  }
  const scene = new Scene(k, site, own, owners)
  const faults = [...scene.walkThrough(), ...scene.blocked(), ...scene.holes(), ...scene.flicker()]
  const drawn = await drawnFurtherOff(site, all, faults)
  return faults.filter((fault) => !drawn.has(fault))
}

/** The grounds of a college often belong to one of its models, which can stand well away. */
async function drawnFurtherOff(site: Feature, painted: Feature[], faults: Fault[]) {
  const drawn = new Set<Fault>()
  const bare = faults.filter(({ solid }) => solid)
  if (!bare.length) return drawn
  const near = boxOf(site.points, 80)
  const more = region.buildings.filter(
    (b) => !painted.includes(b) && buildingDetails.has(b.id) && meet(boxes.get(b)!, near)
  )
  const packs = packsFor(more.flatMap((b) => placeHomes.get(b.id) ?? []))
  await Promise.all((buildingDetails.tile(more, packs)?.packs ?? []).map((pack) => pack.load()))
  const k = new Recorder([0, 0, 0])
  k.owner = 1
  for (const b of more)
    rigid(k as unknown as Kit, foundationLevel(b), () => paintRegionalBuilding(k as unknown as Kit, b.id))
  const areas = bare.map((fault) => ({ fault, box: boxOf(fault.solid!.points), count: 0 }))
  for (let i = 0; i < k.count * 9; i += 9) {
    const [x, y, z] = k.position.subarray(i, i + 3)
    for (const area of areas)
      if (x > area.box.west && x < area.box.east && z > area.box.north && z < area.box.south) {
        const up = y - terrainHeight(x, z)
        if (up > 0.25 && up < 2 && ++area.count > 3) drawn.add(area.fault)
      }
  }
  return drawn
}

class Scene {
  readonly p: Float32Array
  /** Unit normals. */
  readonly n: Float32Array
  private box: Box
  private tree: MeshBVH
  private ground: Raster
  private clear: Raster
  private reached: Uint8Array
  private eyes: Vec[] = []
  /** Triangles that the tree holds. */
  private held: Uint32Array

  constructor(
    private k: Recorder,
    private site: Feature,
    /** The first triangles belong to the building itself. */
    private own: number,
    private owners: string[]
  ) {
    const p = (this.p = k.position.subarray(0, k.count * 9)),
      n = (this.n = new Float32Array(k.count * 3))
    const [a, b, c] = [new T.Vector3(), new T.Vector3(), new T.Vector3()]
    for (let t = 0; t < k.count; t++) {
      a.fromArray(p, t * 9)
      b.fromArray(p, t * 9 + 3).sub(a)
      c.fromArray(p, t * 9 + 6).sub(a)
      b.cross(c)
        .normalize()
        .toArray(n, t * 3)
    }
    this.held = Uint32Array.from({ length: k.count }, (_, t) => t).filter((t) => !k.parts[k.part[t]].draped)
    const index = new Uint32Array(this.held.length * 3)
    this.held.forEach((t, i) => index.set([t * 3, t * 3 + 1, t * 3 + 2], i * 3))
    const geometry = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(p, 3))
    geometry.setIndex(new T.BufferAttribute(index, 1))
    this.tree = new MeshBVH(geometry, { indirect: true } as ConstructorParameters<typeof MeshBVH>[1])
    // What the model draws on the ground can reach far beyond the building.
    const box = boxOf(site.points, 2)
    const limit = boxOf(site.points, 25)
    for (let i = 0; i < own * 9; i += 3) {
      const [x, z] = [p[i] + k.origin[0], p[i + 2] + k.origin[2]]
      box.west = Math.max(limit.west, Math.min(box.west, x - 1))
      box.east = Math.min(limit.east, Math.max(box.east, x + 1))
      box.north = Math.max(limit.north, Math.min(box.north, z - 1))
      box.south = Math.min(limit.south, Math.max(box.south, z + 1))
    }
    this.box = box
    const wide = (by: number) => [box.west - by, box.north - by, box.east + by, box.south + by] as const
    this.ground = new Raster(...wide(4), 0.2, (x, z) => walkHeight(x, z) - k.origin[1])
    this.clear = new Raster(...wide(80), 0.25, (x, z) => +streetClear(x, z, 0.3))
    this.reached = this.flood()
    this.draw()
    this.goIn()
    this.look()
  }

  /** Where people can walk to from a road or path. */
  private flood() {
    const { clear, box, site } = this
    const around = { west: box.west - 22, east: box.east + 22, north: box.north - 22, south: box.south + 22 }
    const seen = new Uint8Array(clear.w * clear.h),
      way = new Uint8Array(clear.w * clear.h)
    let queue: number[] = []
    const add = (i: number, x: number, z: number) => {
      if (x < 0 || z < 0 || x >= clear.w || z >= clear.h || seen[i] || !clear.value(i)) return
      seen[i] = 1
      queue.push(i)
    }
    const spread = (i: number) => {
      const [x, z] = [i % clear.w, Math.floor(i / clear.w)]
      for (let dz = -1; dz <= 1; dz++)
        for (let dx = -1; dx <= 1; dx++) add(i + dz * clear.w + dx, x + dx, z + dz)
    }
    const near = (i: number) => {
      const [x, z] = clear.point(i)
      return x > around.west && x < around.east && z > around.north && z < around.south
    }
    for (const { points } of ways)
      for (let i = 1; i < points.length; i++) {
        const [a, b] = [points[i - 1], points[i]]
        if (
          !meet(boxOf([a, b]), { west: clear.x0, north: clear.z0, east: box.east + 80, south: box.south + 80 })
        )
          continue
        const steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2)
        for (let s = 0; s <= steps; s++) {
          const i = clear.index(a[0] + ((b[0] - a[0]) * s) / steps, a[1] + ((b[1] - a[1]) * s) / steps)
          if (i < 0) continue
          way[i] = 1
          if (near(i)) add(i, i % clear.w, Math.floor(i / clear.w))
        }
      }
    while (queue.length) {
      const i = queue.pop()!
      if (near(i)) spread(i)
    }
    // A court may open to a street further off. Look for the way out of each.
    const ring = site.points
    for (let i = 0; i < ring.length; i++) {
      const [a, b] = [ring[i], ring[(i + 1) % ring.length]]
      const long = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let s = 1; s < long; s += 1.5)
        for (const off of [-1.2, 1.2]) {
          const x = a[0] + ((b[0] - a[0]) * s - (b[1] - a[1]) * off) / long,
            z = a[1] + ((b[1] - a[1]) * s + (b[0] - a[0]) * off) / long
          const start = clear.index(x, z)
          if (start < 0 || seen[start] || !clear.value(start)) continue
          queue = [start]
          seen[start] = 1
          let out = false
          let j = 0
          // More than 3000 m2 of open ground are no back garden.
          for (; j < queue.length && !out && j < 48000; j++) {
            out = !!way[queue[j]]
            spread(queue[j])
          }
          if (!out && j < 48000) for (const i of queue) seen[i] = 2
        }
    }
    for (let i = 0; i < seen.length; i++) if (seen[i] === 2) seen[i] = 0
    return seen
  }
  private reach(x: number, z: number) {
    const { clear } = this
    for (const [dx, dz] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const i = clear.index(x + dx * clear.step, z + dz * clear.step)
      if (i >= 0 && this.reached[i]) return true
    }
    return false
  }

  /** Points of view on ground that people reach, near and far, all round and in the courts. */
  private look() {
    const { clear, site, k } = this
    const best = new Map<string, [number, number]>()
    const ring = collisionRing(site)
    const near = boxOf(site.points)
    const far = (x: number, z: number) =>
      Math.sqrt(
        Math.min(
          ...ring.map(([a, b], i) => {
            const [c, d] = ring[(i + 1) % ring.length]
            const t = ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1)
            const s = Math.max(0, Math.min(1, t))
            return (x - a - s * (c - a)) ** 2 + (z - b - s * (d - b)) ** 2
          })
        )
      )
    const [mx, mz] = [(near.west + near.east) / 2, (near.north + near.south) / 2]
    const turn = (x: number, z: number) =>
      Math.floor(
        (Math.atan2((z - mz) / (near.south - near.north), (x - mx) / (near.east - near.west)) / Math.PI) * 9
      )
    const rings = [2.5, 6, 12, 20]
    for (let i = 0; i < this.reached.length; i += 3) {
      if (!this.reached[i]) continue
      const [x, z] = clear.point(i)
      const cell = this.cell(x, z)
      if (cell >= 0 && this.state[cell] !== 1) continue
      const d = far(x, z)
      rings.forEach((want, r) => {
        const off = Math.abs(d - want)
        if (off > want * 0.35) return
        const key = r + ' ' + turn(x, z)
        if (off < (best.get(key)?.[1] ?? Infinity)) best.set(key, [i, off])
      })
    }
    const eye = (x: number, z: number) =>
      this.eyes.push([x - k.origin[0], walkHeight(x, z) - k.origin[1] + 1.7, z - k.origin[2]])
    for (const [i] of best.values()) eye(...clear.point(i))
    // Straight before each side, however the building turns.
    ring.forEach(([ax, az], i) => {
      const [bx, bz] = ring[(i + 1) % ring.length]
      const long = Math.hypot(bx - ax, bz - az)
      if (long < 2.5) return
      for (const off of [7, -7, 4, -4]) {
        const x = (ax + bx) / 2 - ((bz - az) / long) * off,
          z = (az + bz) / 2 + ((bx - ax) / long) * off
        const cell = this.cell(x, z)
        if (far(x, z) < Math.abs(off) - 1 || !this.reach(x, z) || (cell >= 0 && this.state[cell] !== 1))
          continue
        const [u, v] = [x - k.origin[0], z - k.origin[2]]
        if (!this.eyes.some((e) => Math.hypot(e[0] - u, e[2] - v) < 2)) eye(x, z)
        return
      }
    })
    // The far bank and the next street.
    let more = 0
    for (const { points } of ways)
      for (let i = 1; i < points.length && more < 14; i++) {
        const [x, z] = [(points[i - 1][0] + points[i][0]) / 2, (points[i - 1][1] + points[i][1]) / 2]
        const d = Math.hypot(
          Math.max(near.west - x, 0, x - near.east),
          Math.max(near.north - z, 0, z - near.south)
        )
        if (d > 26 && d < 45 && streetClear(x, z)) more = eye(x, z) && more + 1
      }
  }

  private tint = (t: number) => this.k.parts[this.k.part[t]].tint
  private world = (x: number, y: number, z: number) => [
    x + this.k.origin[0],
    y + this.k.origin[1],
    z + this.k.origin[2],
  ]
  private where = (x: number, z: number) => `(${m1(x)}, ${m1(z)})`
  private floor(x: number, z: number) {
    // A tread or a deck counts as the ground for the riser in front of it.
    const { ground } = this
    let top = -Infinity
    for (const [dx, dz] of [
      [0, 0],
      [0.25, 0],
      [-0.25, 0],
      [0, 0.25],
      [0, -0.25],
    ]) {
      const y = ground.at(x + dx, z + dz)
      if (y > top) top = y
    }
    return top
  }

  /** Lines in which level cuts meet the drawn faces, at body height over the ground. */
  private slices(visit: (x: number, z: number, up: number, t: number) => void) {
    const { p, k, box } = this
    const [ox, , oz] = k.origin
    let [low, high] = [Infinity, -Infinity]
    for (let x = box.west; x <= box.east; x += 2)
      for (let z = box.north; z <= box.south; z += 2) {
        const y = this.ground.at(x, z)
        low = Math.min(low, y)
        high = Math.max(high, y)
      }
    const gap = 0.15
    const cut = [0, 0, 0, 0]
    for (let t = 0; t < k.count; t++) {
      const i = t * 9
      const [ax, ay, az, bx, by, bz, qx, qy, qz] = p.subarray(i, i + 9)
      if (Math.max(ax, bx, qx) + ox < box.west || Math.min(ax, bx, qx) + ox > box.east) continue
      if (Math.max(az, bz, qz) + oz < box.north || Math.min(az, bz, qz) + oz > box.south) continue
      const foot = Math.min(ay, by, qy),
        top = Math.max(ay, by, qy)
      if (top < low + 0.1 || foot > high + 1.6 || top - foot < 0.004) continue
      const tint = this.tint(t)
      if (slight.test(tint) && tint !== 'plain') continue
      const levels: number[] = []
      const from = Math.ceil(Math.max(foot, low + 0.1) / gap),
        to = Math.floor(Math.min(top, high + 1.6) / gap)
      for (let l = from; l <= to; l++) levels.push(l * gap)
      if (!levels.length) levels.push((foot + top) / 2)
      for (const y of levels) {
        let n = 0
        for (const [ux, uy, uz, vx, vy, vz] of [
          [ax, ay, az, bx, by, bz],
          [bx, by, bz, qx, qy, qz],
          [qx, qy, qz, ax, ay, az],
        ])
          if (uy > y !== vy > y && n < 4) {
            const s = (y - uy) / (vy - uy)
            cut[n++] = ux + s * (vx - ux) + ox
            cut[n++] = uz + s * (vz - uz) + oz
          }
        if (n < 4) continue
        const steps = Math.max(1, Math.ceil(Math.hypot(cut[2] - cut[0], cut[3] - cut[1]) / 0.06))
        for (let s = 0; s <= steps; s++) {
          const x = cut[0] + ((cut[2] - cut[0]) * s) / steps,
            z = cut[1] + ((cut[3] - cut[1]) * s) / steps
          if (x > box.west && x < box.east && z > box.north && z < box.south) visit(x, z, y, t)
        }
      }
    }
  }

  // The box in cells of 10 cm: the last hard and soft part at body height, whether anything is drawn
  // there at all, and how low and high it stands.
  private w = 0
  private h = 0
  private hard!: Int32Array
  private soft!: Int32Array
  private seen!: Uint8Array
  private wet!: Uint8Array
  private low!: Float32Array
  private high!: Float32Array
  /** Where a person fits between the drawn things, coming from outside: 1 on open ground, 2 in a solid. */
  private state!: Uint8Array
  private solidAt!: (x: number, z: number) => Feature | undefined
  private cell(x: number, z: number) {
    const i = Math.floor((x - this.box.west) / step),
      j = Math.floor((z - this.box.north) / step)
    return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i
  }
  private spot = (i: number): Vec2 => [
    this.box.west + ((i % this.w) + 0.5) * step,
    this.box.north + (Math.floor(i / this.w) + 0.5) * step,
  ]
  private draw() {
    const { box } = this
    this.w = Math.ceil((box.east - box.west) / step)
    this.h = Math.ceil((box.south - box.north) / step)
    const size = this.w * this.h
    this.hard = new Int32Array(size).fill(-1)
    this.soft = new Int32Array(size).fill(-1)
    this.seen = new Uint8Array(size)
    this.wet = new Uint8Array(size)
    this.low = new Float32Array(size).fill(Infinity)
    this.high = new Float32Array(size).fill(-Infinity)
    this.slices((x, z, y, t) => {
      const up = y - this.floor(x, z)
      const i = this.cell(x, z)
      if (!(up > 0.12 && up < 1.6) || i < 0) return
      this.seen[i] = 1
      if (up < 0.35 || this.tint(t) === 'plain') return
      if (leafy.test(this.tint(t))) this.soft[i] = t
      else this.hard[i] = t
      this.low[i] = Math.min(this.low[i], up)
      this.high[i] = Math.max(this.high[i], up)
    })
    const { p, k } = this
    for (let t = 0; t < k.count; t++) {
      if (!this.tint(t).startsWith('water')) continue
      const ring = [0, 3, 6].map((c): Vec2 => [p[t * 9 + c] + k.origin[0], p[t * 9 + c + 2] + k.origin[2]])
      const b = boxOf(ring)
      for (let x = b.west; x <= b.east; x += step)
        for (let z = b.north; z <= b.south; z += step) {
          const i = this.cell(x, z)
          if (i >= 0 && inside(x, z, ring)) this.wet[i] = 1
        }
    }
  }

  /** Metres from each cell to the nearest thing drawn, near enough. */
  private distances() {
    const { w, h, seen } = this
    const far = Float32Array.from(seen, (s) => (s ? 0 : 1e6))
    const pass = (order: number, near: [number, number, number][]) => {
      for (let n = 0; n < w * h; n++) {
        const i = order > 0 ? n : w * h - 1 - n,
          x = i % w
        for (const [dx, dz, long] of near) {
          const j = i + dz * w + dx
          if (x + dx >= 0 && x + dx < w && j >= 0 && j < w * h) far[i] = Math.min(far[i], far[j] + long)
        }
      }
    }
    const [straight, slant] = [step * 0.96, step * 1.36]
    for (const s of [1, -1])
      pass(s, [
        [-s, 0, straight],
        [-s, -s, slant],
        [0, -s, straight],
        [s, -s, slant],
      ])
    return far
  }

  /** Walk in from the edge of the box, 25 cm clear of whatever is drawn but through the solids. */
  private goIn() {
    const { box, site, w, h, seen } = this
    const near = boxOf(site.points, 1.5)
    const pieces = [...regionalFurniture, ...homePieces(near), ...blockPieces(near)].flatMap((f) => {
      const b = boxOf(f.points)
      if (Math.min(b.east - b.west, b.south - b.north) < 0.7 || !meet(b, near)) return []
      // Everybody sees why they stop at the water.
      let water = false
      for (let x = b.west; x < b.east && !water; x += 0.3)
        for (let z = b.north; z < b.south && !water; z += 0.3)
          water = !!this.wet[this.cell(x, z)] && inside(x, z, f.points)
      return water ? [] : [{ f, box: boxOf(f.points, 0.8) }]
    })
    // Most of the ground lies well clear of the outline.
    const close = new Raster(box.west, box.north, box.east, box.south, 0.6, (x, z) => {
      const here = { west: x, east: x, north: z, south: z }
      return +(occupies(x, z, site, 0.8) || pieces.some((p) => meet(p.box, here)))
    })
    this.solidAt = (x, z) => {
      if (!close.at(x, z)) return
      return occupies(x, z, site) ? site : pieces.find(({ f }) => inside(x, z, f.points))?.f
    }
    const tight = new Uint8Array(w * h)
    for (let i = 0; i < seen.length; i++)
      if (seen[i])
        for (let dz = -3; dz <= 3; dz++)
          for (let dx = -3; dx <= 3; dx++) {
            const [x, z] = [(i % w) + dx, Math.floor(i / w) + dz]
            if (dx * dx + dz * dz < 7 && x >= 0 && z >= 0 && x < w && z < h) tight[z * w + x] = 1
          }
    const state = (this.state = new Uint8Array(w * h)),
      queue: number[] = []
    const add = (i: number) => {
      if (state[i] || tight[i]) return
      const [x, z] = this.spot(i)
      if (this.solidAt(x, z)) state[i] = 2
      else if (this.reached[this.clear.index(x, z)] || (close.at(x, z) && streetClear(x, z, 0.05))) state[i] = 1
      else return
      queue.push(i)
    }
    for (let i = 0; i < w * h; i++)
      if (i < w || i >= w * (h - 1) || !(i % w) || i % w === w - 1)
        if (this.reached[this.clear.index(...this.spot(i))]) add(i)
    while (queue.length) {
      const i = queue.pop()!,
        x = i % w
      if (x) add(i - 1)
      if (x < w - 1) add(i + 1)
      if (i >= w) add(i - w)
      if (i < w * (h - 1)) add(i + w)
    }
  }

  private cells(marked: Uint8Array, reach: number, visit: (group: number[]) => void) {
    const { w, h } = this
    for (let first = 0; first < marked.length; first++) {
      if (!marked[first]) continue
      const group = [first]
      marked[first] = 0
      for (let j = 0; j < group.length; j++) {
        const x = group[j] % w,
          z = Math.floor(group[j] / w)
        for (let v = Math.max(0, z - reach); v <= Math.min(h - 1, z + reach); v++)
          for (let u = Math.max(0, x - reach); u <= Math.min(w - 1, x + reach); u++)
            if (marked[v * w + u]) {
              marked[v * w + u] = 0
              group.push(v * w + u)
            }
      }
      visit(group)
    }
  }
  private spread(group: number[]) {
    const spots = group.map(this.spot),
      xs = spots.map((p) => p[0]),
      zs = spots.map((p) => p[1])
    // Length and width along the direction in which the cells lie.
    const [mx, mz] = [xs, zs].map((v) => v.reduce((a, b) => a + b, 0) / v.length)
    let [a, b, c] = [0, 0, 0]
    xs.forEach((x, i) => {
      a += (x - mx) ** 2
      b += (x - mx) * (zs[i] - mz)
      c += (zs[i] - mz) ** 2
    })
    const turn = Math.atan2(2 * b, a - c) / 2
    const [s, t] = [Math.sin(turn), Math.cos(turn)]
    const size = [xs.map((x, i) => x * t + zs[i] * s), xs.map((x, i) => zs[i] * t - x * s)].map(
      (v) => most(v) - least(v) + step
    )
    const near = xs.map((x, i) => Math.hypot(x - mx, zs[i] - mz))
    const middle = near.indexOf(least(near))
    return { long: size[0], wide: size[1], x: xs[middle], z: zs[middle], xs, zs }
  }

  *walkThrough(): Generator<Fault> {
    const { k, hard, soft, low, high } = this
    const free = (i: number) => {
      const [x, z] = this.spot(i)
      return this.reach(x, z) && streetClear(x, z, 0.33)
    }
    type Found = { long: number; wide: number; x: number; z: number; foot: number; top: number; part: number }
    const groups = (layer: Int32Array, reach: number) => {
      const marked = Uint8Array.from(layer, (t, i) => +(t >= 0 && free(i)))
      const found: Found[] = []
      this.cells(marked, reach, (group) => {
        const parts = new Map<number, number>()
        for (const i of group) {
          const part = k.part[layer[i]]
          parts.set(part, (parts.get(part) ?? 0) + 1)
        }
        const main = [...parts].sort((a, b) => b[1] - a[1]).map(([part]) => part)
        const part = main.find((part) => !k.parts[part].owner) ?? main[0]
        // A neighbour with a model of its own has its own report.
        const { owner } = k.parts[part]
        if (owner && buildingDetails.has(this.owners[owner])) return
        const [foot, top] = [least(group.map((i) => low[i])), most(group.map((i) => high[i]))]
        found.push({ ...this.spread(group), foot, top, part })
      })
      return found
    }
    const height = (foot: number, top: number) =>
      `${foot < 0.5 ? 'from the ground' : 'from ' + m1(foot)} to ${top > 1.45 ? 'over 1.5' : m1(top)} m high`
    // Parts from the same lines make one report.
    const report = (found: Found[], name?: string) => {
      const kinds = new Map<string, Found[]>()
      for (const one of found) {
        const { owner, at } = k.parts[one.part]
        const key = owner + source(at).join()
        kinds.set(key, [...(kinds.get(key) ?? []), one])
      }
      return [...kinds.values()].map((all): Fault => {
        const [{ long, wide, x, z, foot, top, part }] = all.sort((a, b) => b.long - a.long)
        const { tint, owner, at } = k.parts[part]
        const more = all.slice(1, 5).map((p) => this.where(p.x, p.z))
        const rest = more.length
          ? `, and ${all.length - 1} more: ${more.join(' ')}${all.length > 5 ? ' ...' : ''}`
          : ''
        return {
          kind: 'WALK',
          id: this.owners[owner],
          size: long,
          at: [x, z],
          text: `${name ?? tint}, ${m1(long)} by ${m1(wide)} m, ${height(foot, top)}, at ${this.where(x, z)}${rest}`,
          source: source(at),
        }
      })
    }
    // One walks round a single post or a flower pot, and small plants bend.
    yield* report(
      groups(hard, 3).filter(({ long, foot, top }) => long >= (top - foot < 0.2 ? 1.4 : top < 0.9 ? 0.9 : 0.5))
    )
    yield* report(
      groups(soft, 2).filter(
        ({ long, wide, foot, top }) => long >= 1.2 && wide >= 0.9 && top >= 1.2 && foot < 0.7
      ),
      'a shrub'
    )
  }

  *blocked(): Generator<Fault> {
    const { site, state, w, h } = this
    const beside = (i: number) =>
      [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1].map((d) => i + d).filter((j) => j >= 0 && j < w * h)
    const depth = new Uint8Array(w * h)
    let edge: number[] = []
    for (let i = 0; i < w * h; i++)
      if (state[i] === 2 && beside(i).some((j) => state[j] === 1)) {
        depth[i] = 1
        edge.push(i)
      }
    for (let d = 2; edge.length && d < 250; d++) {
      const next: number[] = []
      for (const i of edge)
        for (const j of beside(i))
          if (state[j] === 2 && !depth[j]) {
            depth[j] = d
            next.push(j)
          }
      edge = next
    }
    const room = this.distances()
    // For each cell the narrowest place on the widest way in.
    const neck = new Int32Array(w * h).fill(-1),
      width = new Float32Array(w * h).fill(-1)
    const levels: number[][] = []
    const push = (i: number, free: number, from: number) => {
      if (free <= width[i]) return
      width[i] = free
      neck[i] = from
      ;(levels[Math.floor(free / step)] ??= []).push(i)
    }
    for (let i = 0; i < w * h; i++) if (depth[i] === 1) push(i, room[i], i)
    for (let l = levels.length - 1; l >= 0; l--)
      for (let i = levels[l]?.pop(); i !== undefined; i = levels[l].pop()) {
        const free = width[i]
        if (Math.floor(free / step) !== l) continue
        for (const j of beside(i))
          if (state[j] === 2) push(j, Math.min(free, room[j]), room[j] < free ? j : neck[i])
      }
    const found: Fault[] = []
    this.cells(
      Uint8Array.from(depth, (d) => +(d > 0)),
      1,
      (group) => {
        // The body of a walker reaches a little further, up to the drawn wall.
        const deep = most(group.map((i) => depth[i])) * step + 0.25,
          area = group.length * step * step
        if (deep < 0.6 || area < 0.5) return
        const { long } = this.spread(group)
        const at = group.reduce((a, b) => (depth[b] > depth[a] ? b : a))
        const [x, z] = this.spot(at)
        const owner = this.solidAt(x, z)
        const outline = !owner || owner === site
        // Nobody expects to walk between cycle stands or into a bush.
        if (!outline && !group.some((i) => room[i] > 0.8)) return
        const middle = group.reduce((a, b) => (room[b] > room[a] ? b : a)),
          gap = neck[middle],
          wide = room[gap] * 2
        const way = `${m1(wide)} m wide at ${this.where(...this.spot(gap))}`
        const far = deep > 25 ? 'over 25' : m1(deep)
        found.push({
          kind: 'BLOCKED',
          id: site.id,
          size: area,
          at: deep > 3 ? this.spot(gap) : [x, z],
          text:
            area > 60 && deep > 6 && wide < room[middle] * 1.4
              ? `the drawn walls have a gap ${way}, and ${m1(area)} m2 inside lie open to the eye`
              : `${m1(area)} m2 of open ground are solid, ${m1(long + 0.5)} m long. ${outline ? 'The outline' : owner.id} stops people up to ${far} m short of ${this.where(x, z)}${deep > 3 ? `. The way in is ${way}` : ''}`,
          source: [],
          solid: outline ? undefined : owner,
        })
      }
    )
    yield* found
  }

  private ray = new T.Ray()
  private hit(from: Vec, to: Vec, far = 200) {
    this.ray.origin.fromArray(from)
    this.ray.direction.fromArray(to)
    const hit = this.tree.raycastFirst(this.ray, T.DoubleSide, 0.001, far)
    return hit && { t: this.held[hit.faceIndex!], distance: hit.distance }
  }
  private facing = (t: number, d: Vec) =>
    this.n[t * 3] * d[0] + this.n[t * 3 + 1] * d[1] + this.n[t * 3 + 2] * d[2]
  private static around: Vec[] = [
    [0, 1, 0],
    ...[0.05, 0.7].flatMap((up) =>
      Array.from({ length: 8 }, (_, i): Vec => {
        const [a, c] = [(i * Math.PI) / 4 + 0.2, Math.sqrt(1 - up * up)]
        return [Math.cos(a) * c, up, Math.sin(a) * c]
      })
    ),
  ]
  /** How much of what one sees from here is the back of something: nearly all inside a wall or a roof. */
  private hidden([x, y, z]: Vec) {
    let backs = 0
    for (const d of Scene.around) {
      const hit = this.hit([x, y, z], d)
      if (hit && this.k.parts[this.k.part[hit.t]].kind === 'tri' && this.facing(hit.t, d) > 0) backs++
    }
    return backs / Scene.around.length
  }

  *holes(): Generator<Fault> {
    const { p, k, own, site } = this
    let top = -Infinity
    for (let i = 1; i < own * 9; i += 3) top = Math.max(top, p[i])
    const ring = site.points.map(([x, z]): Vec2 => [x - k.origin[0], z - k.origin[2]])
    // Whoever stands in an open hall sees nothing but the backs of its walls.
    const views = this.eyes
      .filter((eye) => this.hidden(eye) < 0.45)
      .map((eye) => {
        const middle = Math.atan2(-eye[2], -eye[0])
        let [left, right, near] = [Infinity, -Infinity, Infinity]
        for (const [x, z] of ring) {
          const turn = Math.atan2(z - eye[2], x - eye[0]) - middle,
            a = Math.atan2(Math.sin(turn), Math.cos(turn))
          left = Math.min(left, a)
          right = Math.max(right, a)
          near = Math.min(near, Math.hypot(x - eye[0], z - eye[2]))
        }
        if (inside(eye[0], eye[2], ring)) [left, right] = [-Math.PI, Math.PI]
        const up = Math.min(1.2, Math.atan2(top - eye[1], Math.max(1, near)))
        return { eye, middle, left: left - 0.03, right: right + 0.03, up, step: 0.27 / Math.max(4, near + 2) }
      })
    type View = (typeof views)[number]
    /** The surface in this direction if it is the inside of the building. */
    const look = ({ eye, middle }: View, a: number, e: number, given?: Map<number, number>) => {
      const c = Math.cos(e)
      const to: Vec = [Math.cos(middle + a) * c, Math.sin(e), Math.sin(middle + a) * c]
      const hit = this.hit(eye, to)
      if (!hit || hit.t >= own || hit.distance < 0.4) return
      const { t, distance } = hit
      if (k.parts[k.part[t]].kind !== 'tri' || this.facing(t, to) < 0.03) return
      if (leafy.test(this.tint(t)) || slight.test(this.tint(t))) return
      // A face that is only wound the wrong way still shows, so its neighbours decide.
      const missed = given?.get(t) ?? 0
      if (missed > 5) return
      const at = (r: number): Vec => [eye[0] + to[0] * r, eye[1] + to[1] * r, eye[2] + to[2] * r]
      if (this.hidden(at(distance - 0.05)) < enclosed) {
        given?.set(t, missed + 1)
        return
      }
      // The lawn hides the foot of a wall which reaches down into a slope.
      const [ox, oy, oz] = k.origin
      for (let r = distance; r > 0; r--) {
        const [x, y, z] = at(r)
        if (y + oy < terrainHeight(x + ox, z + oz) - 0.05) return
      }
      return { t, distance, at }
    }
    const rays = views.reduce((s, v) => s + ((v.right - v.left) * Math.max(0, v.up + 0.1)) / v.step ** 2, 0)
    const wider = Math.max(1, Math.sqrt(rays / 70000))
    type Seen = { view: View; a: number; e: number; t: number; spot: Vec; count: number; distance: number }
    const holes: { spot: Vec; views: Map<View, Seen> }[] = []
    for (const view of views) {
      const { left, right, up } = view
      const s = view.step * wider
      const given = new Map<number, number>()
      for (let a = left; a <= right; a += s) {
        for (let e = -0.1; e <= up; e += s) {
          const seen = look(view, a, e, given)
          if (!seen) continue
          const spot = seen.at(seen.distance)
          let hole = holes.find((h) => Math.hypot(...h.spot.map((q, i) => q - spot[i])) < 4)
          if (!hole) holes.push((hole = { spot, views: new Map() }))
          const known = hole.views.get(view)
          if (known) known.count++
          else hole.views.set(view, { view, a, e, t: seen.t, spot, count: 1, distance: seen.distance })
        }
      }
    }
    /** How far off the opening is through which one sees this surface. */
    const opening = ({ distance, at }: { distance: number; at: (r: number) => Vec }) => {
      let r = distance - 0.05
      while (r > 0.4 && this.hidden(at(r)) >= enclosed) r -= 0.2
      return r
    }
    const gaps: (Fault & { side: number; at: Vec })[] = []
    for (const { views } of holes) {
      const size = ({ count, view, distance }: Seen) => count * (view.step * wider * distance) ** 2
      const best = [...views.values()].sort((a, b) => size(b) - size(a)).slice(0, 2)
      let found: { area: number; side: number; seen: Seen; a: number; e: number } | undefined
      for (const seen of best) {
        // Look again round the first ray, in steps that are a hand wide at the opening.
        const first = look(seen.view, seen.a, seen.e)
        if (!first) continue
        const s = hand / opening(first),
          half = 16
        const wide = half * 2 + 1
        const square = new Uint8Array(wide * wide)
        let [area, side, a, e] = [0, 0, 0, 0]
        const given = new Map<number, number>()
        for (let i = 0; i < wide * wide; i++) {
          const [u, v] = [(i % wide) - half, Math.floor(i / wide) - half]
          const c = Math.max(0.3, Math.cos(seen.e))
          if (!look(seen.view, seen.a + (u * s) / c, seen.e + v * s, given)) continue
          area++
          // The side of the largest open square that ends here.
          square[i] =
            u > -half && v > -half ? 1 + Math.min(square[i - 1], square[i - wide], square[i - wide - 1]) : 1
          if (square[i] > side) {
            side = square[i]
            a = seen.a + ((u - (side - 1) / 2) * s) / c
            e = seen.e + (v - (side - 1) / 2) * s
          }
        }
        if (side * hand > (found?.side ?? 0)) found = { area: area * hand ** 2, side: side * hand, seen, a, e }
      }
      if (!found) continue
      const { side, area, seen, a, e } = found
      const centre = look(seen.view, a, e)
      if (!centre) continue
      const r = opening(centre)
      // From further off a small gap is lost among the shadows.
      if (side < Math.max(3 * hand - 0.01, r * 0.02)) continue
      const deep = centre.distance - r
      const [x, y, z] = this.world(...centre.at(r)),
        eye = this.world(...seen.view.eye)
      if (deep < 0.4) continue
      const beyond = this.hidden(centre.at(centre.distance + 0.05))
      const under = this.hit(centre.at(centre.distance - 0.3), [0, -1, 0], 3.5)
      const flat = Math.abs(this.n[centre.t * 3 + 1])
      // Both sides of a face are drawn, so nobody notices a wall that is wound the wrong way. The
      // roof is over the far side of such a wall, and over the near side of one seen from indoors.
      const roofed = (r: number) => {
        const hit = this.hit(centre.at(r), [0, 1, 0], 40)
        return !!hit && hit.t < own
      }
      if (flat < 0.3 && !roofed(centre.distance - 0.7) && roofed(centre.distance + 0.7)) continue
      if (flat < 0.3 && deep < 1.5 && (beyond > 0.3 || side < 0.6)) continue
      if (area < 0.3) continue
      // Over the head of a wall one sees the same dark underside of the roof as under its eaves,
      // and a balcony under the roof has a floor.
      const floored = under && this.n[under.t * 3 + 1] > 0.95
      const [ux, , uz] = this.world(...centre.at(centre.distance - 0.3))
      // A shed for cycles has a roof and no walls.
      const [sx, sy, sz] = centre.at(centre.distance - 0.6)
      const sides = Array.from({ length: 8 }, (_, i) => {
        const hit = this.hit(
          [sx, sy - 0.3, sz],
          [Math.cos((i * Math.PI) / 4), 0, Math.sin((i * Math.PI) / 4)],
          40
        )
        return hit && hit.t < own ? 0 : 1
      }).reduce<number>((a, b) => a + b, 0)
      if (flat > 0.3 && sides > 3 && y - foundationLevel(site) < 4) continue
      if (flat > 0.3 && (deep < 2 || floored || this.reach(ux, uz))) continue
      const part = k.parts[k.part[centre.t]]
      gaps.push({
        kind: 'HOLE',
        id: site.id,
        size: area,
        side,
        at: [x, y, z],
        eye,
        text: `one sees the inside of ${part.tint} through a gap at (${m1(x)}, ${m1(z)}), ${m1(y - foundationLevel(site))} m up: ${m2(side)} m wide at least, ${m1(area)} m2 in all and ${m1(deep)} m deep. Look from ${this.where(eye[0], eye[2])}`,
        source: source(part.at),
      })
    }
    // From several sides one looks into the same gap.
    const shown: typeof gaps = []
    for (const gap of gaps.sort((a, b) => b.side - a.side))
      if (!shown.some(({ at }) => Math.hypot(...at.map((q, i) => q - gap.at[i])) < 3)) shown.push(gap)
    yield* shown
  }

  *flicker(): Generator<Fault> {
    const { p, n, k, own } = this
    // Faces by plane. A face from `tri` shows on both sides, one of a box or a cylinder outwards only.
    const planes = new Map<string, number[]>()
    const area = (t: number) => {
      const i = t * 9
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = p.subarray(i, i + 9)
      const [ux, uy, uz, vx, vy, vz] = [bx - ax, by - ay, bz - az, cx - ax, cy - ay, cz - az]
      return Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2
    }
    for (let t = 0; t < k.count; t++) {
      const part = k.parts[k.part[t]]
      if (
        part.draped ||
        part.kind === 'plain' ||
        part.kind === 'bal' ||
        leafy.test(part.tint) ||
        part.tint.startsWith('blades')
      )
        continue
      if (area(t) < 0.004) continue
      let [x, y, z] = n.subarray(t * 3, t * 3 + 3)
      const sign = Math.abs(x) > 1e-3 ? Math.sign(x) : Math.abs(z) > 1e-3 ? Math.sign(z) : Math.sign(y)
      x *= sign
      y *= sign
      z *= sign
      const d = x * p[t * 9] + y * p[t * 9 + 1] + z * p[t * 9 + 2]
      const key = [x, y, z].map((v) => Math.round(v * 100)).join() + ' ' + Math.round(d / 0.02)
      const list = planes.get(key)
      if (list) list.push(t)
      else planes.set(key, [t])
    }
    type Pair = {
      size: number
      count: number
      at: Vec
      eye: Vec
      gap: number
      a: number
      b: number
      best: number
    }
    const pairs = new Map<string, Pair>()
    // Most coplanar faces lie inside something. A few of each sort tell enough.
    const unseen = new Map<string, number>()
    for (const list of planes.values()) {
      if (list.length < 2) continue
      const normal = new T.Vector3().fromArray(n, list[0] * 3)
      const u = new T.Vector3(Math.abs(normal.y) > 0.9 ? 1 : 0, Math.abs(normal.y) > 0.9 ? 0 : 1, 0)
          .cross(normal)
          .normalize(),
        v = normal.clone().cross(u)
      const faces = list
        .map((t) => {
          const ring = [0, 1, 2].map((c): Vec2 => {
            const i = t * 9 + c * 3
            return [p[i] * u.x + p[i + 1] * u.y + p[i + 2] * u.z, p[i] * v.x + p[i + 1] * v.y + p[i + 2] * v.z]
          })
          if (
            (ring[1][0] - ring[0][0]) * (ring[2][1] - ring[0][1]) <
            (ring[1][1] - ring[0][1]) * (ring[2][0] - ring[0][0])
          )
            ring.reverse()
          return { t, ring, ...boxOf(ring) }
        })
        .sort((a, b) => a.west - b.west)
      for (let i = 0; i < faces.length; i++)
        for (let j = i + 1; j < faces.length && faces[j].west < faces[i].east; j++) {
          const [a, b] = [faces[i], faces[j]]
          if (a.t >= own && b.t >= own) continue
          if (a.south <= b.north || b.south <= a.north) continue
          const [one, two] = [k.part[a.t], k.part[b.t]]
          if (one === two || alike(k.parts[one].tint, k.parts[two].tint)) continue
          const patch = clip(a.ring, b.ring)
          const size = Math.abs(area2(patch))
          if (size < 0.004) continue
          const [mu, mv] = [0, 1].map((c) => patch.reduce((s, q) => s + q[c], 0) / patch.length)
          // Height of each face over the plane at the middle of the patch.
          const off = [a.t, b.t].map((t) => {
            const [nx, ny, nz] = n.subarray(t * 3, t * 3 + 3)
            const o = [mu * u.x + mv * v.x, mu * u.y + mv * v.y, mu * u.z + mv * v.z]
            const rise = nx * normal.x + ny * normal.y + nz * normal.z
            return ((p[t * 9] - o[0]) * nx + (p[t * 9 + 1] - o[1]) * ny + (p[t * 9 + 2] - o[2]) * nz) / rise
          })
          // The depth buffer tells 0.5 mm apart up to about 25 m, and 2 mm up to 50 m.
          const gap = Math.abs(off[0] - off[1])
          if (gap > (size > 0.4 ? 0.002 : 0.0005)) continue
          const key = [one, two]
            .map((part) => k.parts[part].tint + ' ' + k.parts[part].owner)
            .sort()
            .join()
          const sort = key + [this.line(one), this.line(two)].sort().join()
          if ((unseen.get(sort) ?? 0) > 20) continue
          const at = (h: number): Vec => [
            mu * u.x + mv * v.x + normal.x * h,
            mu * u.y + mv * v.y + normal.y * h,
            mu * u.z + mv * v.z + normal.z * h,
          ]
          for (const side of [1, -1]) {
            const shows = (t: number, part: number) =>
              k.parts[part].kind === 'tri' ||
              (n[t * 3] * normal.x + n[t * 3 + 1] * normal.y + n[t * 3 + 2] * normal.z) * side > 0
            if (!shows(a.t, one) || !shows(b.t, two)) continue
            const front = side > 0 ? Math.max(...off) : Math.min(...off)
            const spot = at(front + side * 0.004)
            const eye = this.visible(spot, [normal.x * side, normal.y * side, normal.z * side])
            if (!eye) {
              unseen.set(sort, (unseen.get(sort) ?? 0) + 1)
              continue
            }
            unseen.set(sort, -1000)
            const pair = pairs.get(key) ?? { size: 0, count: 0, at: spot, eye, gap: 0, a: one, b: two, best: 0 }
            pair.size += size
            pair.count++
            pair.gap = Math.max(pair.gap, gap)
            if (size > pair.best) Object.assign(pair, { best: size, at: spot, eye, a: one, b: two })
            pairs.set(key, pair)
            break
          }
        }
    }
    for (const { size, count, at, eye, gap, a, b, best } of pairs.values()) {
      if (size < 0.1 || best < 0.05) continue
      const [x, y, z] = this.world(...at)
      const [one, two] = [k.parts[a], k.parts[b]]
      yield {
        kind: 'FLICKER',
        id: this.site.id,
        size,
        at: [x, y, z],
        eye: this.world(...eye),
        text: `${m2(size)} m2 of ${one.tint} and ${two.tint} in one plane${count > 2 ? ` in ${count} pieces` : ''}, ${(gap * 1000).toFixed(1)} mm apart, the largest at (${m1(x)}, ${m1(z)}), ${m1(y - foundationLevel(this.site))} m up`,
        source: [...source(one.at).slice(0, 2), '|', ...source(two.at).slice(0, 2)],
      }
    }
  }
  private lines = new Map<number, string>()
  private line(part: number) {
    let known = this.lines.get(part)
    if (known === undefined) this.lines.set(part, (known = source(this.k.parts[part].at)[0] ?? ''))
    return known
  }
  /** Whether somebody on the ground sees this side of a face. */
  private visible(at: Vec, normal: Vec) {
    for (const eye of this.eyes) {
      const to: Vec = [eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]]
      const long = Math.hypot(...to)
      to[0] /= long
      to[1] /= long
      to[2] /= long
      if (to[0] * normal[0] + to[1] * normal[1] + to[2] * normal[2] < 0.1) continue
      if (!this.hit(at, to, long)) return eye
    }
  }
}

const area2 = (ring: Vec2[]) =>
  ring.reduce((s, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return s + a * d - b * c
  }, 0) / 2
/** The part of a triangle within another. Both run the same way round. */
function clip(ring: Vec2[], by: Vec2[]) {
  let out = ring
  for (let i = 0; i < 3 && out.length; i++) {
    const [a, b] = [by[i], by[(i + 1) % 3]]
    const side = ([x, y]: Vec2) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])
    const next: Vec2[] = []
    out.forEach((q, j) => {
      const r = out[(j + 1) % out.length],
        [s, t] = [side(q), side(r)]
      if (s >= 0) next.push(q)
      if (s * t < 0) next.push([q[0] + ((r[0] - q[0]) * s) / (s - t), q[1] + ((r[1] - q[1]) * s) / (s - t)])
    })
    out = next
  }
  return out
}
/** Two shades that nobody can tell apart do not flicker. */
function alike(a: string, b: string) {
  if (a === b) return true
  const [[f, c], [g, d]] = [a, b].map((tint) => {
    const i = tint.indexOf(':')
    return i < 0 ? ['matte', tint] : [tint.slice(0, i), tint.slice(i + 1)]
  })
  const pale = /^(stone|portland)$/
  if ((f !== g && !(pale.test(f) && pale.test(g))) || !/^#\w{6}$/.test(c) || !/^#\w{6}$/.test(d)) return false
  return [1, 3, 5].every(
    (i) => Math.abs(parseInt(c.slice(i, i + 2), 16) - parseInt(d.slice(i, i + 2), 16)) < 12
  )
}

const json = process.argv.includes('--json')
const wanted = process.argv.slice(2).filter((arg) => !arg.startsWith('--'))
if (!wanted.length) console.log('Give one or more building IDs.')
for (const id of wanted) {
  const site = region.buildings.find((b) => b.id === id)
  if (!site) {
    console.log(id, 'is no building of the region')
    continue
  }
  const begun = performance.now()
  const faults = await check(site).catch((error: Error) => {
    // One model that cannot be painted must not hide what the others have.
    console.error(id, 'cannot be checked:', error.stack)
    process.exitCode = 1
    return []
  })
  const order: Kind[] = ['WALK', 'BLOCKED', 'HOLE', 'FLICKER']
  faults.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || b.size - a.size)
  const name = buildingDetails.get(id)?.name ?? site.tags.name ?? 'home without a model'
  if (json) {
    const plain = faults.map(({ solid, ...fault }) => fault)
    console.log(JSON.stringify({ id, name, seconds: (performance.now() - begun) / 1000, faults: plain }))
    continue
  }
  console.log(`${id} ${name}: ${faults.length ? faults.length + ' to look at' : 'nothing found'}`)
  const told = { WALK: 0, BLOCKED: 0, HOLE: 0, FLICKER: 0 }
  for (const fault of faults) {
    const count = faults.filter((f) => f.kind === fault.kind).length
    if (++told[fault.kind] > 8) {
      if (told[fault.kind] === 9) console.log(`  ${fault.kind.padEnd(8)}and ${count - 8} smaller ones`)
      continue
    }
    console.log(`  ${fault.kind.padEnd(8)}${fault.id === id ? '' : fault.id + ': '}${fault.text}`)
    if (fault.source.length)
      console.log('          ' + fault.source.join(' < ').replaceAll(' < | < ', '  and  '))
  }
}
