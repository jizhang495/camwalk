import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { bedWall, parkRail, streetRail } from '../../client/src/three/regional/epworthCourtPlan'
import {
  at,
  door,
  forecourtPosts,
  gardenRail,
  lobby,
  nave,
  porch,
  streetWall,
} from '../../client/src/three/regional/wesleyChurchPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Every place that a walker reaches from a point, in steps of half a metre. */
function reached([x, z]: Vec2, [west, north, east, south]: number[]) {
  const seen = new Set<string>()
  const queue: Vec2[] = [[x, z]]
  while (queue.length) {
    const [u, v] = queue.pop()!,
      key = u + ' ' + v
    if (seen.has(key) || u < west || u > east || v < north || v > south || !streetClear(u, v)) continue
    seen.add(key)
    for (const [a, b] of [
      [0.5, 0],
      [-0.5, 0],
      [0, 0.5],
      [0, -0.5],
    ])
      queue.push([u + a, v + b])
  }
  return seen
}

test('A walker gets from King Street to every door of the Wesley Methodist Church', () => {
  const seen = reached([636, -398], [596, -402, 672, -340])
  const near = ([x, z]: Vec2) =>
    [...seen].some((key) => {
      const [u, v] = key.split(' ').map(Number)
      return Math.hypot(u - x, v - z) < 1
    })
  const middle = (porch.near + porch.far) / 2
  for (const [name, place] of Object.entries({
    'main door': at(nave.c, -door.out - 1.2),
    'east porch': at(-porch.out - 1.2, middle),
    'west porch': at(porch.out + 1.2, middle),
    lobby: at((lobby.l + nave.c - 7.95) / 2, lobby.front - 1.2),
    'car park': [622, -376] as Vec2,
    garden: [656, -350.4] as Vec2,
  }))
    assert.ok(near(place), name)
})

test('The walls and railings of the church and Epworth Court stop a walker', () => {
  for (const line of [streetWall, gardenRail, parkRail, streetRail, bedWall])
    line.slice(1).forEach(([x, z], i) => {
      const [u, v] = line[i]
      assert.ok(!streetClear((x + u) / 2, (z + v) / 2), `gap at ${x}, ${z}`)
    })
  for (const [x, z] of forecourtPosts) assert.ok(!streetClear(x, z))
})
