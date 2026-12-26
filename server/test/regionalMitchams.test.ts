import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import waterman from '../../client/src/three/blocks/w110256315'
import overstream from '../../client/src/three/blocks/w166374914'
import parade from '../../client/src/three/blocks/w166374918'
import flats from '../../client/src/three/blocks/w166374929'
import shops from '../../client/src/three/blocks/w166374937'
import cloughmore from '../../client/src/three/blocks/w179645247'
import terrace from '../../client/src/three/blocks/w26987565'
import dormers from '../../client/src/three/blocks/w27116986'
import { mitchamsEdges } from '../../client/src/three/regional/mitchamsEdges'
import {
  avenueShops,
  cloughmore as cloughmorePlan,
  onFrontMap,
  overstreamFront,
  parade as parade36,
  waterman as watermanPlan,
} from '../../client/src/three/regional/mitchamsPlan'
import { streetClear } from '../../client/src/three/streetPlan'

type Point = [number, number, number]
const inside = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !odd : odd
  }, false)
const gap = (x: number, z: number, ring: Vec2[]) =>
  Math.min(
    ...ring.map(([a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length]
      const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
      return Math.hypot(x - a - t * (c - a), z - b - t * (d - b))
    })
  )

/** Every triangle of a model in map metres above its floor, and the count with its boxes and rods. */
function collect(model: BuildingDetail) {
  const k = new Kit('building'),
    site = region.buildings.find((b) => b.id === model.id)!
  let frame = new Matrix4(),
    count = 0
  const faces: [Point, Point, Point][] = []
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame
    frame = parent.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    frame = parent
  }
  k.tri = (...points) => {
    count++
    const face = points.slice(0, 3).map((p) => new Vector3(...(p as Point)).applyMatrix4(frame).toArray()) as [Point, Point, Point]
    assert.ok(face.flat().every(Number.isFinite), model.name + ' has a broken face')
    faces.push(face)
  }
  k.box = (...a) => {
    assert.ok(a.slice(0, 6).every((v) => Number.isFinite(v) && (v as number) < 1e4), model.name + ' has a broken box')
    assert.ok(a[3] > 0 && a[4] > 0 && a[5] > 0, `${model.name} has a box without size: ${a}`)
    count += 12
  }
  k.rod = (...a) => {
    assert.ok(a.slice(0, 7).every(Number.isFinite), model.name + ' has a broken rod')
    count += 4 * (a[8] ?? 8)
  }
  k.ball = () => void (count += 60)
  k.cyl = (...a) => void (count += 4 * (a[7] ?? 12))
  k.sign = () => void (count += 2)
  assert.equal(model.mass!(k, site), true)
  return { faces, count, ring: site.points as Vec2[] }
}
/** Highest face over a point of the map, and whether it looks up. */
function above(faces: [Point, Point, Point][], x: number, z: number) {
  let best = { y: -9, up: true }
  for (const [a, b, c] of faces) {
    const d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2])
    if (Math.abs(d) < 1e-6) continue
    const s = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d,
      t = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d
    if (s < 0 || t < 0 || s + t > 1) continue
    const y = s * a[1] + t * b[1] + (1 - s - t) * c[1]
    if (y > best.y) best = { y, up: d < 0 }
  }
  return best
}

// Highest ridge in the survey, and how much of the outline stays an open yard.
const expected: [BuildingDetail, ridge: number, yard: number, limit: number][] = [
  [waterman, 8.8, 0.16, 32000],
  [overstream, 10.6, 0, 25000],
  [parade, 11.8, 0.12, 60000],
  [flats, 9.6, 0.2, 25000],
  [shops, 10, 0.02, 25000],
  [cloughmore, 8.4, 0, 25000],
  [terrace, 14.5, 0, 60000],
  [dormers, 8.6, 0, 25000],
]
test('buildings at Mitcham’s Corner have closed roofs at the surveyed height', () => {
  for (const [model, ridge, yard, limit] of expected) {
    const { faces, count, ring } = collect(model)
    let open = 0,
      all = 0,
      top = 0
    const [xs, zs] = [ring.map((p) => p[0]), ring.map((p) => p[1])]
    for (let x = Math.min(...xs) + 0.31; x < Math.max(...xs); x += 0.9)
      for (let z = Math.min(...zs) + 0.27; z < Math.max(...zs); z += 0.9) {
        if (!inside(x, z, ring) || gap(x, z, ring) < 0.8) continue
        const { y, up } = above(faces, x, z)
        all++
        if (y < 1.5) open++
        else assert.ok(up, `${model.name} shows the back of a face at ${x.toFixed(1)}, ${z.toFixed(1)}, height ${y.toFixed(2)}`)
        top = Math.max(top, y)
      }
    assert.ok(open / all <= yard, `${model.name} is open over ${open} of ${all} places`)
    // Stacks and crests stand higher than the ridge.
    assert.ok(top > ridge - 0.4 && top < ridge + 2.6, `${model.name} reaches ${top.toFixed(2)} m`)
    assert.ok(count < limit, `${model.name} has ${count} triangles`)
  }
})

test('railings of the terrace and the garden leave the mapped footways free', () => {
  assert.ok(mitchamsEdges.length > 10)
  for (const road of region.roads) {
    if (!road.points.some(([x, z]) => Math.abs(x - 575) < 90 && Math.abs(z + 1125) < 90)) continue
    for (let i = 1; i < road.points.length; i++) {
      const [a, b] = [road.points[i - 1], road.points[i]]
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4)
      for (let j = 0; j <= n; j++) {
        const [x, z] = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        for (const edge of mitchamsEdges) assert.ok(!inside(x, z, edge.points) && gap(x, z, edge.points) > 0.5, `${edge.id} stands on ${road.id}`)
      }
    }
  }
})

test('Walkers round Mitcham’s Corner meet the drawn walls and not the mapped outlines', () => {
  const at = {
    parade: onFrontMap(parade36.front),
    shops: onFrontMap(avenueShops.front),
    waterman: onFrontMap(watermanPlan.front),
    cloughmore: onFrontMap(cloughmorePlan.front),
    overstream: onFrontMap(overstreamFront),
  }
  const open: [string, Vec2][] = [
    ['porch of number 36', at.parade(38.65, 0.6)],
    ['yard between two wings', at.parade(20, 13.6)],
    ['door on the cut corner', at.shops(25.7, 0.35)],
    ['entry of Cloughmore House', at.cloughmore(15.02, 0.9)],
  ]
  for (const [name, [x, z]] of open) assert.ok(streetClear(x, z, 0.33), name)
  const closed: [string, Vec2][] = [
    ['bay of Overstream House', at.overstream(-0.4, 2.75)],
    ['bench of The Waterman', at.waterman(2.9, -0.32)],
    ['wing of The Waterman', at.waterman(7, 13.8)],
    ['range of Cloughmore House', at.cloughmore(8, 0.6)],
  ]
  for (const [name, [x, z]] of closed) assert.ok(!streetClear(x, z, 0.33), name)
})
