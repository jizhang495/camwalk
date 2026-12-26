import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Mesh, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import buttery from '../../client/src/three/blocks/w160958890'
import kennedy from '../../client/src/three/blocks/w125080874'
import summer from '../../client/src/three/blocks/w160959029'
import walk from '../../client/src/three/blocks/w176038889'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { openRings } from '../../client/src/three/regional/openings'
import { crown, flights, foot, moundFloors } from '../../client/src/three/regional/moundPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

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
  k.ball = () => void (count += 80)
  model.mass!(k, site)
  assert.ok(corners.every(Number.isFinite))
  const mesh = new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3)))
  return { count, mesh, site }
}

test('The Kennedy Building and its neighbours are closed on every side', () => {
  const ray = new Raycaster(),
    gaps: string[] = []
  for (const [model, most, heights, top] of [
    [kennedy, 60000, [0.4, 2, 3.4, 5, 6.6, 7.2], 6.5],
    [walk, 6000, [0.4, 1.6, 2.2], 2.3],
    [buttery, 34000, [0.4, 1.6, 2.6, 3.8], 3.6],
    [summer, 5000, [0.4], 2.2],
  ] as [BuildingDetail, number, number[], number][]) {
    const { count, mesh, site } = shell(model)
    if (process.env.COUNT) console.log(model.name, count)
    assert.ok(count < most, `${model.name}: ${count} triangles`)
    // Walkers meet the porch of the Buttery at the end of its outline.
    const p = openRings.get(site.id) ?? site.points,
      n = p.length
    for (let i = 0; i < n; i++) {
      const [a, b] = [p[i], p[(i + 1) % n]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const out = new Vector3(-(b[1] - a[1]) / w, 0, (b[0] - a[0]) / w)
      for (let d = 0.35; d < w - 0.3; d += 0.55)
        for (const y of heights) {
          // Above the ceiling of the porch.
          if (model === buttery && y > 3 && i > 7 && i < 11) continue
          const x = a[0] + ((b[0] - a[0]) * d) / w,
            z = a[1] + ((b[1] - a[1]) * d) / w
          ray.set(new Vector3(x + out.x * 0.9, y, z + out.z * 0.9), out.clone().negate())
          ray.far = 8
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
    for (let x = Math.min(...xs) + 0.3; x < Math.max(...xs); x += 0.7)
      for (let z = Math.min(...zs) + 0.3; z < Math.max(...zs); z += 0.7) {
        if (!inside(x, z)) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        ray.far = 60
        const y = ray.intersectObject(mesh)[0]?.point.y ?? -1
        if (y < top) gaps.push(`${model.id} roof at ${x.toFixed(1)}, ${z.toFixed(1)}: ${y.toFixed(1)}`)
      }
  }
  assert.deepEqual(gaps, [])
})

test('The porch of the Buttery is open where it is drawn, and the old recess is shut', () => {
  assert.equal(openRings.get(buttery.id)?.length, 13)
  assert.ok(streetClear(-678.6, 401, 0.3), 'in front of the porch')
  assert.ok(streetClear(-678.6, 404.2, 0.3), 'inside the porch')
  assert.ok(streetClear(-676, 404.4, 0.3), 'from the ramp')
  assert.ok(!streetClear(-677, 403.2, 0.1), 'brick pier')
  assert.ok(!streetClear(-684, 403.6, 0.1), 'behind the first windows')
  assert.ok(!streetClear(-678.6, 406.6, 0.1), 'behind the doors')
})

test('People walk up all four flights of the Mound and across its lawn', () => {
  const ground = terrainHeight(-773, 469)
  for (const { way, at } of flights) {
    const road = region.roads.find((r) => r.id === way)!
    const away = Math.min(...road.points.map(([x, z]) => Math.hypot(x - at[0], z - at[1])))
    assert.ok(away < 2.6, `${way} ends ${away.toFixed(1)} m from its steps`)
    const mid: Vec2 = [-773, 469],
      l = Math.hypot(mid[0] - at[0], mid[1] - at[1])
    let before = walkHeight(at[0] - ((mid[0] - at[0]) / l) * 0.4, at[1] - ((mid[1] - at[1]) / l) * 0.4)
    assert.ok(Math.abs(before - ground) < 0.12)
    for (let d = 0; d < l - 1.8; d += 0.1) {
      const x = at[0] + ((mid[0] - at[0]) * d) / l,
        z = at[1] + ((mid[1] - at[1]) * d) / l,
        y = walkHeight(x, z)
      assert.ok(y - before < 0.12 && y - before > -0.03, `${way} jumps at ${d.toFixed(1)}`)
      assert.ok(streetClear(x, z, 0.33), `${way} is blocked at ${d.toFixed(1)}`)
      before = y
    }
    assert.ok(Math.abs(before - crown) < 0.02)
  }
  assert.ok(!streetClear(-773, 469, 0.3), 'the seat is solid')
  assert.equal(moundFloors.length, 11)
  assert.equal(foot.length, 8)
})
