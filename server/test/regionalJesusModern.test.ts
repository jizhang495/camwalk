import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import library, { front } from '../../client/src/three/blocks/w13208132'
import court, { southSlots } from '../../client/src/three/blocks/w13208181'
import garages from '../../client/src/three/blocks/w161063772'
import vicarage, { rooflights, upper } from '../../client/src/three/blocks/w100328263'
import manor1 from '../../client/src/three/blocks/w855161122'
import manor2 from '../../client/src/three/blocks/w855161123'
import manor3 from '../../client/src/three/blocks/w855161124'
import manor4 from '../../client/src/three/blocks/w855161125'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { notches } from '../../client/src/three/regional/jesusRingsPlan'
import { gutter, manorDatum, roofTop, tiers } from '../../client/src/three/regional/manorPlaceNorth'
import { vicarageHedge } from '../../client/src/three/regional/jesusLanePlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { length, streetClear } from '../../client/src/three/streetPlan'
import type { BuildingDetail } from '../../client/src/three/blocks/types'

const manor: BuildingDetail[] = [manor1, manor2, manor3, manor4]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < a + ((z - b) * (c - a)) / (d - b) ? !odd : odd
  }, false)
const toEdge = (p: Vec2, ring: Vec2[]) =>
  Math.min(
    ...ring.map((a, i) => {
      const b = ring[(i + 1) % ring.length],
        [dx, dz] = [b[0] - a[0], b[1] - a[1]],
        t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz),
        s = Math.max(0, Math.min(1, t))
      return Math.hypot(p[0] - a[0] - s * dx, p[1] - a[1] - s * dz)
    })
  )
/** Distance outside an outline, or zero. */
const beyond = (p: Vec2, ring: Vec2[]) => (inside(p, ring) ? 0 : toEdge(p, ring))

/** Paint a model and measure every free face in map metres. */
function measure(model: BuildingDetail, scope: 'district' | 'building' = 'district') {
  const f = site(model.id),
    k = new Kit(scope)
  let frame = (x: number, y: number, z: number): [number, number, number] => [x, y, z]
  const at = k.at.bind(k)
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame
    frame = (u, v, w) =>
      parent(x + u * Math.cos(yaw) + w * Math.sin(yaw), y + v, z - u * Math.sin(yaw) + w * Math.cos(yaw))
    at(x, y, z, yaw, paint)
    frame = parent
  }
  let top = -Infinity,
    far = 0,
    triangles = 0
  // Roofs seen from above, on a grid of points inside the parapets.
  const xs = f.points.map((p) => p[0]),
    zs = f.points.map((p) => p[1])
  const grid: { p: Vec2; high: number }[] = []
  for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.9)
    for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.9)
      if (inside([x, z], f.points) && toEdge([x, z], f.points) > 0.5) grid.push({ p: [x, z], high: -Infinity })
  k.tri = (a, b, c, tint) => {
    const p = [a, b, c].map((v) => frame(...v))
    assert.ok(p.flat().every(Number.isFinite), model.id)
    triangles++
    // The hedge stands in the garden, the climbers on the wall.
    if (tint.startsWith('foliage:')) return
    for (const [x, y, z] of p) {
      top = Math.max(top, y)
      far = Math.max(far, beyond([x, z], f.points))
    }
    const [[ax, ay, az], [bx, by, bz], [cx, cy, cz]] = p
    const area = (bx - ax) * (cz - az) - (bz - az) * (cx - ax)
    if (Math.abs(area) < 1e-4) return
    for (const o of grid) {
      const [x, z] = o.p
      const u = ((bx - x) * (cz - z) - (bz - z) * (cx - x)) / area,
        v = ((cx - x) * (az - z) - (cz - z) * (ax - x)) / area
      if (u >= 0 && v >= 0 && u + v <= 1) o.high = Math.max(o.high, u * ay + v * by + (1 - u - v) * cy)
    }
  }
  k.box = (x, y, z, w, h, d, _tint, rx = 0, ry = 0, rz = 0) => {
    assert.ok([x, y, z, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0, model.id)
    triangles += 10
    // A level slab may also cover a roof.
    if (rx || ry || rz || h > 0.2 || w < 0.9 || d < 0.9) return
    const at = (s: number, t: number): [number, number, number] => [x + (s * w) / 2, y + h / 2, z + (t * d) / 2]
    k.tri(at(-1, -1), at(1, -1), at(1, 1), '#ffffff')
    k.tri(at(-1, -1), at(1, 1), at(-1, 1), '#ffffff')
  }
  k.sign = () => assert.fail('No name was seen on a sign')
  assert.equal(model.mass!(k, f), true)
  return { top, far, triangles, grid }
}

