import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { besideWall, crossesWall, nearest, streetClear } from '../../client/src/three/streetPlan'
import { pythagorasYardEdges, screen } from '../../client/src/three/regional/pythagorasYardEdges'
import court from '../../client/src/three/blocks/r19691160'
import range from '../../client/src/three/blocks/w158932430'
import cottage from '../../client/src/three/blocks/w158932514'

type P = [number, number, number]
const models = [range, cottage, court]

// Record a model in map coordinates. Every frame here turns about Y only.
function survey(model: (typeof models)[number], scope: 'building' | 'district' = 'building') {
  const site = region.buildings.find((f) => f.id === model.id)!
  const k = new Kit(scope),
    faces: { ring: P[]; finish: string }[] = [],
    boxes: { p: P; finish: string }[] = [],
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
    for (const p of ring) assert.ok(p.every(Number.isFinite), `${model.id} ${finish}`)
    faces.push({ ring, finish })
  }
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    assert.ok(Math.min(w, h, d) > 0, `${model.id} ${finish} ${[x, y, z, w, h, d]}`)
    boxes.push({ p: place([x, y, z]), finish })
  }
  k.cyl = (_x, _y, _z, _t, _b, _h, _c, sides = 12) => void (triangles += sides * 4)
  k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
    triangles += sides * 4
    assert.ok([x, y, z, X, Y, Z].every(Number.isFinite), model.id)
  }
  k.ball = () => void (triangles += 80)
  k.sign = (_x, _y, _z, _w, _h, text) => void signs.push(text)
  assert.equal(model.mass!(k, site), true)
  return { site, faces, boxes, signs, triangles }
}
const onPlot = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length]
    return az > z !== bz > z && x < ax + ((bx - ax) * (z - az)) / (bz - az) ? !odd : odd
  }, false)
const up = ([a, b, c]: P[]) => (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
const within = (x: number, z: number, [a, b, c]: P[]) => {
  const side = (p: P, q: P) => (q[0] - p[0]) * (z - p[2]) - (q[2] - p[2]) * (x - p[0])
  const [r, s, t] = [side(a, b), side(b, c), side(c, a)]
  return (r <= 0 && s <= 0 && t <= 0) || (r >= 0 && s >= 0 && t >= 0)
}

test('Every part of the three plots lies under a roof or on the floor of the yard', () => {
  for (const model of models) {
    const { site, faces, triangles } = survey(model)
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
  }
})

test('No roof finish faces the ground', () => {
  for (const model of models)
    for (const { ring, finish } of survey(model).faces)
      if (/^(slate|pantile):/.test(finish)) assert.ok(up(ring) > -0.02, `${model.id} ${finish}`)
})

test('The slates of 37 and 38 start above the pink eaves and end below the mansard', () => {
  const { faces } = survey(range)
  const heights = (finish: RegExp) =>
    faces.filter((f) => finish.test(f.finish)).flatMap((f) => f.ring.map((p) => p[1]))
  const pantile = Math.max(...heights(/^pantile:/)),
    tile = Math.min(...heights(/^slate:#cdb09a/)),
    slate = heights(/^slate:#d8cdbd/).filter((y) => y > 3.5)
  assert.ok(pantile > Math.max(...slate) + 0.3 && pantile < 8.1, `${pantile}`)
  assert.ok(tile > 4.2 && tile < 4.7, `${tile}`)
})

test('Only the numbers that the photographs show stand on the doors', () => {
  assert.deepEqual(survey(range).signs.sort(), ['34', '35', '36', '37', '38'])
  for (const model of [cottage, court]) assert.deepEqual(survey(model).signs, [])
})

test('Walls keep to the surveyed plots, apart from the screen wall', () => {
  for (const model of models) {
    const { site, faces, boxes } = survey(model)
    const points = [...faces.flatMap(({ ring, finish }) => ring.map((p) => ({ p, finish }))), ...boxes]
    for (const { p, finish } of points) {
      const [x, y, z] = p
      if (onPlot(x, z, site.points)) continue
      const n = site.points.length
      const out = Math.sqrt(Math.min(...site.points.map((a, i) => nearest(x, z, a, site.points[(i + 1) % n]))))
      const beside = model === range && Math.hypot(x + 356.8, z + 674.9) < screen.out + 0.3
      assert.ok(beside || out < 0.5, `${model.id} ${finish} stands ${out.toFixed(2)} m out at ${[x, y, z]}`)
    }
  }
})

test('The screen wall stops a walker and leaves the footway and every view clear', () => {
  const [{ centre }] = pythagorasYardEdges
  assert.ok(besideWall(centre))
  const [x, z] = centre
  assert.ok(crossesWall([x - 0.9, z + 0.7], [x + 0.9, z - 0.7]))
  for (const way of region.roads)
    way.points.forEach((p, i) => {
      if (i) assert.ok(nearest(x, z, p, way.points[i - 1]) > 1.6 ** 2, way.id)
    })
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), `${id} view`)
})
