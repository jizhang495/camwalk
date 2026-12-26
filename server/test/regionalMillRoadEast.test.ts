import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { barbers, foundryGarden, foundryPorch, foundryPorches, kitchens, ward, type Front } from '../../client/src/three/regional/millRoadEastPlan'
import { at, door } from '../../client/src/three/regional/places/plans/brookfields'
import { region } from '../../client/src/geo/region'
import { streetClear } from '../../client/src/three/streetPlan'

const place = ([a, b]: Front, u: number, v: number): Vec2 => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const [x, z] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return [a[0] + x * u + z * v, a[1] + z * u - x * v]
}
const clear = ([x, z]: Vec2) => streetClear(x, z, 0.33)

test('Shop fronts, lobbies and garden rooms at the east end of Mill Road stop a walker where they are drawn', () => {
  const faces: [string, Front, u: number, v: number, du: number, dv: number][] = [
    ['294 shop', barbers.front, 6.4, 0, 0, -1],
    ['294 cut corner', barbers.front, 8.05, 0.36, 0.7, -0.7],
    ['297 shop window', kitchens.front, 3, kitchens.window.v[0], 0, -1],
    ['297 corner door', kitchens.front, 11.95, 0.475, 0.69, -0.72],
    ['297 Vinery Road', kitchens.front, kitchens.side.u[1], 3.6, 1, 0],
    ['ward lobby', ward.front, ward.lobby.u[0], 6, -1, 0],
    ...foundryGarden.rooms.map(({ u, v }): [string, Front, number, number, number, number] => [
      'garden room',
      foundryGarden.front,
      (u[0] + u[1]) / 2,
      v[1],
      0,
      1,
    ]),
  ]
  for (const [name, front, u, v, du, dv] of faces) {
    assert.ok(!clear(place(front, u + du * 0.15, v + dv * 0.15)), name + ' can be walked through')
    assert.ok(clear(place(front, u + du * 0.75, v + dv * 0.75)), name + ' stops a walker too early')
  }
})

test('The garden wall of Brookfields Hospital closes its line and leaves the drive and the pavement open', () => {
  for (const u of [-0.4, (door.from + door.to) / 2, -4, -8, -15, -22, -24.75])
    assert.ok(!clear(at(u, 0)), 'wall open at ' + u)
  for (let u = -29; u < 14; u += 0.5) assert.ok(clear(at(u, -1.1)), 'pavement closed at ' + u)
  for (let v = -4; v < 11; v += 0.5) assert.ok(clear(at(-32.65, v)), 'drive closed at ' + v)
})

test('A walker can stand in the porches of the Cam Foundry, but not go through their doors', () => {
  const { points } = region.buildings.find((b) => b.id === 'w905587742')!
  for (const edge of foundryPorches) {
    const front: Front = [points[edge], points[edge + 1]]
    assert.ok(clear(place(front, foundryPorch.at, 0.5)), 'porch closed at ' + edge)
    assert.ok(!clear(place(front, foundryPorch.at, foundryPorch.deep)), 'open door at ' + edge)
    assert.ok(!clear(place(front, 2, 0.15)), 'open pier at ' + edge)
  }
})
