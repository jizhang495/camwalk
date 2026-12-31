import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { regionalApproaches } from '../../../client/src/geo/regionalApproaches'
import pub from '../../../client/src/three/blocks/w134949669'
import { Kit } from '../../../client/src/three/kit'
import { whiteSwanCorner } from '../../../client/src/three/regional/whiteSwanPlan'
import { collisionRing, length, occupies, streetClear, yawOf } from '../../../client/src/three/streetPlan'

const site = region.buildings.find((b) => b.id === pub.id)!
const { mill, kingston } = whiteSwanCorner(site.points)
const left = mill.at(-1)!,
  right = kingston[0]

test('The White Swan has two sashes per floor on Mill Road and glazed doors across the corner', () => {
  const k = new Kit('building')
  const wall = (a: Vec2, b: Vec2) => new Matrix4().makeRotationY(yawOf(a, b)).setPosition(a[0], 0, a[1])
  const front = wall(site.points[1], mill[0]).invert()
  const entrance = wall(left, right).invert()
  const sashes: Vec2[][] = [[], []]
  const door: number[] = []
  let frame = new Matrix4()
  k.sign = () => {}
  k.at = (x, y, z, yaw, paint) => {
    const previous = frame
    frame = previous.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    frame = previous
  }
  k.tri = (a, b, c, finish) => {
    const clear = finish.startsWith('plateGlass:')
    if (!clear && !finish.startsWith('glass:')) return
    const panes = [a, b, c].map((p) => new Vector3(...p).applyMatrix4(frame))
    const inFront = panes.map((p) => p.clone().applyMatrix4(front))
    if (inFront.every((p) => Math.abs(p.z) < 0.2 && p.x > 0 && p.x < length(site.points[1], mill[0]))) {
      const upper = inFront[0].y > 3.3
      if (!upper) assert.ok(clear, 'The ground-floor sashes should look into the taproom')
      const xs = inFront.map((p) => p.x)
      sashes[Number(upper)].push([Math.min(...xs), Math.max(...xs)])
    }
    const atDoor = panes.map((p) => p.applyMatrix4(entrance))
    // Measure the glass across the leaves at eye level, excluding the fanlight.
    if (clear && atDoor.every((p) => Math.abs(p.z) < 0.2 && p.y < 3)) {
      const ys = atDoor.map((p) => p.y)
      if (Math.min(...ys) < 1.6 && Math.max(...ys) > 1.6) door.push(...atDoor.map((p) => p.x))
    }
  }
  assert.ok(pub.mass(k, site))
  // Join the triangles of each upper and lower pane before counting windows.
  for (const row of sashes) {
    const openings: Vec2[] = []
    for (const [a, b] of row.sort((a, b) => a[0] - b[0])) {
      const previous = openings.at(-1)
      if (previous && a <= previous[1] + 0.03) previous[1] = Math.max(previous[1], b)
      else openings.push([a, b])
    }
    assert.equal(openings.length, 2)
  }
  assert.ok(Math.max(...door) - Math.min(...door) > 1.2)
})

test('The White Swan returns follow the collision outline and leave the full door approach clear', () => {
  const ring = collisionRing(site)
  assert.deepEqual(ring, [...site.points.slice(0, 2), ...mill, ...kingston, ...site.points.slice(3)])
  const w = length(left, right),
    dx = (right[0] - left[0]) / w,
    dz = (right[1] - left[1]) / w
  const at = (u: number, d: number): Vec2 => [
    left[0] + (w / 2 + u) * dx - d * dz,
    left[1] + (w / 2 + u) * dz + d * dx,
  ]
  for (const u of [-0.44, 0, 0.44]) {
    assert.ok(occupies(...at(u, -0.05), site))
    for (let d = 0.35; d <= 2.5; d += 0.1) assert.ok(streetClear(...at(u, d), 0.33))
  }
  const stop = regionalApproaches.find((s) => s.name === pub.name)
  assert.ok(stop && streetClear(...stop.pos, 0.46))
})
