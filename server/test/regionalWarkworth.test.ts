import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, InstancedMesh, Mesh, Texture, TextureLoader } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import guestHouse from '../../client/src/three/blocks/w165371399'
import maltings from '../../client/src/three/blocks/w171421238'
import courtSouth from '../../client/src/three/blocks/w171285876'
import cottage from '../../client/src/three/blocks/w172006481'
import courtNorth from '../../client/src/three/blocks/w172022955'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import place from '../../client/src/three/regional/places/warkworthStreet'
import { guest, malting, stairs, terraceHomes, yard } from '../../client/src/three/regional/warkworthPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models = [guestHouse, cottage, maltings, courtSouth, courtNorth]

function count(group: ReturnType<Kit['finish']>, label: string) {
  let triangles = 0
  group.traverse((o) => {
    if (!(o instanceof Mesh)) return
    const { position } = o.geometry.attributes
    for (const v of position.array) assert.ok(Number.isFinite(v), label)
    triangles += ((o.geometry.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
  })
  return triangles
}

test('Warkworth House, No. 43, the Old Maltings and Brandon Court stay within their limits', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const model of models) {
    const k = new Kit('building')
    assert.ok(model.mass!(k, region.buildings.find((f) => f.id === model.id)!), model.id)
    const group = k.finish()
    t.after(() => disposeGroup(group))
    const triangles = count(group, model.id)
    t.diagnostic(model.id + ' ' + triangles)
    assert.ok(triangles < 25000, model.id + ' has ' + triangles + ' triangles')
    assert.ok(streetClear(model.view[0], model.view[1], 0.4), 'Camera of ' + model.id)
  }
  const k = new Kit()
  for (const _ of place.paint!(k) ?? []);
  const group = k.finish()
  t.after(() => disposeGroup(group))
  const triangles = count(group, 'street')
  t.diagnostic('street ' + triangles)
  assert.ok(triangles < 60000, 'The street has ' + triangles + ' triangles')
})

test('Steps, bays, bronze boxes and garden walls of Warkworth Street stop a walker, and its pavements stay open', () => {
  const shut = (at: Vec2, label: string) =>
    assert.ok(!streetClear(at[0], at[1], 0.33), label + ' ' + at.map((v) => v.toFixed(1)))
  const free = (at: Vec2, label: string) =>
    assert.ok(streetClear(at[0], at[1], 0.3), label + ' ' + at.map((v) => v.toFixed(1)))
  for (const { row, i, door, bay } of terraceHomes) {
    shut(row.f.map([door, row.wall - 0.4]), row.id + ' steps ' + i)
    shut(row.f.map([door + stairs.side, row.wall - 1.5]), row.id + ' wall ' + i)
    shut(row.f.map([bay, row.wall - 0.6]), row.id + ' bay ' + i)
  }
  for (const s of guest.bays) shut(guest.f.map([s, guest.front - 0.7]), 'Bay')
  shut(guest.f.map([guest.middle, 0]), 'Steps of Warkworth House')
  const { house, first, second, gate } = malting
  for (const at of [
    [first[2] - 0.1, first[1] + 0.1],
    [house[2] - 0.1, house[1] + 2],
    [house[2] - 0.1, house[3] - 0.2],
    [second[0] + 1, gate + 0.1],
    [6, 5.3],
  ] as Vec2[])
    shut(yard.map(at), 'Old Maltings')
  free(yard.map([14.4, 7.3]), 'Porch')
  free(yard.map([23.4, 15.4]), 'Door of the corner house')
  free(guest.f.map([guest.middle, -1.7]), 'Foot of the steps of Warkworth House')
  for (const [a, b, name] of [
    [[840.5, -58.9], [807, -80.4], 'Mud Lane to Melbourne Place'],
    [[950, 6], [856, -88], 'Along Warkworth Street'],
  ] as [Vec2, Vec2, string][]) {
    const route = walkingRoute(a, b),
      walked = route.slice(1).reduce((sum, q, i) => sum + distance(route[i], q), 0)
    assert.ok(route.length && walked < distance(a, b) * 1.35 + 12, name + ' ' + walked.toFixed(1))
  }
})
