import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import {
  atChurch,
  chapel,
  east,
  half,
  nave,
  trumpingtonChurchGround,
} from '../../client/src/three/regional/trumpingtonChurchPlan'
import { streetClear } from '../../client/src/three/streetPlan'

function through(route: Vec2[]) {
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1],
      [u, v] = route[i]
    const steps = Math.ceil(Math.hypot(u - x, v - z) / 0.2)
    for (let j = 0; j <= steps; j++) {
      const a = x + ((u - x) * j) / steps,
        b = z + ((v - z) * j) / steps
      assert.ok(streetClear(a, b), 'blocked at ' + a + ', ' + b)
    }
  }
}

test('Trumpington church links the west entrance to the cross aisle, both aisles and the chancel', () => {
  for (const walk of trumpingtonChurchGround.walks) through(walk)
  for (const z of [-0.411, 0.411]) through([atChurch(-5.33, z), atChurch(4.87, z)])
})

test('Both Grantchester Road approaches and the path around the west tower remain clear', () => {
  through([
    [-647.8, 3316.7],
    [-635, 3324.3],
    [-621.2, 3328.8],
    [-609.8, 3329.8],
    [-599.1, 3331.4],
    [-577.1, 3332.1],
  ])
  through([
    [-638.4, 3348],
    [-636.5, 3353.5],
    [-632.9, 3356.8],
    [-625.2, 3359.3],
    [-619.9, 3364.3],
    [-617.9, 3369.8],
  ])
  through([[-621.2, 3328.8], [-621.3, 3334.5], atChurch(11.39, -9.78)])
})

test('The vestry, stair turret, side entrances and fixed furnishings stop a walker', () => {
  for (const [feature, point] of Object.entries({
    vestry: atChurch(0, -4.62),
    stairs: atChurch(-2.2, 4.26),
    northDoor: atChurch(11.39, -8.61),
    southDoor: atChurch(11.39, 8.61),
    pew: atChurch(7.82, 1.9),
    font: atChurch(4.76, 5.82),
    altar: atChurch(33.13, 0),
  }))
    assert.equal(streetClear(...point), false, feature)
})

test('The chapel and chancel buttresses project beyond the church walls', () => {
  for (const s of [-1, 1]) {
    assert.equal(streetClear(...atChurch(nave - 0.28, s * (chapel + 0.59))), false)
    assert.equal(streetClear(...atChurch(east + 0.73, s * (half - 0.34))), false)
    assert.equal(streetClear(...atChurch(east + 1.47, s * (half - 0.34))), true)
  }
})
