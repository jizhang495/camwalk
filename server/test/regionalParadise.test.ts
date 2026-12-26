import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ShapeUtils } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import mews from '../../client/src/three/blocks/w171152268'
import guthrie from '../../client/src/three/blocks/w171152273'
import rowWest from '../../client/src/three/blocks/w171152274'
import doors from '../../client/src/three/blocks/w171152275'
import east from '../../client/src/three/blocks/w171282500'
import hall from '../../client/src/three/blocks/w171282496'
import west from '../../client/src/three/blocks/w171282501'
import coop from '../../client/src/three/blocks/w171900531'
import shop from '../../client/src/three/blocks/w171900536'
import villa from '../../client/src/three/blocks/w171900557'
import terrace from '../../client/src/three/blocks/w171900571'
import thirtyFive from '../../client/src/three/blocks/w172002624'
import thirtySix from '../../client/src/three/blocks/w172002628'
import corner from '../../client/src/three/blocks/w172019949'
import metal from '../../client/src/three/blocks/w172020423'
import { Kit } from '../../client/src/three/kit'
import { area, columns, metalRow, mews as ports, passage } from '../../client/src/three/regional/paradisePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!
/** Map position of a point [metres along the front, metres behind it]. */
const place = (id: string, edge: number, [s, d]: Vec2): Vec2 => {
  const p = site(id).points,
    [a, b] = [p[edge], p[(edge + 1) % p.length]],
    l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [a[0] + s * u + d * v, a[1] + s * v - d * u]
}

test('The houses round Paradise Street are finite and inside their budgets', () => {
  // Houses in each model. A row may cost 2,500 triangles a house, a single building 25,000.
  const models = [
    [mews, 8], [guthrie, 1], [rowWest, 5], [doors, 3], [east, 11], [hall, 1], [west, 9], [coop, 1],
    [shop, 3], [villa, 1], [terrace, 11], [thirtyFive, 1], [thirtySix, 1], [corner, 1], [metal, 4],
  ] as const
  for (const [model, homes] of models)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0
      const finite = (n: number[]) => {
        if (!n.every(Number.isFinite)) assert.fail(model.id + ': ' + n.join(' '))
      }
      const { tri, box, cyl, rod } = k
      k.tri = (...a) => {
        triangles++
        finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
        tri.apply(k, a)
      }
      k.box = (...a) => {
        triangles += 12
        finite(a.slice(0, 6) as number[])
        if (Math.min(a[3], a[4], a[5]) <= 0) assert.fail(model.id + ' has a box without size: ' + a.join(' '))
        box.apply(k, a)
      }
      k.cyl = (...a) => {
        triangles += 4 * (a[7] ?? 12)
        finite(a.slice(0, 6) as number[])
        cyl.apply(k, a)
      }
      k.rod = (...a) => {
        triangles += 4 * (a[8] ?? 8)
        finite(a.slice(0, 7) as number[])
        rod.apply(k, a)
      }
      assert.equal(model.mass!(k, site(model.id)), true, model.id)
      const most = Math.max(25_000, homes * 2_500)
      assert.ok(triangles > 300 && triangles < most, `${model.id} ${scope}: ${triangles} of ${most}`)
    }
})

test('No wall covers one of its own doors or windows', () => {
  // Openings that touch or overlap, or that leave the wall, break its triangles.
  const cut = ShapeUtils.triangulateShape,
    faults: string[] = []
  let id = ''
  ShapeUtils.triangulateShape = (contour, holes) => {
    const faces = cut.call(ShapeUtils, contour, holes),
      p = [contour, ...holes].flat(),
      size = (ring: { x: number; y: number }[]) => Math.abs(ShapeUtils.area(ring as never)),
      wanted = holes.reduce((sum, h) => sum - size(h), size(contour)),
      drawn = faces.reduce((sum, f) => sum + size(f.map((i) => p[i])), 0)
    if (Math.abs(wanted - drawn) > 0.002) {
      const xs = contour.map((q) => q.x)
      faults.push(`${id}: wall ${(Math.max(...xs) - Math.min(...xs)).toFixed(2)} m wide with ${holes.length} openings, ${(drawn - wanted).toFixed(3)} m2`)
    }
    return faces
  }
  try {
    for (const model of [mews, guthrie, rowWest, doors, east, hall, west, coop, shop, villa, terrace, thirtyFive, thirtySix, corner, metal]) {
      id = model.id
      model.mass!(new Kit('district'), site(id))
    }
  } finally {
    ShapeUtils.triangulateShape = cut
  }
  assert.deepEqual(faults, [])
})

test('Cars and walkers get under the first floors, and stop at the walls and posts', () => {
  const at = (p: Vec2) => place(ports.id, ports.edge, p)
  for (const [l, r] of ports.ports) {
    const x = (l + r) / 2
    assert.ok(streetClear(...at([x, 2]), 0.33), `port at ${x}`)
    assert.ok(!streetClear(...at([x, ports.deep + 0.3]), 0.1), `back wall at ${x}`)
    assert.ok(!streetClear(...at([l - 0.4, 0.5]), 0.1), `brick beside ${l}`)
  }
  for (const x of ports.posts) assert.ok(!streetClear(...at([x, 0.42]), 0.1), `post at ${x}`)
  const zinc = (p: Vec2) => place(metalRow.id, metalRow.edge, p)
  assert.ok(streetClear(...zinc([-1.9, 1.4]), 0.33), '82')
  assert.ok(!streetClear(...zinc([-1.9, metalRow.back + 0.3]), 0.1), 'back wall of 82')
  for (const [l, r, d] of metalRow.fins) assert.ok(!streetClear(...zinc([(l + r) / 2, d + 0.5]), 0.1), `fin at ${l}`)
})

test('The way through 37 to 41 Paradise Street is open from end to end', () => {
  const x = (passage.l + passage.r) / 2
  for (let d = -0.8; d < 11.4; d += 0.4) assert.ok(streetClear(...place(passage.id, passage.edge, [x, d]), 0.33), `${d}`)
  for (const s of [passage.l - 0.4, passage.r + 0.4]) for (const d of [1, 5, 10]) assert.ok(!streetClear(...place(passage.id, passage.edge, [s, d]), 0.1), `${s} ${d}`)
})

test('The columns of Guthrie Court stand in the way, and the wall between them does not reach out', () => {
  const at = (p: Vec2) => place('w171152273', 7, p)
  for (const x of columns.at) assert.ok(!streetClear(...at([x, -0.15]), 0.1), `column ${x}`)
  assert.ok(streetClear(...at([9.55, -0.45]), 0.33), 'door')
})

test('The white house on James Street stands back behind its railings', () => {
  const at = (s: number, d: number) => streetClear(...place(area.id, area.edge, [s, d]), 0.3)
  for (const s of [1.45, 4.55]) assert.ok(at(s, -0.4) && at(s, 0.1) && at(s, 0.7), 'door at ' + s)
  for (const s of [0.5, 3, 5.25]) assert.ok(!at(s, 0.1), 'railing at ' + s)
  assert.ok(!at(3, 1.4), 'wall')
  assert.ok(!at(7, 0.7), 'shop')
})
