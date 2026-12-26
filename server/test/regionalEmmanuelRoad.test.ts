import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import corner from '../../client/src/three/blocks/w145162499'
import pair from '../../client/src/three/blocks/w171463852'
import elm from '../../client/src/three/blocks/w171463869'
import terrace, { bays, centre } from '../../client/src/three/blocks/w171463872'
import creeper from '../../client/src/three/blocks/w172396399'
import pavilion from '../../client/src/three/blocks/w172397102'
import orchard from '../../client/src/three/blocks/w172397104'
import { Kit } from '../../client/src/three/kit'
import { cornerFront, emmanuelRoadSolids } from '../../client/src/three/regional/emmanuelRoadPlan'
import { regionalWalls } from '../../client/src/three/regional/regionalWalls'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const models = [terrace, pair, creeper, pavilion, corner, elm, orchard]
const site = (id: string) => region.buildings.find((b) => b.id === id)!

const inside = (ring: Vec2[], x: number, z: number) =>
  ring.reduce((odd, [a, b], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return b > z !== v > z && x < a + ((z - b) * (u - a)) / (v - b) ? !odd : odd
  }, false)

/** Paint a model and keep its flat faces in map metres. */
function capture(model: (typeof models)[number], scope: 'building' | 'district') {
  const k = new Kit(scope),
    base = () => (k as unknown as { base: Matrix4 }).base
  const faces: { p: Vector3[]; up: number; tint: string }[] = [],
    signs: string[] = []
  let count = 0
  k.place = (_level, draw) => draw()
  k.tri = (a, b, c, tint) => {
    count++
    const p = [a, b, c].map((v) => new Vector3(...v).applyMatrix4(base()))
    assert.ok(
      p.every((v) => v.toArray().every(Number.isFinite)),
      tint
    )
    faces.push({ p, up: p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).normalize().y, tint })
  }
  const box = k.box.bind(k)
  k.box = (...a) => {
    assert.ok(a.slice(0, 6).every((v) => Number.isFinite(v)) && Math.min(a[3], a[4], a[5]) > 0, String(a))
    box(...a)
  }
  k.sign = (_x, _y, _z, _w, _h, text) => signs.push(text)
  assert.equal(model.mass!(k, site(model.id)), true)
  return { faces, signs, count }
}

test('The houses of Emmanuel Road stay light and carry only the photographed names', () => {
  const names: string[] = []
  for (const m of models) {
    const { count, signs } = capture(m, 'building')
    assert.ok(count < (m === terrace ? 22000 : 12000), m.id + ' ' + count)
    names.push(...signs)
  }
  assert.deepEqual(names.sort(), ['Elm Street', 'Emmanuel Road', 'Orchard Street', 'Victoria Street'])
  // Five, three and six bays, with the arched passage last under the pediment.
  const group = (a: number, b: number) => bays.filter(([s]) => s > a && s < b).map(([, kind]) => kind)
  assert.deepEqual(
    [group(0, centre.from), group(centre.from, centre.to), group(centre.to, 46)].map((g) => g.join('')),
    ['wdwdw', 'dwp', 'wdwdwd']
  )
})

test('Every roof is closed and faces the sky', () => {
  for (const m of models) {
    const { faces } = capture(m, 'building')
    const ring = site(m.id).points,
      xs = ring.map((v) => v[0]),
      zs = ring.map((v) => v[1])
    const open: string[] = []
    for (let x = Math.min(...xs) + 0.4; x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs) + 0.4; z < Math.max(...zs); z += 0.83) {
        const near = Math.min(...ring.map((v, i) => nearest(x, z, v, ring[(i + 1) % ring.length])))
        if (!inside(ring as Vec2[], x, z) || near < 0.09) continue
        // Highest flat face above this point. Flat lids are boxes and count as closed.
        let top = -9,
          up = 1
        for (const { p, up: n } of faces) {
          if (Math.abs(n) < 0.02) continue
          const [a, b, c] = p,
            d = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)
          const s = ((x - a.x) * (c.z - a.z) - (c.x - a.x) * (z - a.z)) / d,
            t = ((b.x - a.x) * (z - a.z) - (x - a.x) * (b.z - a.z)) / d
          if (s < 0 || t < 0 || s + t > 1) continue
          const y = a.y + s * (b.y - a.y) + t * (c.y - a.y)
          if (y > top) [top, up] = [y, n]
        }
        if (top < 2.4 || up < 0)
          open.push([x.toFixed(1), z.toFixed(1), top.toFixed(1), up.toFixed(2)].join(' '))
      }
    // The two flat links have lids of lead, drawn as boxes.
    const lids = m === terrace ? 80 : m === pavilion ? 16 : 0
    assert.ok(open.length <= lids, m.id + '\n' + open.join('\n'))
  }
})

test('Garden walls keep the pavements and the way behind the terrace open', () => {
  const ways = region.roads.filter((r) => r.id === 'w921518315' || r.id === 'w1573376503')
  assert.equal(ways.length, 2)
  for (const { points } of ways)
    for (let i = 1; i < points.length; i++)
      for (let t = 0.02; t < 1; t += 0.05) {
        const [x, z] = [0, 1].map((j) => points[i - 1][j] + t * (points[i][j] - points[i - 1][j]))
        assert.ok(streetClear(x, z, 0.4), [x, z].join(' '))
      }
  const streets = region.roads.filter((r) =>
    ['Emmanuel Road', 'Earl Street', 'Orchard Street', 'Victoria Street'].includes(r.tags.name)
  )
  for (const s of emmanuelRoadSolids) {
    // The mapped end wall of No. 7 stands close to the middle of Victoria Street.
    if (s.id.startsWith('emmanuel-road-lean-to')) continue
    const gap = Math.min(
      ...streets.flatMap((r) =>
        r.points.slice(1).map((q, i) => Math.sqrt(nearest(...s.centre, r.points[i], q)) - roadWidth(r) / 2)
      )
    )
    assert.ok(gap > 1.2, s.id + ' ' + gap.toFixed(2))
  }
  // The planner knows every wall, and none is so low that a walker steps over it.
  for (const s of emmanuelRoadSolids) {
    assert.ok(regionalWalls.includes(s), s.id)
    assert.ok(s.height > 0.6 && !streetClear(...s.centre, 0), s.id)
  }
  // The paved wedge before the flat front of Nos 1 and 2 is open, and that front is not.
  const [a, b] = cornerFront(site('w171463863').points),
    [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const [out, open] of [
    [0.4, true],
    [-0.4, false],
  ] as const)
    assert.equal(
      streetClear(x + ((a[1] - b[1]) * out) / w, z + ((b[0] - a[0]) * out) / w, 0.33),
      open,
      `${out}`
    )
  // A walker cannot step through the blue gates or the wall of No. 14.
  for (const id of ['thirteen-0', 'thirteen-2', 'fourteen-4']) {
    const s = emmanuelRoadSolids.find((v) => v.id.startsWith('emmanuel-road-' + id))!
    assert.ok(!streetClear(...s.centre, 0.2), id)
  }
})
