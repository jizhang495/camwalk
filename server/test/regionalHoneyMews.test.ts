import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'
import { inside, ports } from '../../client/src/three/regional/honeyMewsPlan'
import {
  bays,
  endGate,
  endWall,
  flights,
  hillWalls,
  lane,
  linkWall,
  pound,
  sideWall,
  terraceWalls,
} from '../../client/src/three/regional/places/plans/honeyMews'
import front from '../../client/src/three/blocks/w146351814'
import end from '../../client/src/three/blocks/w192246621'
import middle from '../../client/src/three/blocks/w192246622'
import east from '../../client/src/three/blocks/w192246620'
import court from '../../client/src/three/blocks/w146357406'
import slated from '../../client/src/three/blocks/w146623244'
import last from '../../client/src/three/blocks/w146623234'
import second from '../../client/src/three/blocks/w146623235'
import first from '../../client/src/three/blocks/w146196554'

type P = [number, number, number]
const models = [front, end, middle, east, court, slated, last, second, first]

/** Record a model in map coordinates. Every frame here turns about Y only. */
function survey(model: (typeof models)[number]) {
  const site = region.buildings.find((f) => f.id === model.id)!
  const k = new Kit('building'),
    faces: P[][] = [],
    signs: string[] = []
  let frame = { x: 0, y: 0, z: 0, yaw: 0 },
    triangles = 0
  const place = ([x, y, z]: P): P => {
    const c = Math.cos(frame.yaw),
      s = Math.sin(frame.yaw)
    return [frame.x + x * c + z * s, frame.y + y, frame.z - x * s + z * c]
  }
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame
    const [u, v, w] = place([x, y, z])
    frame = { x: u, y: v, z: w, yaw: parent.yaw + yaw }
    paint()
    frame = parent
  }
  k.tri = (a, b, c, finish) => {
    triangles++
    const ring = [a, b, c].map((p) => place(p as P))
    if (!ring.flat().every(Number.isFinite)) assert.fail(`${model.id} ${finish}`)
    if (/^(slate|asphalt):/.test(finish)) faces.push(ring)
  }
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    if (!(Math.min(w, h, d) > 0) || ![x, y, z].every(Number.isFinite)) assert.fail(`${model.id} ${finish} ${[x, y, z, w, h, d]}`)
  }
  k.cyl = (_x, _y, _z, _t, _b, _h, _c, sides = 12) => void (triangles += sides * 4)
  k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
    triangles += sides * 4
    if (![x, y, z, X, Y, Z].every(Number.isFinite)) assert.fail(`${model.id} rod`)
  }
  k.ball = () => void (triangles += 80)
  k.sign = (_x, _y, _z, _w, _h, text) => void signs.push(text)
  assert.equal(model.mass!(k, site), true)
  return { site, faces, signs, triangles }
}
const onPlot = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length]
    return az > z !== bz > z && x < ax + ((bx - ax) * (z - az)) / (bz - az) ? !odd : odd
  }, false)
const within = (x: number, z: number, [a, b, c]: P[]) => {
  const turn = (p: P, q: P) => (q[0] - p[0]) * (z - p[2]) - (q[2] - p[2]) * (x - p[0])
  const [r, s, t] = [turn(a, b), turn(b, c), turn(c, a)]
  return (r <= 1e-6 && s <= 1e-6 && t <= 1e-6) || (r >= -1e-6 && s >= -1e-6 && t >= -1e-6)
}

test('The roofs of Honey Hill Mews reach from wall to wall', () => {
  const faults: string[] = []
  for (const model of models) {
    const { site, faces, signs, triangles } = survey(model)
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    let plot = 0
    const bare: string[] = []
    for (let x = Math.min(...xs) + 0.1; x < Math.max(...xs); x += 0.4)
      for (let z = Math.min(...zs) + 0.1; z < Math.max(...zs); z += 0.4) {
        if (!onPlot(x, z, site.points)) continue
        plot++
        if (!faces.some((ring) => within(x, z, ring))) bare.push(`${x.toFixed(1)},${z.toFixed(1)}`)
      }
    if (bare.length / plot > 0.01) faults.push(`${model.id} bare ${(bare.length / plot).toFixed(3)}: ${bare.slice(0, 12).join(' ')}`)
    if (triangles > 25000) faults.push(`${model.id} has ${triangles} triangles`)
    if (signs.join() !== (model === front ? 'HONEY HILL MEWS' : '')) faults.push(`${model.id} shows ${signs}`)
  }
  assert.deepEqual(faults, [])
})

test('A walker uses the mews, both flights and the car ports, and meets its walls', () => {
  const faults: string[] = []
  const free = (line: Vec2[], what: string, r = 0.33) =>
    line.slice(1).forEach((b, i) => {
      const a = line[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)
      for (let j = 0; j <= n; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / n,
          z = a[1] + ((b[1] - a[1]) * j) / n
        if (!streetClear(x, z, r)) faults.push(`${what} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    })
  for (const id of ['w146196550', 'w146623243', 'w146623247', 'w146623237']) free(region.roads.find((r) => r.id === id)!.points as Vec2[], id)
  for (const u of flights) free([lane(u, -13.4), lane(u, -17.1)], 'steps')
  free([lane(-15, -17.1), lane(17, -17.1)], 'terrace')
  free([pound(6.17, 1.7), pound(6.17, 0.4)], 'front door')
  free([pound(-0.6, 1.1), pound(16.4, 1.1)], 'pavement')
  for (const { id, edge, from, to, deep } of ports) {
    const ring = region.buildings.find((b) => b.id === id)!.points
    const m = (from + to) / 2
    free([inside(ring, edge, m, -1.2), inside(ring, edge, m, deep - 0.5)], 'car port')
    if (streetClear(...inside(ring, edge, m, deep + 0.3), 0.1)) faults.push('open back of a car port')
  }
  for (const { id, view } of models) if (!streetClear(view[0], view[1], 0.45)) faults.push(`${id} view`)
  const closed = (line: Vec2[], what: string) =>
    line.slice(1).forEach((b, i) => {
      if (streetClear((line[i][0] + b[0]) / 2, (line[i][1] + b[1]) / 2, 0.1)) faults.push('open ' + what)
    })
  for (const [line] of terraceWalls) closed(line, 'terrace')
  for (const line of hillWalls) closed(line, 'garden')
  for (const [what, line] of Object.entries({ endGate, endWall, sideWall, linkWall })) closed(line, what)
  for (const [u] of bays) if (streetClear(...pound(u, 0.25), 0.1)) faults.push('open bay')
  assert.deepEqual(faults, [])
})
