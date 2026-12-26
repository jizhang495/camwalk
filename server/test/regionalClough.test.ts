import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Mesh, Quaternion, Raycaster, Vector3 } from 'three' // prettier-ignore
import { region } from '../../client/src/geo/region'
import clough from '../../client/src/three/blocks/w125079761'
import { Kit } from '../../client/src/three/kit'
import { cloughSolids, inPlan } from '../../client/src/three/regional/cloughPlan'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'

const site = region.buildings.find((b) => b.id === clough.id)!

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
  clough.mass!(k, site)
  assert.ok(corners.every(Number.isFinite))
  return { count, mesh: new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners, 3))) } // prettier-ignore
}

test('Clough Hall is closed above the buttery and from the garden', () => {
  const { count, mesh } = shell()
  assert.ok(count < 78000, `${count} triangles`)
  const ray = new Raycaster(),
    a = inPlan(0, 0),
    b = inPlan(0, 1)
  const south = new Vector3(b[0] - a[0], 0, b[1] - a[1])
  const open = (u: number, v: number, y: number, turn: 1 | -1) => {
    const [x, z] = inPlan(u, v)
    ray.set(new Vector3(x, y, z), south.clone().multiplyScalar(turn))
    ray.far = 14
    return !ray.intersectObject(mesh).length
  }
  const gaps: string[] = []
  // The buttery ends at 4.1 m. Everything above it belongs to this model.
  for (let u = 31; u < 68; u += 0.75)
    for (const y of [4.4, 5.2, 6.4, 6.9]) if (open(u, -32, y, 1)) gaps.push(`north ${u}, ${y}`)
  for (let u = -18; u < 68.5; u += 0.75)
    for (const y of [0.5, 2, 3.7, 4.5, 6, 6.9]) if (open(u, 9, y, -1)) gaps.push(`south ${u}, ${y}`)
  assert.deepEqual(gaps, [])
})

test('railings, seats and shrubs of Clough Hall leave every mapped way free', () => {
  const ids = ['w160958977', 'w160958986', 'w160958997', 'w3997769', 'w160958945']
  const ways = region.roads.filter((r) => ids.includes(r.id))
  assert.equal(ways.length, ids.length)
  for (const way of ways)
    for (const s of cloughSolids)
      for (const [x, z] of s.points) {
        const away = Math.sqrt(
          Math.min(...way.points.slice(1).map((q, i) => nearest(x, z, way.points[i], q)))
        )
        assert.ok(away > roadWidth(way) / 2 + 0.15, `${s.id} on ${way.id}: ${away.toFixed(2)}`)
      }
})
