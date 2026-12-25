import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import school from '../../client/src/three/blocks/w136442241'
import hall from '../../client/src/three/blocks/w136442240'
import { arched, stones } from '../../client/src/three/regional/oldHallMasonry'

type P = [number, number, number]
const models = [school, hall]
const siteOf = (id: string) => region.buildings.find((f) => f.id === id)!

// Record a model in map coordinates. Every frame here turns about Y only.
function survey(model: (typeof models)[number]) {
  const site = siteOf(model.id)
  const k = new Kit('building'),
    roofs: P[][] = [],
    points: { p: P; finish: string }[] = []
  let triangles = 0
  let frame = { x: 0, y: 0, z: 0, yaw: 0 }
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
    const face = [a, b, c].map((p) => place(p as P))
    for (const p of face) {
      assert.ok(p.every(Number.isFinite), `${model.id} ${finish}`)
      points.push({ p, finish })
    }
    if (finish.startsWith('slate:') || finish === 'metal:#a9b0b6') roofs.push(face)
  }
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    assert.ok(Math.min(w, h, d) > 0, `${model.id} ${finish} ${[x, y, z, w, h, d]}`)
    points.push({ p: place([x, y, z]), finish })
  }
  k.cyl = (x, y, z, _r, _b, _h, finish) => {
    triangles += 36
    points.push({ p: place([x, y, z]), finish })
  }
  assert.equal(model.mass!(k, site), true)
  return { site, roofs, points, triangles }
}
const surveys = models.map(survey)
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

test('The two old roofs face the sky and leave no gap, not even where they meet', () => {
  const all = surveys.flatMap((s) => s.roofs)
  for (const face of all) assert.ok(up(face) > -1e-6, 'a tile faces down')
  for (const { site } of surveys) {
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    let inside = 0,
      open = 0
    for (let x = Math.min(...xs) + 0.1; x < Math.max(...xs); x += 0.3)
      for (let z = Math.min(...zs) + 0.1; z < Math.max(...zs); z += 0.3) {
        if (!onPlot(x, z, site.points)) continue
        // A brick coping covers the thickness of the shaped gable.
        if (site.id === hall.id && nearest(x, z, site.points[2], site.points[3]) < 0.36 ** 2) continue
        inside++
        if (!all.some((face) => within(x, z, face))) open++
      }
    assert.ok(open / inside < 0.002, `${site.id} is open over ${open} of ${inside} points`)
  }
})

test('Ridges, buttresses and bays keep to the survey and clear of the drive', () => {
  const drive = region.roads.find((r) => r.id === 'w128363777')!
  surveys.forEach(({ site, roofs, points, triangles }, i) => {
    assert.ok(triangles < 60_000, `${site.id} has ${triangles} triangles`)
    const top = Math.max(...roofs.flat().map((p) => p[1]))
    assert.ok(Math.abs(top - [11.7, 8.95][i]) < 0.15, `${site.id} ridge ${top.toFixed(2)}`)
    for (const { p, finish } of points) {
      const [x, y, z] = p
      if (y < 2.5)
        assert.ok(
          nearest(x, z, drive.points[0], drive.points[1]) > 0.6 ** 2,
          `${site.id} ${finish} blocks the drive`
        )
      // The solar roof runs on into the slope of the great hall.
      if (surveys.some((s) => onPlot(x, z, s.site.points))) continue
      const out = Math.sqrt(
        Math.min(
          ...site.points.map((a, j) => nearest(x, z, a, site.points[(j + 1) % site.points.length] as Vec2))
        )
      )
      assert.ok(
        out < 1.42,
        `${site.id} ${finish} stands ${out.toFixed(2)} m out at ${p.map((n) => n.toFixed(2))}`
      )
    }
  })
  for (const { view } of models) assert.ok(streetClear(view[0], view[1], 0.45))
})

test('Laid stones face out, fill the wall and stay clear of its openings', () => {
  const arch = arched(2, 0.4, 0.6, 1.6, 0.6)
  for (const proud of [0, 0.03]) {
    const k = new Kit('building')
    let area = 0
    k.tri = (a, b, c) => {
      const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      assert.ok(cross > 0)
      area += cross / 2
      for (const [x, y] of [a, b, c]) {
        assert.ok(x >= 0 && x <= 4 && y >= 0 && y <= 3)
        // Joints may round a curve by a hair.
        const shrunk = arch.map(([u, v]): Vec2 => [2 + (u - 2) * 0.96, 1.2 + (v - 1.2) * 0.96])
        assert.ok(!onPlot(x, y, shrunk), `a stone hangs in the opening at ${x.toFixed(2)}, ${y.toFixed(2)}`)
      }
    }
    stones(
      k,
      [
        [0, 0],
        [4, 0],
        [4, 3],
        [0, 3],
      ],
      0,
      [arch],
      { h: 0.16, w: 0.22, proud, tints: ['stone:#ffffff'] }
    )
    assert.ok(area > 0.6 * (12 - 2) && area < 10.1, `${area.toFixed(2)} square metres of stone`)
  }
})
