import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Color, Matrix4, Ray, Vector3 } from 'three'
import { Kit } from '../../client/src/three/kit'
import { chapelPlan, cupolaSpire, lodgePlan } from '../../client/src/three/Kings'
import { buildingLevel } from '../../client/src/three/foundations'
import { collegeMasonry } from '../../client/src/three/Pembroke'
import { collegeBase } from '../../client/src/three/pembrokeGround'
import { collegeLocal, collegeYaw, gate } from '../../client/src/three/pembrokePlan'
import { reduceBuilding } from '../../tools/horizon/building'
import { chapelOpenings, towerOpenings } from '../../tools/horizon/inlays'
import type { Point } from '../../tools/horizon/types'

// Look through a specific window in local metres. Count the intersections
// on the front face including any backing or protruding second skin.
function facade(k: Kit, id: string, error: number, [x, y, z, yaw]: readonly number[], limit: number) {
  const inverse = new Matrix4().makeRotationY(yaw).setPosition(x, y, z).invert()
  const local = (v: Point) => new Vector3(...v).applyMatrix4(inverse)
  const faces: [Vector3, Vector3, Vector3, number][] = []
  reduceBuilding(k, id, error, (a, b, c, colour) => {
    faces.push([local(a), local(b), local(c), new Color().fromArray(colour).getHex()])
  })
  assert.ok(faces.length < limit, `${id} has ${faces.length} triangles`)
  return (origin: Point, direction: Point, distance: number) => {
    const ray = new Ray(new Vector3(...origin), new Vector3(...direction))
    const hit = new Vector3(),
      colours: number[] = []
    for (const [a, b, c, colour] of faces) {
      if (!ray.intersectTriangle(a, b, c, false, hit)) continue
      const d = hit.distanceTo(ray.origin)
      if (d > distance + 1) continue
      assert.ok(Math.abs(d - distance) < 0.001, `off-plane at ${hit.toArray()}`)
      colours.push(colour)
    }
    assert.equal(colours.length, 1, `expected one layer at ${origin}`)
    return colours[0]
  }
}

test('both tiers cut the tall chapel windows into the wall, retaining mullions for zoom', () => {
  const k = new Kit()
  chapelOpenings(k)
  const { origin, span, halfWidth } = chapelPlan
  for (const error of [1.8, 0.34]) {
    const colour = facade(k, 'w164848633', error, origin, error < 1 ? 25000 : 7000)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) {
        const x = ((i - 5.5) * span) / 12
        const sample = (u: number, y: number) => colour([u, y, side * 10], [0, 0, -side], 10 - halfWidth)
        assert.equal(sample(x + 0.013, 23.5), 0x506274)
        assert.equal(sample(x - 0.56, 16) === 0x506274, error >= 1)
      }
      assert.equal(colour([side * 48, 23, 0.2], [-side, 0, 0], 48 - span / 2), 0x506274)
    }
  }
})

test('The distant King’s gatehouse keeps a continuous silhouette from the clock drum to the tip', () => {
  const k = new Kit()
  chapelOpenings(k)
  const [x, y, z] = lodgePlan.origin
  for (const error of [1.8, 0.34]) {
    const spans: [number, number][] = []
    reduceBuilding(k, 'w164848633', error, (a, b, c) => {
      if ([a, b, c].some(([u, , v]) => Math.hypot(u - x, v - z) > 2.4)) return
      spans.push([Math.min(a[1], b[1], c[1]), Math.max(a[1], b[1], c[1])])
    })
    let skyline = y + 14
    for (const [bottom, top] of spans.sort((a, b) => a[0] - b[0])) {
      if (bottom > skyline + 0.05) break
      skyline = Math.max(skyline, top)
    }
    assert.ok(skyline - y >= cupolaSpire.base + cupolaSpire.height - 0.1, `gap above ${skyline - y} m`)
  }
})

test("Great St Mary's keeps a single dark dial with a gold rim and arched belfry lights", () => {
  const k = new Kit()
  towerOpenings(k)
  const id = 'w26344507'
  for (const error of [1.8, 0.34]) {
    const colour = facade(k, id, error, [33.79, buildingLevel(id), -147.76, 0.0713], error < 1 ? 4100 : 1200)
    const west = (y: number, z: number) => colour([-1, y, z], [1, 0, 0], 1)
    assert.equal(west(18.9, 0.4), 0x162234)
    assert.equal(west(18.9, 1.82), error < 1 ? 0xecc77a : 0xe5b758)
    for (const z of [-1.08, 1.08]) assert.equal(west(28.18, z), 0x25272b)
  }
})

test('the Old Court lantern keeps all six shafts between base and cap', () => {
  const k = new Kit()
  k.at(gate[0], 0, gate[1], collegeYaw, () => collegeMasonry(k))
  for (const error of [1.8, 0.34]) {
    const shafts = new Set<number>()
    let tip = 0
    reduceBuilding(k, 'w136601302', error, (a, b, c) => {
      const low = Math.min(a[1], b[1], c[1]) - collegeBase
      const high = Math.max(a[1], b[1], c[1]) - collegeBase
      if (high < 19.7) return
      const [x, z] = collegeLocal(a[0], a[2])
      const dx = x - 6.41,
        dz = z - 41.73
      if (Math.hypot(dx, dz) < 0.4) tip = Math.max(tip, high)
      if (low < 16.9 || low > 17.1 || high > 20.1) return
      for (let i = 0; i < 6; i++) {
        const t = (i * Math.PI) / 3
        if (Math.hypot(dx - 1.2 * Math.sin(t), dz - 1.2 * Math.cos(t)) < 0.18) shafts.add(i)
      }
    })
    assert.equal(shafts.size, 6)
    assert.ok(tip > 22.9)
  }
})