test('Library Court repeats its recesses at one distance, clear of the notches behind', () => {
  const p = site(court.id).points
  const w = length(p[1], p[2])
  southSlots.forEach((s, i) => {
    assert.ok(s.x - s.w / 2 >= 0 && s.x + s.w / 2 < w)
    if (i) assert.ok(Math.abs(s.x - southSlots[i - 1].x - 9.5) < 0.1)
  })
  assert.equal(notches.length, 4)
  // The main front of the library leaves the gap and the low passage free.
  const run = length(site(library.id).points[10], site(library.id).points[11])
  assert.ok(front[0] > 2.9 && run - front[1] > 3)
})

test('Every wing is roofed, stays on its outline and belongs to one of two sites', () => {
  for (const [model, high, low] of [
    [library, 13.6, 3],
    [court, 12.4, 7],
    [garages, 3.1, 2.5],
    [vicarage, 10.6, 3],
  ] as const) {
    for (const scope of ['district', 'building'] as const) {
      const m = measure(model, scope)
      assert.ok(m.top < high && m.top > high - 2.6, model.id + ' top ' + m.top)
      assert.ok(m.far < 0.6, model.id + ' reaches ' + m.far)
      assert.ok(m.triangles < 60_000, model.id + ' ' + m.triangles)
      // The way beside the library is open to the sky.
      const open = m.grid.filter((o) => o.high < low)
      const lane = model === library ? open.filter(({ p: [x, z] }) => x > 466 && z > -487.5) : []
      if (model === library) {
        assert.ok(lane.length > 6 && lane.every((o) => o.high < 0.6))
        // No roof reaches out over the terrace beside the court.
        const terrace = m.grid.filter(({ p: [x, z] }) => x > 470.8 && z < -518.2)
        assert.ok(terrace.length > 2 && terrace.every((o) => o.high > 3 && o.high < 3.7))
      }
      assert.ok(
        open.length - lane.length <= m.grid.length * 0.01,
        model.id + ' open at ' + JSON.stringify(open.slice(0, 5))
      )
    }
  }
  for (const model of [library, court, garages]) assert.equal(model.partOf, 'w161063724')
  for (const model of manor) assert.equal(model === manor1 ? model.id : model.partOf, manor1.id)
})

test('Manor Place keeps its bands level from unit to unit, on four different foundations', () => {
  for (const model of manor) {
    const f = site(model.id),
      lift = manorDatum - foundationLevel(f),
      m = measure(model)
    assert.ok(Math.abs(lift) < 0.3)
    assert.ok(Math.abs(m.top - lift - roofTop) < 0.1, model.id + ' ' + m.top)
    assert.ok(m.triangles < 25_000, model.id + ' ' + m.triangles)
    assert.ok(m.far < 0.4, model.id + ' ' + m.far)
    // The steps end on the line of the mapped front.
    assert.ok(Math.abs(length(f.points[0], f.points[1]) - tiers[2].front) < 0.35)
  }
  // Each parapet stands above the floor behind it and under the next one.
  tiers.forEach((t, i) => {
    assert.ok(t.top - t.floor > 0.6 && t.top - t.floor < 0.8)
    assert.ok(t.front > t.glass + 1.9)
    if (i) assert.ok(t.front > tiers[i - 1].front && t.over === tiers[i - 1].low)
  })
  assert.ok(roofTop > gutter)
})

test('The vicarage carries on the street front of the flats', () => {
  const [a, b] = [site(vicarage.id).points[2], site(vicarage.id).points[3]]
  const w = length(a, b)
  for (const { from, to, window } of upper) {
    assert.ok(from > 0.5 && to < w - 0.5)
    assert.ok(window[0] > from && window[1] < to)
  }
  for (const [x, wide] of rooflights) assert.ok(x - wide / 2 > 0.4 && x + wide / 2 < w)
  // The hedge stops walkers between the garden and the pavement.
  const at = frameOf(a, b)
  for (let u = vicarageHedge.from; u <= vicarageHedge.to; u += 0.5) {
    assert.ok(!streetClear(...at(u, vicarageHedge.out), 0.2))
    assert.ok(streetClear(...at(u, vicarageHedge.out + 1.2), 0.3))
    assert.ok(streetClear(...at(u, vicarageHedge.out - 1.4), 0.3))
  }
  assert.ok(streetClear(vicarage.view[0], vicarage.view[1], 0.45))
  // Both buildings share this wall.
  const flats = site('w172315107').points
  assert.ok(flats.some((p) => length(p, a) < 0.1))
})
