import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { churchAt, entry, porch, stMarksGround } from '../../client/src/three/regional/stMarksPlan'
import { streetClear } from '../../client/src/three/streetPlan'

function open(route: Vec2[]) {
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1],
      [u, v] = route[i]
    const steps = Math.ceil(Math.hypot(u - x, v - z) / 0.17)
    for (let j = 0; j <= steps; j++) {
      const a = x + ((u - x) * j) / steps,
        b = z + ((v - z) * j) / steps
      assert.ok(streetClear(a, b), 'blocked at ' + a + ', ' + b)
    }
  }
}

test('St Mark’s links Barton Road to the nave and both side aisles through the glazed porch', () => {
  for (const walk of stMarksGround.walks) open(walk)
  // Check usable width at the open glass doors, independent of the centre line.
  for (const dx of [-0.38, 0.38])
    open([churchAt(entry + dx, porch + 1), churchAt(entry + dx, 0), churchAt(19, 0)])
})

test('The vestry, old porch, enclosed gallery stairs, glazing and fixed furnishings remain solid', () => {
  for (const [name, [x, z]] of Object.entries({
    northDoor: [11.41, 9.95],
    vestry: [7, -11],
    sideDoor: [5.15, -12.34],
    curvedGlass: [24.55, -1.63],
    gallery: [21, -2.37],
    font: [20.8, 2.44],
    pew: [12.36, -2.04],
    column: [12.96, 3.43],
    organ: [6.52, 4.14],
    altar: [2.16, 0],
  }))
    assert.equal(streetClear(...churchAt(x, z)), false, name)
})
