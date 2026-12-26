import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import hostel from '../../client/src/three/blocks/w26194150'
import { Kit } from '../../client/src/three/kit'
import {
  gardenHostelEdges,
  gardenWalls,
  hedges,
  terraceSteps,
  terraceWalls,
} from '../../client/src/three/regional/gardenHostelPlan'
import { gardenStores } from '../../client/src/three/regional/gardenStores'
import { libraryDrive } from '../../client/src/three/regional/libraryDrive'
import { scenery } from '../../client/src/three/regional/scenery'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { Faces, corners, inside, look } from './homeChecks'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const away = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.sqrt(Math.min(...ring.map((a, i) => nearest(x, z, a, ring[(i + 1) % ring.length]))))
const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

/** Corners and heights of every surface, in world space. */
function draw(paint: (k: Kit) => void) {
  const k = new Kit('building')
  const points: number[][] = []
  let frame = [0, 0, 0]
  const { at } = k
  k.at = (x, y, z, yaw, inner) => {
    const before = frame
    const [s, c] = [Math.sin(before[2]), Math.cos(before[2])]
    frame = [before[0] + x * c + z * s, before[1] - x * s + z * c, before[2] + yaw]
    at.call(k, x, y, z, yaw, inner)
    frame = before
  }
  k.tri = (...corners) => {
    const [s, c] = [Math.sin(frame[2]), Math.cos(frame[2])]
    for (const [x, y, z] of corners.slice(0, 3) as number[][]) {
      assert.ok([x, y, z].every(Number.isFinite))
      points.push([frame[0] + x * c + z * s, y, frame[1] - x * s + z * c])
    }
  }
  k.box = (x, y, z, w, h, d) => assert.ok(Math.min(w, h, d) > 0 && [x, y, z].every(Number.isFinite))
  paint(k)
  return points
}

/** Metres from a point to the nearest side of a new wall or hedge. */
const gap = (p: Vec2) => Math.min(...gardenHostelEdges.map((e) => away(p, e.points)))

test('Hedges and walls around Garden Hostel stop walkers and leave both paths open', () => {
  for (const line of [...hedges, ...gardenWalls.map((w) => w.line), ...terraceWalls])
    for (let i = 1; i < line.length; i++)
      assert.ok(!streetClear(...middle(line[i - 1], line[i]), 0.33), `wall at ${line[i]}`)
  for (const step of terraceSteps) assert.ok(streetClear(...step, 0.33), `steps at ${step}`)
  for (const id of ['w133762387', 'w772943397', 'w133762391']) {
    const { points } = region.roads.find((r) => r.id === id)!
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5))
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        assert.ok(gap(p) > 0.9, `${id} at ${p}`)
      }
    }
  }
})

test('Garden Hostel lets one into its drawn recesses and stops one at the shrubs and drums', () => {
  for (const [name, x, z, clear] of [
    ['bedroom door on the west side', -534.4, -8, true],
    ['beside the stair tower', -537.9, 25.8, true],
    ['under the timber front', -522.6, 3.5, true],
    ['north drum', -527.6, -16.5, false],
    ['nose of the timber front', -520.5, -10.1, false],
    ['shrub before the south wall', -544.3, 35.9, false],
    ['shrub on the garden side', -517.6, -13.4, false],
  ] as [string, number, number, boolean][])
    assert.equal(streetClear(x, z, clear ? 0.2 : 0.33), clear, name)
})

test('Garden Hostel stands inside its outline at the height of the survey', () => {
  const [x, , z] = [hostel.view[0], 0, hostel.view[1]]
  assert.ok(streetClear(x, z, 0.45))
  const { points } = site(hostel.id)
  const seen = draw((k) => assert.equal(hostel.mass!(k, site(hostel.id)), true))
  const tall = Math.max(...seen.map((p) => p[1]))
  assert.ok(tall > 11.5 && tall < 14.5, `top ${tall}`)
  const west = Math.min(...points.map((p) => p[0]))
  // The walls keep to the outline. Only the roof sails out over the west end.
  const reach = (low: number, high: number) =>
    west - Math.min(...seen.filter((p) => p[1] > low && p[1] < high).map((p) => p[0]))
  assert.ok(reach(1, 10.5) < 0.2, `west wall ${reach(1, 10.5)}`)
  assert.ok(reach(10.5, 20) < 1.75, `west roof ${reach(10.5, 20)}`)
})

