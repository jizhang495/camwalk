import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import corner from '../../client/src/three/blocks/w172312073'
import walkTwo from '../../client/src/three/blocks/w172312074'
import walkOne from '../../client/src/three/blocks/w172312075'
import broad from '../../client/src/three/blocks/w136341487'
import one from '../../client/src/three/blocks/w303098368'
import two from '../../client/src/three/blocks/w303098372'
import three from '../../client/src/three/blocks/w303098373'
import four from '../../client/src/three/blocks/w303098374'
import six from '../../client/src/three/blocks/w303098376'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { bollards, parkGate, splayed } from '../../client/src/three/regional/pikesWalkPlan'
import { bay, bed, bedAt, passageWalk } from '../../client/src/three/regional/shortStreetPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('King Street Nos 96 and 98, Pike’s Walk and Short Street are finite, roofed and within their budget', (t) => {
  for (const model of [corner, broad, walkTwo, walkOne, one, two, three, four, six]) {
    const { id } = model,
      f = site(id),
      k = new Kit('building'),
      base = () => (k as unknown as { base: T.Matrix4 }).base,
      roofs: T.Vector3[][] = []
    let triangles = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      const [a, b, c] = face
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push(face)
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
    k.mountSign = () => {
      triangles += 2
    }
    assert.ok(model.mass!(k, f), id)
    t.diagnostic(id + ' ' + triangles)
    assert.ok(triangles < 14000, id + ' has ' + triangles)
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    const bare: string[] = []
    for (let u = Math.min(...xs) + 0.4; u < Math.max(...xs); u += 0.7)
      for (let v = Math.min(...zs) + 0.4; v < Math.max(...zs); v += 0.7) {
        if (!occupies(u, v, f, -0.3)) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2.8 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) bare.push(u.toFixed(1) + ',' + v.toFixed(1))
      }
    assert.deepEqual(bare, [], id + ' is open to the sky')
  }
})

const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + t * (c - a), b + t * (d - b)]

test('walkers pass the arch of 6 Short Street and the bollards of Pike’s Walk', () => {
  // A person fits through the arch with room on both sides.
  passageWalk.slice(1).forEach((b, i) => {
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const [x, z] = between(passageWalk[i], b, t)
      assert.ok(streetClear(x, z, 0.49), 'the way is clear at ' + [x.toFixed(1), z.toFixed(1)])
    }
  })
  assert.ok(!streetClear(671.5, -375, 0.2), 'No. 6 is solid')
  // The planner goes through both and not round the houses.
  for (const [name, a, b, most] of [
    ['the arch', [667.6, -371.3], [682.4, -374.6], 22],
    ['the gap beside the gate', [559.2, -366], [558.5, -340], 32],
  ] as [string, Vec2, Vec2, number][]) {
    const route = walkingRoute(a, b)
    const long = route.slice(1).reduce((s, [x, z], i) => s + Math.hypot(x - route[i][0], z - route[i][1]), 0)
    assert.ok(route.length > 1 && long < most, 'the route takes ' + name + ': ' + long.toFixed(1) + ' m')
  }
  // The map's path from Christ's Pieces runs between the bollards and the gate.
  for (const z of [-344.4, -345.1, -346]) assert.ok(streetClear(558.95, z, 0.6), 'the gap is open at ' + z)
  for (const p of bollards) assert.ok(!streetClear(...p, 0.1), 'a bollard is solid')
  assert.ok(!streetClear(...between(...parkGate, 0.5), 0.2), 'the gate is shut')
})

test('the corner door of 96 King Street and the bed at 1 Short Street follow the drawing', () => {
  const [x, z] = between(...splayed, 0.5)
  assert.ok(streetClear(x - 0.3, z - 0.42, 0.33), 'people can stand on the step')
  assert.ok(!streetClear(x + 0.3, z + 0.4, 0.2), 'the shop is solid')
  assert.ok(!streetClear(...bedAt(3.62 - bay.from, 0.3), 0.2), 'the bay is solid')
  assert.ok(!streetClear(...between(bedAt(...bed[0]), bedAt(...bed[1]), 0.4), 0.1), 'the rails are solid')
})
