import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import butterfield from '../../client/src/three/blocks/r7952616'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import mill from '../../client/src/three/blocks/w134016454'
import bridge from '../../client/src/three/blocks/w191541522'
import { Kit } from '../../client/src/three/kit'
import { radius } from '../../client/src/three/motor'

function front(model: BuildingDetail) {
  const site = region.buildings.find((b) => b.id === model.id)!
  const k = new Kit('building'),
    boxes: Parameters<Kit['box']>[] = [],
    signs: Parameters<Kit['sign']>[] = []
  k.box = (...box) => boxes.push(box)
  k.sign = (...sign) => signs.push(sign)
  k.tri = k.cyl = k.rod = k.ball = () => {}
  assert.ok(model.mass!(k, site))
  return { boxes, signs }
}

test('the name at 29 Bridge Street fits entirely on the existing fascia', () => {
  const { boxes, signs } = front(bridge)
  // The smaller sign inside the window sits behind the shopfront.
  const outside = signs.filter(([, , z]) => z > 0)
  assert.equal(outside.length, 1)
  const [x, y, z, w, h, name, background] = outside[0]
  assert.equal(name, 'Typically British')
  assert.equal(background, 'transparent')
  assert.ok(
    boxes.some(([u, v, t, width, height, depth]) => {
      const gap = z - (t + depth / 2)
      return (
        gap > 0 && gap < 0.015 && Math.abs(x - u) + w / 2 < width / 2 && Math.abs(y - v) + h / 2 < height / 2
      )
    })
  )
})

test('the former showroom at 297 Mill Road retains three unlettered hanging boards', () => {
  const { boxes, signs } = front(mill)
  assert.equal(signs.length, 0)
  assert.equal(boxes.filter(([, y, z, w, h, d]) => y > 4 && z > 0.4 && w < 0.1 && h > 1 && d > 0.7).length, 3)
})

test('the Butterfield Café double doors meet two 15 cm steps within the wall clearance', () => {
  const { boxes } = front(butterfield)
  const steps = boxes
    .filter(([, y, , w, h, d]) => y - h / 2 < 0 && y + h / 2 > 0 && w > 1 && d >= 0.3 && d <= 0.45)
    .sort((a, b) => b[2] - a[2])
  assert.equal(steps.length, 2)
  steps.forEach(([, y, z, , h, d], i) => {
    assert.ok(Math.abs(y + h / 2 - 0.15 * (i + 1)) < 0.001)
    assert.ok(z + d / 2 < radius)
  })
  const [, , z, , , d] = steps[1]
  const doors = boxes.filter(([, y, , w, h]) => h > 1.9 && w > 0.4 && Math.abs(y - h / 2 - 0.3) < 0.001)
  assert.equal(doors.length, 2)
  assert.ok(Math.abs(doors[0][3] + doors[1][3] - 1.28) < 0.001)
  for (const [, , face, , , depth] of doors) assert.ok(Math.abs(face + depth / 2 - (z - d / 2)) < 0.001)
})
