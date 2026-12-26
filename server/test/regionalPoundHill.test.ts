import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'
import { inside, office, porch } from '../../client/src/three/regional/poundHillPlan'
import plan, {
  backWall,
  forecourtWall,
  frontWalls,
  gardenWalls,
  gate,
  island,
  parties,
  school,
  sideDoor,
  terrace,
  yardWall,
} from '../../client/src/three/regional/places/plans/poundHill'
import old from '../../client/src/three/blocks/w146351826'
import offices from '../../client/src/three/blocks/w146356316'
import range from '../../client/src/three/blocks/w146356318'
import second from '../../client/src/three/blocks/w147549434'
import fourth from '../../client/src/three/blocks/w147549435'
import fifth from '../../client/src/three/blocks/w147549443'
import third from '../../client/src/three/blocks/w147549446'
import first from '../../client/src/three/blocks/w147549447'

type P = [number, number, number]
const homes = [first, second, third, fourth, fifth]
const models = [old, offices, range, ...homes]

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
    if (/^slate:/.test(finish)) faces.push(ring)
  }
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    if (!(Math.min(w, h, d) > 0) || ![x, y, z].every(Number.isFinite)) assert.fail(`${model.id} ${finish} ${[x, y, z, w, h, d]}`)
  }
  k.cyl = (_x, _y, _z, _t, _b, _h, _c, sides = 12) => void (triangles += sides * 4)
  k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
    triangles += sides * 4
    if (![x, y, z, X, Y, Z].every(Number.isFinite)) assert.fail(model.id)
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
  return (r <= 0 && s <= 0 && t <= 0) || (r >= 0 && s >= 0 && t >= 0)
}

test('The old school, the offices and the terrace are slated from wall to wall', () => {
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
    // The end stack and the copings of the gables stand between the slates
    if (bare.length / plot > (model === first ? 0.05 : 0.055)) faults.push(`${model.id} bare ${(bare.length / plot).toFixed(3)}: ${bare.slice(0, 12).join(' ')}`)
    const limit = homes.includes(model) ? 5200 : 25000
    if (triangles > limit) faults.push(`${model.id} has ${triangles} triangles`)
    if (model !== old && signs.length) faults.push(`${model.id} shows ${signs}`)
  }
  assert.deepEqual(faults, [])
})

test('A walker reaches the doors of Pound Hill, and its walls are solid', () => {
  const faults: string[] = []
  const free = (line: Vec2[], r: number, what: string) =>
    line.slice(1).forEach((b, i) => {
      const a = line[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)
      for (let j = 0; j <= n; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / n,
          z = a[1] + ((b[1] - a[1]) * j) / n
        if (!streetClear(x, z, r)) faults.push(`${what} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    })
  for (const id of ['w146623237', 'w146623512', 'w1113776311']) free(region.roads.find((r) => r.id === id)!.points as Vec2[], 0.33, id)
  free([school(-3.55, -12.3), school(-3.55, -11.85)], 0.33, 'the annexe door')
  free([school(-1.3, -12.3), school(-1.3, -11.85)], 0.33, 'the school door')
  parties.slice(1).forEach((r, i) => {
    const m = (parties[i] + r) / 2
    free([terrace(m, 2.4), terrace(m, 0.5)], 0.33, 'front door ' + i)
  })
  free([inside(3.5, -2.5), inside(3.5, 0.75)], 0.33, 'the glass front')
  free([school(-26.8, -9.5), school(-24.8, -5.4), school(-20.6, -1.5), school(-14.8, 0.95), school(-7.6, 3.4), school(1, 3.6), school(11, 5.3), school(21.4, 6.95), school(35.5, 7.6)], 0.33, 'the pavement')
  for (const { id, view } of models) if (!streetClear(view[0], view[1], 0.45)) faults.push(`${id} view`)
  // Drawn things stop a walker too
  const closed = (line: Vec2[], what: string) =>
    line.slice(1).forEach((b, i) => {
      if (streetClear((line[i][0] + b[0]) / 2, (line[i][1] + b[1]) / 2, 0.1)) faults.push('open ' + what)
    })
  closed(forecourtWall.map(([p]) => p), 'forecourt')
  for (const [line] of gardenWalls) closed(line, 'garden')
  for (const [what, line] of Object.entries({ gate, sideDoor, yardWall, island, backWall })) closed(line, what)
  for (const line of frontWalls) closed(line, 'front')
  if (streetClear(...inside(5, porch.deep + 0.3), 0.1)) faults.push('open glass')
  assert.deepEqual(faults, [])
  assert.ok(office === offices.id && plan.ways!.includes('w146623237'))
})
