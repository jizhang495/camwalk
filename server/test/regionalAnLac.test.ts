import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { gate, hinges, house, leaf, posts, railings, walls } from '../../client/src/three/regional/anLacPlan'
import { atShop, stair } from '../../client/src/three/regional/vineryShopPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const open = (at: Vec2, what: string) => assert.ok(streetClear(...at, 0.33), `${what} is closed at ${at}`)
const shut = (at: Vec2, what: string) => assert.ok(!streetClear(...at, 0.33), `${what} is open at ${at}`)

test('The drive leads through the gate of An Lac House to the main door', () => {
  for (const id of ['w1510708271', 'w133058841', 'w1510708272']) {
    const { points } = region.roads.find((f) => f.id === id)!
    for (let i = 1; i < points.length; i++)
      for (let t = 0; t <= 1; t += 0.02)
        open([points[i - 1][0] + (points[i][0] - points[i - 1][0]) * t, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * t], id)
  }
  // From the end of the drive along the path to the recess of the door.
  for (let u = 28; u > 16.4; u -= 0.4) open(house([u, -5.8]), 'path')
  for (let v = -5.8; v < 1.2; v += 0.3) open(house([16.4, v]), 'door')
})

test('Posts, rails and leaves of the gate and the walls under the eaves stop a walker', () => {
  for (const p of posts) shut(gate(p), 'post')
  for (const [a, b] of railings) for (const t of [0.1, 0.5, 0.9]) shut(gate([a[0] + (b[0] - a[0]) * t, 0]), 'rail')
  for (const [u, v] of hinges) shut(gate([u, v + leaf / 2]), 'leaf')
  walls.forEach((a, i) => {
    const b = walls[(i + 1) % walls.length],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (d < 1.5) return
    const at = (out: number): Vec2 => [(a[0] + b[0]) / 2 + ((b[1] - a[1]) / d) * out, (a[1] + b[1]) / 2 - ((b[0] - a[0]) / d) * out]
    shut(house(at(0.2)), 'wall ' + i)
  })
  // The lawn of the court is free right up to the eaves.
  for (const v of [12, 16, 20, 24, 28]) open(house([15.5, v]), 'court')
})

test('The lane beside the shop stays open past the stair', () => {
  const { points } = region.roads.find((f) => f.id === 'w3959601')!
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
    for (let j = i === 1 ? 2 : 0; j < n; j++) open([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], 'lane')
  }
  shut(atShop([(stair.near + stair.far) / 2, 3]), 'stair')
  for (let u = -5.5; u < 9; u += 0.5) open(atShop([u, -0.6]), 'shop front')
})
