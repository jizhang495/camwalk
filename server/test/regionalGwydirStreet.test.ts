import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { bays, gate, leaves, on, poles } from '../../client/src/three/regional/places/plans/gwydirStreet'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const street = region.roads.find((f) => f.id === 'w3128387')!
/** East kerb as it is drawn, at a map Z. */
function kerb(z: number): Vec2 {
  const i = street.points.findIndex((p, j) => j > 0 && p[1] <= z) - 1
  const { point, half } = roadSection(street, i)
  let [low, high] = [0, 1]
  for (let n = 0; n < 24; n++) {
    const t = (low + high) / 2
    if (point(t, half, 0)[2] > z) low = t
    else high = t
  }
  const [x, , v] = point(low, half, 0)
  return [x, v]
}

test('The poles of Gwydir Street stand behind the drawn kerb and leave the pavement open', () => {
  for (const { at } of poles) {
    const behind = at[0] - kerb(at[1])[0]
    assert.ok(behind > 0.2 && behind < 0.6, at.join() + ' is ' + behind.toFixed(2))
    assert.equal(streetClear(...at), false)
    assert.ok(streetClear(at[0] + 0.72, at[1], 0.4), at.join() + ' closes the pavement')
  }
  for (const bay of bays)
    for (const [x, z] of bay) {
      const width = kerb(z)[0] - x
      assert.ok(width > 1.95 && width < 2.2, [x, z, width].join())
    }
})

test('Cycles pass between the boards at Milford Street and people beside them', () => {
  const open = (u: number, r: number) => {
    for (let v = -2; v < 2; v += 0.1) if (!streetClear(...on([u, v]), r)) return false
    return true
  }
  assert.ok(open(0, 0.75))
  assert.ok(!open((gate.from + gate.to) / 2, 0.3))
  assert.ok(open(4, 0.4), 'the pavement of the Alexandra Arms')
})

test('The open gate leaves the lane to Gwydir Mews clear', () => {
  const lane = region.roads.find((f) => f.id === 'w134412991')!
  const [a, b] = lane.points
  for (const line of leaves) for (const p of line) assert.ok(nearest(...p, a, b) > 1.2 ** 2, p.join())
  for (let t = 0.1; t < 1; t += 0.02)
    assert.ok(streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.8), 'at ' + t)
})
