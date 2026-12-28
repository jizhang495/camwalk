// Run from the repository root. This is an offline pass over the actual
// painters. Only the compact index and the requested tiles reach WebGL.
import '../region/modelSources.mts'
import { sourceKey, tileName, upToDate } from './inputs'
import { mkdirSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Feature } from '../../client/src/geo'
import type { TriangleSink } from './types'
import type { Kit as Painter } from '../../client/src/three/kit'
import { TileEncoder } from './encode'
import { parseHorizon } from '../../client/src/three/horizonData'

const sample = process.argv.includes('--sample')
const pilot = process.argv.includes('--pilot')
const target = sample ? 'test-results/realism/horizon/sample' : 'client/public/assets/horizon'
const source = sample || pilot ? undefined : sourceKey()
if (source && !process.argv.includes('--force') && upToDate(target, source)) {
  console.log('Distant scenery is up to date.')
  process.exit(0)
}

const { buildingDetails } = await import('../../client/src/three/blocks')
const { Kit, rigid } = await import('../../client/src/three/kit')
const { coreModels } = await import('../../client/src/three/Architecture')
const { benetChurch } = await import('../../client/src/three/BenetStreet')
const { regionalModels, outerWood } = await import('../../client/src/three/Region')
const { placeWays, places } = await import('../../client/src/three/regional/places')
const { painters } = await import('../../client/src/three/regional/placePainters')
const { foundationLevel } = await import('../../client/src/three/foundations')
const { chapelOpenings, towerOpenings } = await import('./inlays')
const { collegeMasonry } = await import('../../client/src/three/Pembroke')
const { gate, collegeYaw } = await import('../../client/src/three/pembrokePlan')
const { reduceBuilding } = await import('./building')
const { reduceSilhouette } = await import('./silhouette')
const { canopyCells, reduceTree } = await import('./canopy')
const { locateStreet, reduceSquare } = await import('./streets')
const { reduceLandscape } = await import('./landscape')
const { reduceCentre } = await import('./centre')
const { withinCity, terrainGrids } = await import('../../shared')
await buildingDetails.loadAll()

const width = 216,
  errors = [1.8, 0.34]
mkdirSync(target, { recursive: true })
type Job = {
  key: string
  id: string
  category: string
  draw: (sinks: TriangleSink[]) => void
}
const grid = new Map<string, Job[]>()
function add(x: number, z: number, job: Job) {
  const i = Math.floor(x / width),
    j = Math.floor(z / width)
  const tile = i + ',' + j
  if (sample && !['6,5', '5,4', '-1,-1', '-1,-3', '7,4', '0,-3', '9,5', '0,-1', '0,1'].includes(tile)) return
  if (pilot) {
    const west = (i + 0.5) * width,
      south = (j + 0.5) * width
    if (Math.hypot(west - 954, south - 992) > 1500 && Math.hypot(west + 192, south + 896) > 1500) return
  }
  if (!grid.has(tile)) grid.set(tile, [])
  grid.get(tile)!.push(job)
}
function structure(key: string, id: string, paint: (k: Painter) => void, building?: Feature): Job {
  return {
    key,
    id,
    category: 'buildings',
    draw(sinks) {
      const k = new Kit()
      paint(k)
      if (building) reduceSilhouette(k, building, errors[0], sinks[0])
      else reduceBuilding(k, id, errors[0], sinks[0])
      reduceBuilding(k, id, errors[1], sinks[1])
    },
  }
}
function centre(f: Feature) {
  let w = Infinity,
    n = Infinity,
    e = -Infinity,
    s = -Infinity
  for (const [x, z] of f.points) {
    w = Math.min(w, x)
    n = Math.min(n, z)
    e = Math.max(e, x)
    s = Math.max(s, z)
  }
  return [(w + e) / 2, (n + s) / 2] as const
}
function ground(key: string, id: string, paint: (sink: TriangleSink) => void): Job {
  return {
    key,
    id,
    category: 'ground',
    draw: ([low, high]) =>
      paint((a, b, c, rgb) => {
        low(a, b, c, rgb)
        high(a, b, c, rgb)
      }),
  }
}
function addBuildings({
  key,
  buildings,
  paint,
}: {
  key: string
  buildings: readonly Feature[]
  paint: (k: Painter, b: Feature) => void
}) {
  for (const b of buildings) {
    add(
      ...centre(b),
      structure(key, b.id, (k) => rigid(k, foundationLevel(b), () => paint(k, b)), b)
    )
  }
}
for (const group of coreModels()) addBuildings(group)
for (const group of regionalModels()) {
  addBuildings(group)
  const { key } = group
  for (const span of group.spans) {
    const { f, rail } = span
    const name = !rail && placeWays.get(f.id)
    const owner = name && places.get(name)?.bounds && !painters.get(name)?.ribbon ? 'place:' + name : key
    locateStreet(span, width, (x, z, paint) => add(x, z, ground(owner, f.id, paint)))
  }
  for (const f of group.squares)
    add(
      ...centre(f),
      ground(key, f.id, (sink) => reduceSquare(f, sink))
    )
}
add(-65.5, -87.075, structure('kings', 'w164848633', chapelOpenings))
add(51, -147.76, structure('mary', 'w26344507', towerOpenings))
add(56.8, 31.64, structure('benet', 'w134521042', benetChurch))
// Five adjoining footprints share the same rotated court and foundation.
// Only the street model needs the garden, collision and inward panorama.
add(
  gate[0],
  gate[1],
  structure('pembroke', 'w136601302', (k) => {
    k.at(gate[0], 0, gate[1], collegeYaw, () => collegeMasonry(k))
  })
)
for (const [key, trees] of canopyCells(outerWood)) {
  for (const tree of trees)
    add(...tree.point, {
      key,
      id: tree.id,
      category: 'trees',
      draw(sinks) {
        for (let i = 0; i < errors.length; i++) reduceTree(tree, errors[i], sinks[i])
      },
    })
}

