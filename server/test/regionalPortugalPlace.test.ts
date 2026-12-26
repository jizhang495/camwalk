import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import nine from '../../client/src/three/blocks/w172399442'
import row from '../../client/src/three/blocks/w172401325'
import pair from '../../client/src/three/blocks/w965569326'
import hawks from '../../client/src/three/blocks/w172399440'
import calder from '../../client/src/three/blocks/w172401324'
import nineteen from '../../client/src/three/blocks/w172401328'
import helix from '../../client/src/three/blocks/w172401331'
import hythe21 from '../../client/src/three/blocks/w172401330'
import hythe22 from '../../client/src/three/blocks/w172401329'
import hythe22A from '../../client/src/three/blocks/w172401327'
import maypole from '../../client/src/three/blocks/w45827856'
import dove from '../../client/src/three/blocks/w172410438'
import fifteen from '../../client/src/three/blocks/w172410442'
import { Kit } from '../../client/src/three/kit'
import { frontFrame, fronts, maypoleId } from '../../client/src/three/regional/portugalPlan'
import { regionalWalls } from '../../client/src/three/regional/regionalWalls'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [
  nine,
  row,
  pair,
  hawks,
  calder,
  nineteen,
  helix,
  hythe21,
  hythe22,
  hythe22A,
  maypole,
  dove,
  fifteen,
]

test('Portugal Place stays clear between its doorsteps and railings', () => {
  let walked = 0
  for (const id of ['w172401326', 'w207564855', 'w157026421']) {
    const line = region.roads.find((r) => r.id === id)!.points
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
      for (let j = 0; j <= n; j++) {
        const [x, z] = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        // The corner bollards and the ends of the lane belong to the streets beside it.
        if (z > -590 || x < 62 || x > 131) continue
        assert.ok(streetClear(x, z, 0.33), `${id} is blocked at ${x.toFixed(1)}, ${z.toFixed(1)}`)
        walked++
      }
    }
  }
  assert.ok(walked > 100)
})

test('1.8 m of the lane stay clear past every doorstep and railing', () => {
  const [a, b] = region.roads.find((r) => r.id === 'w172401326')!.points,
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  for (let s = 3; s < d - 3; s += 0.25) {
    let run = 0,
      best = 0
    for (let q = -4; q <= 4; q += 0.05) {
      run = streetClear(a[0] + u * s - v * q, a[1] + v * s + u * q, 0.02) ? run + 0.05 : 0
      best = Math.max(best, run)
    }
    assert.ok(best >= 1.8, `only ${best.toFixed(2)} m are clear ${s} m into the lane`)
  }
})

test('steps and guards stop a walker', () => {
  for (const [name, front] of Object.entries(fronts)) {
    const at = frontFrame(front)
    assert.ok(at, name)
    for (const { x, out } of [...front.stoops, ...('cages' in front ? front.cages : [])])
      assert.ok(!streetClear(...at(x, out / 2), 0.2), `${name} is open at ${x}`)
  }
  assert.ok(regionalWalls.filter(({ id }) => id.startsWith('portugal-')).length > 40)
})

test('the bar of the Maypole is solid and the path to its door is open', () => {
  const pub = site(maypoleId)
  assert.ok(occupies(129.9, -630.5, pub))
  const path = region.roads.find((r) => r.id === 'w1338941882')!.points
  // The first point is on the threshold.
  for (const [x, z] of path.slice(1)) assert.ok(streetClear(x, z, 0.33), `${x}, ${z}`)
  assert.ok(streetClear(126.2, -626.3, 0.33))
  assert.ok(!occupies(126.2, -626.3, pub, 0.33))
})

test('the houses are finite, closed above and within their budget', () => {
  for (const model of models) {
    const { id } = model,
      k = new Kit('building'),
      roofs: T.Vector3[][] = []
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      top = Math.max(top, p.y)
      return p
    }
    k.tri = (...corners) => {
      const [a, b, c] = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push([a, b, c])
    }
    k.box = (x, y, z, w, h, d) => {
      if (!(Math.min(w, h, d) > 0)) assert.fail(id + ' has a box without a size at ' + [x, y, z])
      reach(x, y, z)
      triangles += 12
    }
    k.cyl = (x, y, z, _t, _b, _h, _c, sides = 12) => {
      reach(x, y, z)
      triangles += sides * 4
    }
    k.ball = (x, y, z) => {
      reach(x, y, z)
      triangles += 80
    }
    k.sign = () => {
      triangles += 2
    }
    assert.ok(model.mass!(k, site(id)), id)
    assert.ok(top > 7 && top < 14.8, id + ' height ' + top)
    assert.ok(triangles < 25000, id + ' has ' + triangles)
    const { points } = site(id),
      n = points.length,
      [mx, mz] = points.reduce(([a, b], [x, z]) => [a + x / n, b + z / n], [0, 0])
    for (const [x, z] of points)
      for (const t of [0.15, 0.4, 0.7]) {
        const [u, v] = [x + (mx - x) * t, z + (mz - z) * t]
        if (!occupies(u, v, site(id))) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2.9 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) assert.fail(id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})
