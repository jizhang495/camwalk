import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { churchAt, porch, routes } from '../../client/src/three/regional/olemPlan'
import { westGate } from '../../client/src/three/regional/places/plans/olem'
import { streetClear } from '../../client/src/three/streetPlan'

function open(line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, v] = line[i]
    const steps = Math.ceil(Math.hypot(u - x, v - z) / 0.168)
    for (let j = 0; j <= steps; j++) {
      const a = x + ((u - x) * j) / steps,
        b = z + ((v - z) * j) / steps
      assert.ok(streetClear(a, b), 'blocked at ' + a + ', ' + b)
    }
  }
}

test('Both Hills Road doors link the pavement to the nave and aisle gates at OLEM', () => {
  for (const route of routes) open(route)
  // Enter by one opening and return through the other. Keep enough width
  // on each side of the centre handrail and of the stone pier above it.
  for (const d of [-0.183, 0.183]) {
    const a = porch - 0.78 + d,
      b = porch + 0.78 + d
    open([
      churchAt(a, 33.13),
      churchAt(a, 24.64),
      churchAt(porch, 22.34),
      churchAt(porch, 12.95),
      churchAt(28.69, 12.95),
      churchAt(porch, 12.95),
      churchAt(porch, 22.34),
      churchAt(b, 24.64),
      churchAt(b, 33.13),
    ])
  }
})

test('The tower stair, west gate, fixed fittings and sanctuary remain closed at OLEM', () => {
  for (const [name, [x, v]] of Object.entries({
    centrePier: [porch, 27.26],
    handrail: [porch, 28.65],
    towerStair: [2.52, 23.42],
    westDoor: [0.926, 12.95],
    baptistery: [9.75, 24.7],
    screen: [8.19, 10.934],
    pier: [12.3, 17.43],
    pew: [18.42, 14.83],
    southChairs: [14.73, 7.51],
    altar: [33.5, 12.95],
  }))
    assert.equal(streetClear(...churchAt(x, v)), false, name)
  const [a, b] = westGate
  assert.equal(streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), false, 'Lensfield Road gate')
})
