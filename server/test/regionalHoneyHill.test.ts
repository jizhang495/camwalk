import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'
import { flats as flatsId, inside, piers } from '../../client/src/three/regional/honeyHillPlan'
import plan, { gate, house, lane, nameStone, pub, steps } from '../../client/src/three/regional/places/plans/honeyHill'
import home from '../../client/src/three/blocks/w146355865'
import punter from '../../client/src/three/blocks/w146355866'
import range from '../../client/src/three/blocks/w146355867'
import flats from '../../client/src/three/blocks/w146626442'

type P = [number, number, number]
const models = [punter, home, range, flats]

/** Record a model in map coordinates. Every frame here turns about Y only. */
function survey(model: (typeof models)[number]) {
  const site = region.buildings.find((f) => f.id === model.id)!
  const k = new Kit('building'),
    faces: { ring: P[]; finish: string }[] = [],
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
    faces.push({ ring, finish })
  }
  k.box = (x, y, z, w, h, d, finish, yaw = 0) => {
    triangles += 12
    if (!(Math.min(w, h, d) > 0) || ![x, y, z].every(Number.isFinite))
      assert.fail(`${model.id} ${finish} ${[x, y, z, w, h, d]}`)
    // Flat roofs may be laid as slabs
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const [p, q, r, t] = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([u, v]) =>
      place([x + (u * c + v * s) / 2, y + h / 2, z + (v * c - u * s) / 2])
    )
    faces.push({ ring: [p, r, q], finish }, { ring: [p, t, r], finish })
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
const up = ([a, b, c]: P[]) => (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
const within = (x: number, z: number, [a, b, c]: P[]) => {
  const turn = (p: P, q: P) => (q[0] - p[0]) * (z - p[2]) - (q[2] - p[2]) * (x - p[0])
  const [r, s, t] = [turn(a, b), turn(b, c), turn(c, a)]
  return (r <= 0 && s <= 0 && t <= 0) || (r >= 0 && s >= 0 && t >= 0)
}

test('The Punter, the house and the flats of Honey Hill are roofed over, and only the pub has names', () => {
  const faults: string[] = []
  for (const model of models) {
    const { site, faces, signs, triangles } = survey(model)
    for (const { ring, finish } of faces)
      if (/^(slate|roofTile):/.test(finish) && up(ring) < -0.02) faults.push(`${model.id} ${finish} faces the ground`)
    const open = faces.filter(({ ring }) => up(ring) > 1e-4).map(({ ring }) => ring)
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    let plot = 0,
      covered = 0
    const bare: string[] = []
    for (let x = Math.min(...xs) + 0.1; x < Math.max(...xs); x += 0.45)
      for (let z = Math.min(...zs) + 0.1; z < Math.max(...zs); z += 0.45) {
        if (!onPlot(x, z, site.points)) continue
        plot++
        if (open.some((ring) => within(x, z, ring))) covered++
        else bare.push(`${x.toFixed(1)},${z.toFixed(1)}`)
      }
    // The corner behind the blue gate of the pub is an open yard
    if (!(covered / plot > (model === punter ? 0.975 : 0.985))) faults.push(`${model.id} covers ${(covered / plot).toFixed(3)}, bare ${bare.slice(0, 12).join(' ')}`)
    if (!(triangles < 25000)) faults.push(`${model.id} has ${triangles} triangles`)
    if (model !== punter && signs.some((s) => s.trim())) faults.push(`${model.id} shows ${signs}`)
    if (model === punter && !(signs.includes('THE PUNTER') && signs.includes('POUND HILL'))) faults.push(`pub signs ${signs}`)
  }
  assert.deepEqual(faults, [])
})

test('A walker reaches the doors, the loggia and the lane past the name stone', () => {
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
  const way = region.roads.find((r) => r.id === 'w146623241')!
  free(way.points as Vec2[], 0.33, 'the lane')
  free([lane(2, 4), lane(4.5, 3.4), lane(7, 2.8), lane(12, 2.6), lane(36, 0.8)], 0.33, 'the flags')
  free([pub(0.2, 1.35), pub(12.6, 1.35)], 0.45, 'the pavement of Pound Hill')
  free([house(1.6, 0.7), house(7, 0.7)], 0.4, 'the garage doors')
  for (const { at } of piers) if (streetClear(...at, 0.1)) faults.push('open pier')
  free([inside(17.15, -1), inside(17.15, 1), inside(21.35, 1), inside(21.35, -1)], 0.33, 'the loggia')
  for (const { id, view } of models) if (!streetClear(view[0], view[1], 0.45)) faults.push(`${id} view`)
  // Drawn things stop a walker too
  const mid = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  if (streetClear(...nameStone.at, 0.1)) faults.push('open stone')
  if (streetClear(...mid(gate), 0.1)) faults.push('open gate')
  for (const [line] of steps) if (streetClear(...mid(line), 0.1)) faults.push('open wall')
  assert.deepEqual(faults, [])
  assert.ok(flatsId === flats.id && plan.ways!.includes('w146623241'))
})
