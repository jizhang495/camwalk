import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Mesh, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import franklin from '../../client/src/three/blocks/w26987100'
import store from '../../client/src/three/blocks/w160959057'
import precincts from '../../client/src/three/blocks/w26987101'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { balconies, deep, franklinGround, franklinSolids, inPlan, through } from '../../client/src/three/regional/franklinPlan' // prettier-ignore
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
  const mesh = new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3)))
  return { count, mesh, site }
}

test('The Rosalind Franklin Building, its cycle store and the Precincts are closed on every side', () => {
  const ray = new Raycaster(),
    gaps: string[] = []
  const middle = balconies[through].from + 2.5
  for (const [model, most, heights, top] of [
    [franklin, 38000, [0.4, 1.8, 2.8, 4, 5.3], 5.4],
    [store, 6000, [0.4, 1.5, 2.5], 2.6],
    [precincts, 14000, [0.4, 1.6, 2.6], 2.6],
  ] as [BuildingDetail, number, number[], number][]) {
    const { count, mesh, site } = shell(model)
    if (process.env.COUNT) console.log(model.name, count)
    assert.ok(count < most, `${model.name}: ${count} triangles`)
    const p = site.points,
      n = p.length
    for (let i = 0; i < n; i++) {
      const [a, b] = [p[i], p[(i + 1) % n]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const out = new Vector3(-(b[1] - a[1]) / w, 0, (b[0] - a[0]) / w)
      for (let d = 0.35; d < w - 0.3; d += 0.81)
        for (const y of heights) {
          const along = i ? d : w - d
          // The way through the middle house is open.
          if (model === franklin && i % 2 === 0 && y < 2.5 && Math.abs(along - middle) < 1.4) continue
          const x = a[0] + ((b[0] - a[0]) * d) / w,
            z = a[1] + ((b[1] - a[1]) * d) / w
          ray.set(new Vector3(x + out.x * 0.9, y, z + out.z * 0.9), out.clone().negate())
          ray.far = 5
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
    for (let x = Math.min(...xs) + 0.4; x < Math.max(...xs); x += 1.1)
      for (let z = Math.min(...zs) + 0.4; z < Math.max(...zs); z += 1.1) {
        if (![-0.42, 0.42].every((s) => inside(x, z + s))) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        ray.far = 60
        const y = ray.intersectObject(mesh)[0]?.point.y ?? -1
        if (y < top) gaps.push(`${model.id} roof at ${x.toFixed(1)}, ${z.toFixed(1)}: ${y.toFixed(1)}`)
      }
  }
  assert.deepEqual(gaps, [])
})

test('People can walk under the balconies and through the middle house to the lane', () => {
  balconies.forEach(({ from, to, l, r }, i) => {
    const m = (l + r) / 2
    for (const v of [1.4, 0.6, 0, -0.6, -1.4, -2.4, -3.1])
      assert.ok(streetClear(...inPlan(m, v), 0.33), `house ${i + 1} is shut at ${v}`)
    assert.ok(!streetClear(...inPlan(from + 0.62, 0.08), 0.05), 'post')
    assert.ok(!streetClear(...inPlan(to - 0.4, -1.5), 0.1), 'pier beside the lobby')
    assert.equal(streetClear(...inPlan(m, -6), 0.33), i === through)
  })
  const { l, r } = balconies[through]
  for (let v = -3; v > -deep - 1.2; v -= 0.3)
    assert.ok(streetClear(...inPlan((l + r) / 2, v), 0.33), `way ${v}`)
  assert.equal(franklinGround.solid.length, 2)
})

test('Walls, gates and shrubs around them leave the mapped ways free', () => {
  const ids = ['w160958984', 'w771118845', 'w138157378', 'w138157383', 'w1590428804']
  const ways = region.roads.filter((r) => ids.includes(r.id))
  assert.equal(new Set(ways.map((w) => w.id)).size, ids.length)
  const away = ([x, z]: Vec2, a: Vec2, b: Vec2) => {
    const [u, v] = [b[0] - a[0], b[1] - a[1]],
      t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v)))
    return Math.hypot(x - a[0] - u * t, z - a[1] - v * t)
  }
  const close: string[] = []
  for (const way of ways)
    for (const s of franklinSolids)
      for (const p of s.points) {
        const d = Math.min(...way.points.slice(1).map((q, i) => away(p, way.points[i], q)))
        if (d < Math.min(1.4, roadWidth(way) / 2)) close.push(`${s.id} on ${way.id}: ${d.toFixed(2)}`)
      }
  // The low lights stand at the edge of the garden path, and the open garden gate beside it.
  assert.deepEqual(
    [...new Set(close)].filter((c) => !/light|north/.test(c)),
    []
  )
  for (const way of ways.filter((w) => w.id !== 'w1590428804'))
    for (let i = 1; i < way.points.length; i++) {
      const [a, b] = [way.points[i - 1], way.points[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4)
      for (let j = 0; j <= n; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / n,
          z = a[1] + ((b[1] - a[1]) * j) / n
        assert.ok(streetClear(x, z, 0.33), `${way.id} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    }
})
