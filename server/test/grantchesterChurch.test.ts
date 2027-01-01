import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import {
  churchAt,
  grantchesterChurchGround,
  porch,
  entry,
  tower,
} from '../../client/src/three/regional/grantchesterChurchPlan'
import { lodgeCentre } from '../../client/src/three/regional/places/plans/grantchesterYard'
import { streetClear } from '../../client/src/three/streetPlan'

function traverse(line: Vec2[]) {
  line.slice(1).forEach(([x, z], i) => {
    const [u, v] = line[i]
    const n = Math.ceil(Math.hypot(x - u, z - v) / 0.22)
    for (let j = 0; j <= n; j++) {
      const px = u + ((x - u) * j) / n,
        pz = v + ((z - v) * j) / n
      assert.ok(streetClear(px, pz), 'blocked at ' + px + ', ' + pz)
    }
  })
}

test('Grantchester churchyard links High Street, the north porch and both aisles', () => {
  for (const walk of grantchesterChurchGround.walks) traverse(walk)
  // The two arms of permissive path w1130696317 and its junction with
  // w56315561 have to stay clear when the memorials and trees stream in.
  traverse([
    [-1546.7, 2778.5],
    [-1535.8, 2778.2],
    [-1531.1, 2776.4],
  ])
  for (const offset of [-0.35, 0.35])
    traverse([churchAt(porch + offset, entry - 0.45), churchAt(porch + offset, -2.82)])
})

test('Grantchester tower and lodge stay private, and the furnishings stop a walker', () => {
  for (const [name, point] of Object.entries({
    tower: churchAt(-tower / 2, 0),
    porchWall: churchAt(porch + 1.02, entry + 0.5),
    eastWall: churchAt(29.21, 0),
    pew: churchAt(9.82, -1.39),
    pulpit: churchAt(17.54, -2.17),
    altar: churchAt(27.91, 0),
    lodge: lodgeCentre,
  }))
    assert.equal(streetClear(...point), false, name)
})
