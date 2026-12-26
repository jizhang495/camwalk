import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, DoubleSide, Euler, Float32BufferAttribute, Matrix4, Mesh, MeshBasicMaterial, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import surgery from '../../client/src/three/blocks/w119609784'
import pightle from '../../client/src/three/blocks/w121517487'
import garage from '../../client/src/three/blocks/w160958920'
import number3 from '../../client/src/three/blocks/w161911275'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { newnhamWalkSolids, porch, surgery as plot, surgeryRing, three, threeRing } from '../../client/src/three/regional/newnhamWalkPlan' // prettier-ignore
import { roadWidth, streetClear } from '../../client/src/three/streetPlan'

// Boxes and loose faces of a model as one mesh, and its triangles in all.
function shell(model: BuildingDetail) {
  const site = region.buildings.find((b) => b.id === model.id)!
  const k = new Kit('building'),
    corners: number[] = [],
    box = new BoxGeometry().toNonIndexed().getAttribute('position')
  let base = new Matrix4(),
    count = 0
  const put = (v: Vector3) => corners.push(...v.applyMatrix4(base).toArray())
  k.at = (x, y, z, yaw, paint) => {
    const before = base
    base = before.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    base = before
  }
  k.tri = (a, b, c) => {
    count++
    for (const p of [a, b, c]) put(new Vector3(...p))
  }
  k.box = (x, y, z, w, h, d, _finish, rx = 0, ry = 0, rz = 0) => {
    count += 12
    assert.ok(Math.min(w, h, d) > 0, `empty box at ${x}, ${y}`)
    const turn = new Matrix4().compose(
      new Vector3(x, y, z),
      new Quaternion().setFromEuler(new Euler(rx, ry, rz)),
      new Vector3(w, h, d)
    )
    for (let i = 0; i < box.count; i++) put(new Vector3().fromBufferAttribute(box, i).applyMatrix4(turn))
  }
  k.cyl = (_x, _y, _z, _a, _b, _h, _finish, sides = 12) => void (count += 4 * sides)
  k.rod = (_x, _y, _z, _a, _b, _c, _r, _finish, sides = 8) => void (count += 4 * sides)
  k.sign = () => void (count += 2)
  model.mass!(k, site)
  assert.ok(corners.every(Number.isFinite))
  // Loose faces are drawn from both sides.
  const mesh = new Mesh(
    new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3)),
    new MeshBasicMaterial({ side: DoubleSide })
  )
  return { count, mesh, site }
}
const area = (p: Vec2[]) =>
  p.reduce((sum, [x, z], i) => {
    const [u, v] = p[(i + 1) % p.length]
    return sum + x * v - u * z
  }, 0) / 2

test('The Pightle, its garage, the surgery and 3 Newnham Walk are closed on every side', () => {
  const ray = new Raycaster(),
    gaps: string[] = []
  for (const [model, ring, most, heights, top] of [
    [pightle, undefined, 22000, [0.4, 1.5, 3.2, 5, 6.9], 7],
    [garage, undefined, 2500, [0.4, 1.5], 1.7],
    [surgery, surgeryRing, 9000, [0.4, 1.5, 2.1], 2.2],
    [number3, threeRing, 22000, [0.4, 1.5, 2.4, 3], 3.2],
  ] as [BuildingDetail, Vec2[] | undefined, number, number[], number][]) {
    const { count, mesh, site } = shell(model)
    if (process.env.COUNT) console.log(model.name, count)
    assert.ok(count < most, `${model.name}: ${count} triangles`)
    const p = ring ?? site.points,
      n = p.length,
      turn = Math.sign(area(p))
    for (let i = 0; i < n; i++) {
      const [a, b] = [p[i], p[(i + 1) % n]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const out = new Vector3((turn * (b[1] - a[1])) / w, 0, (-turn * (b[0] - a[0])) / w)
      for (let d = 0.3; d < w - 0.25; d += 0.67)
        for (const y of heights) {
          const x = a[0] + ((b[0] - a[0]) * d) / w,
            z = a[1] + ((b[1] - a[1]) * d) / w
          ray.set(new Vector3(x + out.x * 0.5, y, z + out.z * 0.5), out.clone().negate())
          ray.far = 1.4
          if (!ray.intersectObject(mesh).length) gaps.push(`${model.id} edge ${i} at ${d.toFixed(1)}, ${y}`)
        }
    }
    // From above every point inside lies under a roof.
    const inside = (x: number, z: number) =>
      p.reduce((odd, [u, v], i) => {
        const [s, t] = p[(i + 1) % n]
        return v > z !== t > z && x < ((s - u) * (z - v)) / (t - v) + u ? !odd : odd
      }, false)
    const xs = p.map((q) => q[0]),
      zs = p.map((q) => q[1])
    for (let x = Math.min(...xs) + 0.4; x < Math.max(...xs); x += 0.9)
      for (let z = Math.min(...zs) + 0.4; z < Math.max(...zs); z += 0.9) {
        if (![-0.35, 0.35].every((s) => inside(x, z + s))) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        ray.far = 60
        const y = ray.intersectObject(mesh)[0]?.point.y ?? -1
        if (y < top) gaps.push(`${model.id} roof at ${x.toFixed(1)}, ${z.toFixed(1)}: ${y.toFixed(1)}`)
      }
  }
  assert.deepEqual(gaps, [])
})

test('People can reach the doors, and the walls and cars are solid', () => {
  for (const [u, v] of [
    [-1.6, 9.9],
    [-0.6, 9.9],
    [0.9, 9.9],
    [1, 20],
    [1, 3],
  ])
    assert.ok(streetClear(...plot.map(u, v), 0.33), `surgery at ${u}, ${v}`)
  for (const v of [0.4, -0.5, -2, -4, -6])
    assert.ok(streetClear(...three.map(porch.u, v), 0.33), `porch at ${v}`)
  // Through the gateway of number 3, up the drive of The Pightle and into the car park.
  for (const [x, z] of [
    [-422.4, 497.6],
    [-422.4, 499.3],
    [-422.4, 501],
    [-512.2, 493],
    [-512.2, 494.7],
    [-512, 497],
    [-458, 499.4],
    [-464, 505],
  ] as Vec2[])
    assert.ok(streetClear(x, z, 0.33), `way at ${x}, ${z}`)
  for (const s of newnhamWalkSolids) {
    const x = s.points.reduce((t, p) => t + p[0], 0) / s.points.length,
      z = s.points.reduce((t, p) => t + p[1], 0) / s.points.length
    assert.ok(!streetClear(x, z, 0.05), s.id)
  }
})

test('Hedges, walls and piers leave the mapped ways free', () => {
  const away = ([x, z]: Vec2, a: Vec2, b: Vec2) => {
    const [u, v] = [b[0] - a[0], b[1] - a[1]],
      t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v)))
    return Math.hypot(x - a[0] - u * t, z - a[1] - v * t)
  }
  const close: string[] = []
  for (const way of region.roads) {
    if (!way.points.some(([x, z]) => x > -620 && x < -340 && z > 420 && z < 600)) continue
    for (const s of newnhamWalkSolids)
      for (const p of s.points) {
        const d = Math.min(...way.points.slice(1).map((q, i) => away(p, way.points[i], q)))
        if (d < Math.min(1.4, roadWidth(way) / 2)) close.push(`${s.id} on ${way.id}: ${d.toFixed(2)}`)
      }
  }
  assert.deepEqual([...new Set(close)], [])
})
