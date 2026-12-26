import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Mesh, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import ridley from '../../client/src/three/blocks/w26987102'
import { Kit } from '../../client/src/three/kit'
import { arch, fronts, line, ridleyGround, ridleySolids } from '../../client/src/three/regional/ridleyEastPlan'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'

const site = region.buildings.find((b) => b.id === ridley.id)!

// Boxes and loose faces of the model as one mesh, and its triangles in all.
function shell() {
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
  ridley.mass!(k, site)
  assert.ok(corners.every(Number.isFinite))
  return { count, mesh: new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3))) } // prettier-ignore
}

test('the walls of Ridley Hall are closed on every front', () => {
  const { count, mesh } = shell()
  assert.ok(count < 60000, `${count} triangles`)
  const ray = new Raycaster(),
    gaps: string[] = []
  const look = (name: string, [ax, az]: Vec2, [bx, bz]: Vec2, heights: number[], out = 3) => {
    const long = Math.hypot(bx - ax, bz - az),
      u = [(bx - ax) / long, (bz - az) / long]
    for (let s = 0.4; s < long - 0.3; s += 0.9)
      for (const y of heights) {
        // Seen from outside, the front runs from left to right.
        const x = ax + u[0] * s,
          z = az + u[1] * s
        ray.set(new Vector3(x - u[1] * out, y, z + u[0] * out), new Vector3(u[1], 0, -u[0]))
        ray.far = out + 1
        if (!ray.intersectObject(mesh).length) gaps.push(`${name} ${s.toFixed(2)}, ${y}`)
      }
  }
  const low = [0.3, 1.4, 2.7, 3.6, 5.5, 6.6, 8.2]
  look('lodge', fronts.lodgeEast.a, fronts.lodgeEast.b, low)
  look('south range', fronts.rangeSouth.a, fronts.rangeSouth.b, low)
  look('north range', fronts.rangeNorth.a, fronts.rangeNorth.b, low)
  look('hall gable', fronts.hallEast.a, fronts.hallEast.b, low)
  look('hall', fronts.hallNorth.a, fronts.hallNorth.b, low, 1.6)
  look('lodge garden', fronts.lodgeSouth.a, fronts.lodgeSouth.b, low)
  look('tower', fronts.towerEast.a, fronts.towerEast.b, [3.7, 5.5, 7.4, 9, 11, 12.6])
  look('court', [line.west, line.hall.south], [line.west, line.lodge.north], [3.7, 5.5, 7.4, 8.2])
  assert.deepEqual(gaps, [])
})

test('the gate of Ridley Hall is open to walkers and its grounds leave the mapped ways free', () => {
  const ids = ['w138157382', 'w138157383', 'w138157384', 'w3997833', 'w3997937', 'w1590428804']
  const ways = region.roads.filter((r) => ids.includes(r.id))
  assert.equal(new Set(ways.map((w) => w.id)).size, ids.length)
  const close: string[] = []
  for (const way of ways)
    for (const s of ridleySolids)
      for (const [x, z] of s.points) {
        const away = Math.sqrt(Math.min(...way.points.slice(1).map((q, i) => nearest(x, z, way.points[i], q))))
        // The mapped service road runs close along the lodge, whose porch and bay reach into its width.
        const near = way.id === 'w138157383' && s.id === 'ridley-porch' ? 1.1 : roadWidth(way) / 2 + 0.1
        if (away <= near) close.push(`${s.id} on ${way.id}: ${away.toFixed(2)}`)
      }
  assert.deepEqual(close, [])
  for (const ring of ridleyGround.solid)
    for (const [x, z] of ring)
      if (x < -406 && x > -420) assert.ok(Math.abs(z - arch.middle) > arch.half - 0.01, `${x}, ${z}`)
})
