import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import thirteen from '../../client/src/three/blocks/w1288738588'
import fourteen from '../../client/src/three/blocks/w1288738593'
import corner from '../../client/src/three/blocks/w1288738594'
import wing from '../../client/src/three/blocks/w1288738597'
import twelve from '../../client/src/three/blocks/w1288738598'
import gallery from '../../client/src/three/blocks/w1288738599'
import { Kit } from '../../client/src/three/kit'
import { arc, bow, bowRadius, bowWidth, joint, stations } from '../../client/src/three/regional/johnsBow'
import { shops } from '../../client/src/three/regional/johnsBowFront'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('the rounded front follows the mapped corners and closes on both neighbours', () => {
  const p = site(corner.id).points
  assert.equal(p.length, 9)
  for (const [x, z] of p.slice(1, 8)) {
    let near = 9
    for (let s = 0; s < bowWidth; s += 0.05) near = Math.min(near, Math.hypot(bow(s).p[0] - x, bow(s).p[1] - z))
    assert.ok(near < 0.2, 'corner ' + x + ',' + z + ' lies ' + near.toFixed(2) + ' m off')
  }
  assert.ok(Math.abs(bow(bowWidth).p[0] - p[8][0]) < 0.01)
  assert.ok(Math.abs((arc[1] - arc[0]) / bowRadius - 1.86) < 0.03)
  // The shopfront has no gaps, and one entrance lies over the joint of the two buildings.
  shops.forEach((b, i) => i && assert.ok(Math.abs(b.l - shops[i - 1].r) < 1e-6))
  assert.ok(Math.abs(shops.at(-1)!.r - bowWidth) < 0.02)
  assert.equal(shops.filter((b) => b.l < joint && b.r > joint).length, 1)
})

test('walkers stop at the stall risers all round the corner', () => {
  for (const s of stations(0.6, bowWidth - 0.6, 0.6)) {
    assert.ok(!streetClear(...bow(s, 0.25).p, 0.33), 'wall at ' + s.toFixed(1))
    assert.ok(streetClear(...bow(s, 0.75).p, 0.33), 'pavement at ' + s.toFixed(1))
  }
})

test('the six models are finite, closed above and keep to their budget', () => {
  for (const [model, limit] of [
    [corner, 40000],
    [wing, 12000],
    [gallery, 25000],
    [fourteen, 25000],
    [thirteen, 25000],
    [twelve, 30000],
  ] as const) {
    const f = site(model.id),
      k = new Kit('building'),
      base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(model.id + ' has a point that is not finite')
      return p
    }
    const roofs: T.Vector3[][] = []
    k.tri = (...corners) => {
      const [a, b, c] = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02 && Math.min(a.y, b.y, c.y) > 2)
        roofs.push([a, b, c])
    }
    k.box = (x, y, z, w, h, d) => {
      if (!(Math.min(w, h, d) > 0)) assert.fail(model.id + ' has a box without a size at ' + [x, y, z, w, h, d])
      reach(x, y, z)
      triangles += 12
    }
    k.cyl = (x, y, z, _t, _b, h, _c, sides = 12) => {
      if (!(h > 0)) assert.fail(model.id + ' has a cylinder without a height')
      reach(x, y, z)
      triangles += sides * 4
    }
    k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
      reach(x, y, z)
      reach(X, Y, Z)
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
      triangles += 28
    }
    assert.ok(model.mass!(k, f), model.id)
    if (process.env.SHOW) console.log(model.id, triangles)
    assert.ok(triangles < limit, model.id + ' has ' + triangles)
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    const within = (x: number, z: number, ring: number[][]) => {
      let odd = false
      ring.forEach(([u, v], i) => {
        const [s, t] = ring[(i + 1) % ring.length]
        if (v > z !== t > z && x < u + ((z - v) / (t - v)) * (s - u)) odd = !odd
      })
      return odd
    }
    const flat = roofs.map((r) => r.map((p) => [p.x, p.z]))
    const holes: string[] = []
    for (let x = Math.min(...xs) + 0.23; x < Math.max(...xs); x += 0.5)
      for (let z = Math.min(...zs) + 0.23; z < Math.max(...zs); z += 0.5)
        if (within(x, z, f.points) && !flat.some((r) => within(x, z, r)))
          holes.push(x.toFixed(1) + ',' + z.toFixed(1))
    assert.ok(holes.length <= 1, model.id + ' has open places in its roof: ' + holes.join(' '))
  }
})