test('Small buildings on the library drive follow their outlines and surveyed heights', () => {
  const heights: Record<string, Vec2> = {
    w133762413: [7.2, 7.7],
    w133762405: [8.2, 8.8],
    w133762414: [9.1, 9.6],
    w1270874293: [6.4, 6.9],
    w133762450: [3.6, 4.1],
    w133762465: [2.6, 3],
  }
  for (const b of libraryDrive) {
    assert.equal(scenery.get(b.id), b.paint)
    const { points } = site(b.id)
    const seen = draw((k) => b.paint(k, site(b.id)))
    const range = heights[b.id]
    if (!range) continue
    const tall = Math.max(...seen.map((p) => p[1]))
    assert.ok(tall >= range[0] && tall <= range[1], `${b.id} top ${tall}`)
    // Every corner of the outline has a wall or a roof edge close to it.
    for (const c of points)
      assert.ok(
        seen.some((p) => Math.hypot(p[0] - c[0], p[2] - c[1]) < 1.1),
        `${b.id} corner ${c}`
      )
    const inside = seen.filter((p) => p[1] < 2)
    for (const p of inside) assert.ok(away([p[0], p[2]], points) < 8.5, `${b.id} at ${p}`)
  }
})

test('The two garden buildings beside the Sidgwick Site are closed and follow their outlines', () => {
  // Ridge above the ground, from the survey, and the least height of a roof.
  const heights: Record<string, Vec2> = { w119695177: [4.65, 2.8], w771358344: [4.9, 2.2] }
  assert.deepEqual(gardenStores.map((b) => b.id).sort(), Object.keys(heights))
  for (const b of gardenStores) {
    assert.equal(scenery.get(b.id), b.paint)
    const { points } = site(b.id),
      [ridge, least] = heights[b.id]
    const k = new Faces('building')
    b.paint(k as unknown as Kit, site(b.id))
    const seen = corners(k)
    assert.ok(seen.length > 300 && seen.flat().every(Number.isFinite), b.id)
    assert.ok(Math.abs(Math.max(...seen.map((p) => p[1])) - ridge) < 0.1, b.id)
    for (const [x, , z] of seen)
      assert.ok(inside([x, z], points) || away([x, z], points) < 0.5, `${b.id} at ${x}, ${z}`)
    // From above there is a roof everywhere, with its upper side out.
    const [x0, x1] = [Math.min, Math.max].map((f) => f(...points.map((p) => p[0]))),
      [z0, z1] = [Math.min, Math.max].map((f) => f(...points.map((p) => p[1])))
    let spots = 0
    for (let x = x0; x < x1; x += 0.7)
      for (let z = z0; z < z1; z += 0.7) {
        if (!inside([x, z], points)) continue
        spots++
        const { distance, front } = look(k, new Vector3(x, 20, z), new Vector3(0, -1, 0))
        assert.ok(front && 20 - distance > least && 20 - distance < ridge + 0.1, `${b.id} roof at ${x}, ${z}`)
      }
    assert.ok(spots > 60, `${b.id} ${spots} spots`)
    // From each side there is a wall on the outline.
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length],
        d = Math.hypot(q[0] - p[0], q[1] - p[1])
      let [u, v] = [(q[1] - p[1]) / d, -(q[0] - p[0]) / d]
      const [mx, mz] = middle(p, q)
      if (inside([mx + u * 0.1, mz + v * 0.1], points)) [u, v] = [-u, -v]
      for (let t = 0.3; t < d; t += 0.6)
        for (const y of [0.3, 1.3, 2.1]) {
          const [x, z] = [p[0] + ((q[0] - p[0]) * t) / d + u * 3, p[1] + ((q[1] - p[1]) * t) / d + v * 3]
          const { distance, front } = look(k, new Vector3(x, y, z), new Vector3(-u, 0, -v))
          assert.ok(
            front && Math.abs(distance - 3) < 0.25,
            `${b.id} side ${i}, ${t.toFixed(1)} m, ${y} m up: ${distance}`
          )
        }
    })
  }
})
