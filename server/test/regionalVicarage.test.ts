import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import {
  boards,
  cars,
  fence,
  hedge,
  on,
  wall,
} from '../../client/src/three/regional/places/plans/vicarageTerrace'
import { vicarageHome } from '../../client/src/three/regional/vicarageTerrace'
import { across, low, tall, walls } from '../../client/src/three/regional/vicarageTerracePlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('The homes of Vicarage Terrace are sound and light', (t) => {
  for (const { id, no } of [...low, ...tall]) {
    const site = region.buildings.find((f) => f.id === id)!
    const k = new Kit('district')
    let size = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as number[][]) assert.ok(p.every(Number.isFinite), id)
      size++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, no + ' ' + args.slice(0, 6))
      size += 12
      box.apply(k, args)
    }
    assert.equal(vicarageHome(k, site), true)
    t.diagnostic(`${no}: ${size}`)
    assert.ok(size > 500 && size < 3000, no + ' has ' + size)
  }
})

const middle = ([[a, b], [c, d]]: Vec2[]): Vec2 => [(a + c) / 2, (b + d) / 2]
test('Walkers reach every door from the pavement and stop at the walls', () => {
  for (const { no, plot, pair } of [...low, ...tall]) {
    const at = across(plot),
      wide = Math.hypot(plot[1][0] - plot[0][0], plot[1][1] - plot[0][1]),
      line = no < 9 ? walls.front : 0
    const door = pair === 'left' ? 1.2 : wide - 1.2
    assert.ok(streetClear(...at(door, line - 0.45), 0.33), 'door of ' + no)
    assert.ok(!streetClear(...at(wide / 2, line + 0.2), 0.33), 'wall of ' + no)
    if (no < 9) assert.ok(!streetClear(...at(wide / 2, walls.back - 0.2), 0.33), 'back of ' + no)
  }
  // The pavement stays open past every parked car.
  for (let s = 62; s < 124; s += 0.5) assert.ok(streetClear(...on(s, 3.95).at, 0.33), 'pavement at ' + s)
  for (let s = 8; s < 138; s += 0.5) assert.ok(streetClear(...on(s, -0.4).at, 0.33), 'road at ' + s)
  for (const line of [wall.line.slice(1), hedge.line, fence.line, boards.line])
    assert.ok(!streetClear(...middle(line), 0.33), String(line[0]))
  for (const { centre } of cars) assert.ok(!streetClear(...centre, 0.33))
})
