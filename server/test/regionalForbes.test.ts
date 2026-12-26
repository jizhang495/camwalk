import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Euler, Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import north from '../../client/src/three/blocks/w133762432'
import south from '../../client/src/three/blocks/w133762435'
import library from '../../client/src/three/blocks/w98523431'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import { gate, onForbes, onGate } from '../../client/src/three/regional/ashbyPlan'
import { shrubSize } from '../../client/src/three/regional/ashbyPlanting'
import { planted } from '../../client/src/three/regional/places/plans/ashbyCourt'
import { crossesWall, occupies, streetClear } from '../../client/src/three/streetPlan'

const siteOf = (id: string) => region.buildings.find((b) => b.id === id)!
const corners = [-0.5, 0.5]
const quads = [
  [0, 1, 3, 2],
  [4, 5, 7, 6],
  [0, 1, 5, 4],
  [2, 3, 7, 6],
  [0, 2, 6, 4],
  [1, 3, 7, 5],
]

/** The flat faces of a model on the map, without a renderer. */
function shell(model: typeof library) {
  const k = new Kit(),
    faces: [Vector3, Vector3, Vector3][] = []
  let matrix = new Matrix4(),
    triangles = 0
  const put = (x: number, y: number, z: number) => {
    const p = new Vector3(x, y, z).applyMatrix4(matrix)
    assert.ok(Number.isFinite(p.x + p.y + p.z), model.id)
    return p
  }
  k.at = (x, y, z, yaw, paint) => {
    const prior = matrix
    matrix = prior.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    matrix = prior
  }
  k.box = (x, y, z, w, h, d, tint, rx = 0, ry = 0, rz = 0) => {
    assert.ok(w > 0 && h > 0 && d > 0, [model.id, tint, w, h, d].join(' '))
    const turn = new Matrix4().makeRotationFromEuler(new Euler(rx, ry, rz)).setPosition(x, y, z)
    const p = corners.flatMap((i) =>
      corners.flatMap((j) =>
        corners.map((l) => put(...new Vector3(i * w, j * h, l * d).applyMatrix4(turn).toArray()))
      )
    )
    for (const [a, b, c, e] of quads) faces.push([p[a], p[b], p[c]], [p[a], p[c], p[e]])
    triangles += 12
  }
  k.tri = (a, b, c) => {
    faces.push([put(...a), put(...b), put(...c)])
    triangles++
  }
  k.cyl = (x, y, z, _top, _foot, _h, _tint, sides = 12) => {
    put(x, y, z)
    triangles += 4 * sides
  }
  k.rod = (x, y, z, X, Y, Z, _r, _tint, sides = 8) => {
    put(x, y, z)
    put(X, Y, Z)
    triangles += 2 * sides
  }
  const site = siteOf(model.id)
  rigid(k, foundationLevel(site), () => assert.equal(model.mass!(k, site), true))
  /** The highest face above a point, relative to the floor. */
  const top = ([x, z]: Vec2) => {
    let high = -Infinity
    for (const [a, b, c] of faces) {
      if (Math.min(a.x, b.x, c.x) > x || Math.max(a.x, b.x, c.x) < x) continue
      if (Math.max(a.y, b.y, c.y) < high) continue
      const area = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)
      if (Math.abs(area) < 1e-9) continue
      const u = ((x - a.x) * (c.z - a.z) - (c.x - a.x) * (z - a.z)) / area,
        v = ((b.x - a.x) * (z - a.z) - (x - a.x) * (b.z - a.z)) / area
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6)
        high = Math.max(high, a.y + u * (b.y - a.y) + v * (c.y - a.y))
    }
    return high
  }
  return { top, triangles }
}

test('A roof closes the library and both pavilions from above', () => {
  const { top, triangles } = shell(library)
  assert.ok(triangles < 60000, String(triangles))
  const around = [
    [0.5, 0],
    [-0.5, 0],
    [0, 0.5],
    [0, -0.5],
  ]
  // From the eaves of the arcade to the parapets of the half octagon.
  for (let x = 0.4; x < 25.6; x += 0.9)
    for (let z = -11.2; z < 11.3; z += 0.9) {
      // The links leave a notch in the open beside the ends of the octagon.
      if (x > 13.4 && x < 15.4 && Math.abs(z) > 9.2) continue
      const p = onForbes(x, z)
      if (around.every(([a, b]) => occupies(p[0] + a, p[1] + b, siteOf(library.id))))
        assert.ok(top(p) > 6.5, `${x.toFixed(1)}, ${z.toFixed(1)} is ${top(p).toFixed(1)} m high`)
    }
  for (const model of [north, south]) {
    const { top, triangles } = shell(model),
      ring = siteOf(model.id).points
    assert.ok(triangles < 25000, `${model.id} ${triangles}`)
    const middle = [0, 1].map((i) => ring.reduce((sum, p) => sum + p[i] / ring.length, 0))
    for (const p of ring)
      for (let t = 0; t < 0.98; t += 0.07) {
        const at = middle.map((m, i) => m + (p[i] - m) * t) as Vec2
        assert.ok(top(at) > 2.5 && top(at) < 3.1, `${model.id} ${top(at)}`)
      }
  }
})

test('The gate of Ashby Court stands open between its posts and shut beside them', () => {
  const [from, to] = [onGate(0, 6), onGate(0, -7)]
  for (let v = -6; v <= 5; v += 0.2) assert.ok(streetClear(...onGate(0, v), 0.45), String(v))
  const path = walkingRoute(from, to)
  assert.ok(path.length > 1)
  path.slice(1).forEach((p, i) => assert.ok(!crossesWall(path[i], p)))
  const walk = path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0)
  assert.ok(walk < 16, walk.toFixed(1))
  for (const s of [-1, 1]) {
    const u = s * ((gate.post.u + gate.pier.u) / 2)
    assert.ok(crossesWall(onGate(u, 1), onGate(u, -1.6)), String(s))
  }
})

test('One walks through the arcade of the library, but not through its octagon or a tall shrub', () => {
  for (const v of [-6, 0, 6]) assert.ok(streetClear(...onForbes(1.2, v), 0.33), 'arcade at ' + v)
  assert.ok(!streetClear(...onForbes(4, 0), 0.33))
  const shrubs = planted.flat(2).filter((p) => p.kind === 'shrub' && 0.95 * shrubSize(p) > 0.9)
  assert.ok(shrubs.length > 20)
  for (const { at } of shrubs) assert.ok(!streetClear(...at, 0.33), 'shrub at ' + at)
})

test('Each arrival stands on open ground and faces its own building', () => {
  for (const { id, view } of [library, north, south]) {
    const [x, z, tx, tz] = view
    assert.ok(streetClear(x, z, 0.45), id)
    // The gate and its pavilions are seen through open air. The piers stand 0.4 m behind the front.
    const near = 0.92
    assert.ok(!crossesWall([x, z], [x + (tx - x) * near, z + (tz - z) * near]), id)
    assert.ok(occupies(tx, tz, siteOf(id), 1.6), id)
  }
})