// The static central floor uses its own tiled cull. A lowered copy of the
// broadest surfaces can share the permanent land indices beneath it.
reduceCentre((a, b, c, rgb) =>
  add(
    (a[0] + b[0] + c[0]) / 3,
    (a[2] + b[2] + c[2]) / 3,
    ground('land', 'centre', (sink) => sink(a, b, c, rgb))
  )
)
const counts: Record<string, number[]> = {}
// Include open fields and the ground between buildings. There is no need
// for a second texture or a second landscape draw for the distant survey.
const extent = terrainGrids[0]
for (let j = Math.floor(extent.z / width); j < extent.south / width; j++) {
  for (let i = Math.floor(extent.x / width); i < extent.east / width; i++) {
    const x = i * width,
      z = j * width
    if (!grid.has(i + ',' + j) && !withinCity(x + width / 2, z + width / 2)) continue
    add(
      x,
      z,
      ground('land', 'land', (sink) => reduceLandscape(x, z, width, sink))
    )
  }
}
const totals = errors.map(() => ({ bytes: 0, triangles: 0, peak: 0 }))
const records = []
const filesInUse = new Set<string>()
let progress = 0
const started = performance.now()
for (const [tile, jobs] of grid) {
  const levels = errors.map(() => new TileEncoder())
  for (const job of jobs) {
    const before = levels.map((t) => t.triangles)
    try {
      job.draw(levels.map((t) => t.sink(job.key)))
    } catch (e) {
      throw new Error('Horizon ' + tile + ' ' + job.key + ' ' + job.id, { cause: e })
    }
    const stats = (counts[job.category] ??= [0, 0, 0])
    stats[0]++
    const added = levels.map((t, i) => t.triangles - before[i])
    for (let i = 0; i < errors.length; i++) stats[i + 1] += added[i]
    if (sample && /^(w5639400|w164848633|w26344507|w158913949)$/.test(job.id))
      console.log(job.id, job.key, added)
  }
  if (levels.some((t) => t.triangles)) {
    const detail = levels[1].finish()
    const files = [levels[0].triangles ? levels[0].finish() : detail, detail]
    const bounds = detail.bounds.map((v, i) =>
      i < 3 ? Math.min(v, files[0].bounds[i]) : Math.max(v, files[0].bounds[i])
    )
    const data = files.map(({ bytes, triangles, memory }, i) => {
      const hash = tileName(bytes)
      const file = hash + '.bin'
      writeFileSync(join(target, file), bytes)
      filesInUse.add(file)
      const stats = totals[i]
      stats.bytes += bytes.length
      stats.triangles += triangles
      stats.peak = Math.max(stats.peak, bytes.length)
      return [hash, memory]
    })
    records.push([bounds, ...data])
  }
  if (++progress % 20 === 0 || sample)
    console.log(
      progress + '/' + grid.size,
      tile,
      levels.map((t) => t.triangles),
      Math.round(performance.now() - started) + 'ms'
    )
}
console.log(records.length, 'tiles', counts, totals)
// Keep the last complete index valid until all of its replacements exist.
const index = { version: 1, source, errors, tiles: records }
if (!parseHorizon(index).length) throw new Error('No horizon tiles produced')
writeFileSync(join(target, 'index.tmp'), JSON.stringify(index))
renameSync(join(target, 'index.tmp'), join(target, 'index.json'))
for (const old of readdirSync(target)) {
  if (/^[a-f0-9]{16}\.bin$/.test(old) && !filesInUse.has(old)) unlinkSync(join(target, old))
}
