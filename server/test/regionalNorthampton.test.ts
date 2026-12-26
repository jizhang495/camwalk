import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'
import plan, { driveYaw, lamps, shops, side, terrace } from '../../client/src/three/regional/places/plans/northamptonStreet'
import { drive } from '../../client/src/three/regional/places/plans/pythagorasGarden'
import almshouses from '../../client/src/three/blocks/w175103914'
import arms from '../../client/src/three/blocks/w175103916'
import cottages from '../../client/src/three/blocks/w175103922'

type P = [number, number, number]
const models = [almshouses, arms, cottages]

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
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    if (!(Math.min(w, h, d) > 0) || ![x, y, z].every(Number.isFinite))
      assert.fail(`${model.id} ${finish} ${[x, y, z, w, h, d]}`)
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

test('21 to 30 Northampton Street are roofed over their whole plots, with slopes that face the sky', () => {
  for (const model of models) {
    const { site, faces, signs, triangles } = survey(model)
    for (const { ring, finish } of faces)
      if (/^slate:/.test(finish) && up(ring) < -0.02) assert.fail(`${model.id} ${finish} faces the ground`)
    const open = faces.filter(({ ring }) => up(ring) > 1e-4).map(({ ring }) => ring)
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    let inside = 0,
      covered = 0
    for (let x = Math.min(...xs) + 0.1; x < Math.max(...xs); x += 0.45)
      for (let z = Math.min(...zs) + 0.1; z < Math.max(...zs); z += 0.45) {
        if (!onPlot(x, z, site.points)) continue
        inside++
        if (open.some((ring) => within(x, z, ring))) covered++
      }
    assert.ok(covered / inside > 0.985, `${model.id} covers ${(covered / inside).toFixed(3)}`)
    assert.ok(triangles < 25000, `${model.id} has ${triangles} triangles`)
    // The last photograph of the shopfront, of 27 April 2024, shows no name.
    assert.deepEqual(signs, [])
  }
})

test('A walker reaches every front door and passes the planters, lamps and piers', () => {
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
  for (const x of [3.99, 10.78]) free([shops(x, 1.4), shops(x, 0.55)], 0.33, 'shop door ' + x)
  for (const s of [6.2, 13.85]) free([side(s, 2.6), side(s, 0.45)], 0.33, 'side door ' + s)
  for (const x of [6.4, 15.35, 17.35, 22.95, 24.9]) free([terrace(x, 1.8), terrace(x, 0.45)], 0.33, 'door ' + x)
  // The corner door of number 25 stands on the cut corner, inside the mapped outline.
  free([shops(24.4, 0.9), shops(23.45, -0.35)], 0.33, 'the corner door')
  free([side(0.5, 2.6), side(19, 2.6)], 0.45, 'the side of the almshouses')
  free([terrace(0.5, 2), terrace(27.5, 2)], 0.45, 'the pavement before 26 to 30')
  free([drive(20, 0), drive(23.5, 0)], 0.9, 'the mouth of the drive')
  free([terrace(-1.9, 0.5), terrace(-1.9, -6)], 0.45, 'the lane')
  assert.deepEqual(faults, [])
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), `${id} view`)
  // Walls that are drawn stop a walker too.
  for (const [at] of lamps) assert.ok(!streetClear(...at, 0.2))
  assert.ok(!streetClear(...terrace(28.5, 0), 0.1) && !streetClear(...side(16, 0.5), 0.1))
  assert.ok(plan.walls!.length >= 5 && driveYaw > 0)
})
