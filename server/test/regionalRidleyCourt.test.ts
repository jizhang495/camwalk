import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Mesh, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import westBlock from '../../client/src/three/blocks/w138157368'
import dashwoodHouse from '../../client/src/three/blocks/w138157371'
import chapelModel from '../../client/src/three/blocks/w138157375'
import northBlock from '../../client/src/three/blocks/w26987098'
import { Kit } from '../../client/src/three/kit'
import { dashwood, north, ridleyCourtSolids, west } from '../../client/src/three/regional/ridleyCourtPlan'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'

// Boxes and loose faces of the model as one mesh, and its triangles in all.
function shell(model: BuildingDetail) {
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
  model.mass!(k, region.buildings.find((b) => b.id === model.id)!)
  assert.ok(corners.every(Number.isFinite))
  return { count, mesh: new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3))) } // prettier-ignore
}

test('the court buildings of Ridley Hall are closed on every side', () => {
  const chapel = region.buildings.find((b) => b.id === chapelModel.id)!.points
  const ray = new Raycaster(),
    gaps: string[] = []
  for (const [model, ring, heights, limit] of [
    [chapelModel, chapel, [0.4, 1.6, 2.5, 3.6, 4.9, 5.9], 25000],
    [northBlock, north, [0.4, 1.6, 3, 4.8, 6.3, 7.6, 8.6, 8.85], 25000],
    [westBlock, west, [0.4, 1.6, 3, 4.8, 6.3, 7.6, 8.6, 8.85], 25000],
    [dashwoodHouse, dashwood, [0.4, 1.6, 3, 4.8, 5.8, 6.5], 8000],
  ] as [BuildingDetail, Vec2[], number[], number][]) {
    const { count, mesh } = shell(model)
    assert.ok(count < limit, `${model.name}: ${count} triangles`)
    ring.forEach(([ax, az], i) => {
      const [bx, bz] = ring[(i + 1) % ring.length],
        long = Math.hypot(bx - ax, bz - az),
        u = [(bx - ax) / long, (bz - az) / long]
      for (let s = 0.35; s < long - 0.3; s += 0.7)
        for (const y of heights) {
          // From just outside the face to half a metre behind it, or to the back of the copper slope.
          const out = 0.62
          ray.set(
            new Vector3(ax + u[0] * s - u[1] * out, y, az + u[1] * s + u[0] * out),
            new Vector3(u[1], 0, -u[0])
          )
          ray.far = out + (model === dashwoodHouse ? 1.2 : 0.6)
          if (!ray.intersectObject(mesh).length) gaps.push(`${model.name} ${i} ${s.toFixed(2)}, ${y}`)
        }
    })
  }
  assert.deepEqual(gaps, [])
})

test('the walls in the court of Ridley Hall leave the mapped ways free', () => {
  const ids = ['w138157379', 'w138157378', 'w138157382', 'w138157384', 'w771118845', 'w1590428804']
  const ways = region.roads.filter((r) => ids.includes(r.id)),
    close: string[] = []
  assert.equal(new Set(ways.map((w) => w.id)).size, ids.length)
  for (const way of ways)
    for (const s of ridleyCourtSolids)
      for (const [x, z] of s.points) {
        const away = Math.sqrt(Math.min(...way.points.slice(1).map((q, i) => nearest(x, z, way.points[i], q))))
        if (away <= Math.min(roadWidth(way) / 2 + 0.1, 0.7))
          close.push(`${s.id} on ${way.id}: ${away.toFixed(2)}`)
      }
  assert.deepEqual(close, [])
})
