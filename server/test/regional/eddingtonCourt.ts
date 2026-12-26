import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { within } from '../../../client/src/three/regional/homeBlockPlan'
import { overhead } from '../../../client/src/three/regional/openings'
import { occupies, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const road = (id: string) => region.roads.find((f) => f.id === id)!.points
const hotel = region.buildings.find((f) => f.id === 'w914709258')!

// Use points on both sides of the openings. Landing on a displaced
// pavement or going round the corner would miss the through route.
test('The Eddington hotel garden has three covered approaches', () => {
  const approaches: [string, Vec2[]][] = [
    ['Eddington Avenue', [[-2046.3, -1710.1], ...road('w1064072683'), [-2023.5, -1734]]],
    ['Ryle Yard', [[-2087.8, -1684.5], [-2081.2, -1684.1], road('w1064072684')[0], [-2064, -1680.8]]],
    ['Ridgeway Place', [[-2053.7, -1645.8], road('w1064072682').at(-1)!, [-2058.3, -1675.1]]],
  ]
  for (const [name, line] of approaches) {
    let covered = 0
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i]
      const count = Math.ceil(distance(a, b) / 0.1)
      for (let j = 0; j < count; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / count,
          z = a[1] + ((b[1] - a[1]) * j) / count
        const y = walkHeight(x, z)
        assert.ok(streetClear(x, z, 0.62, false, y), name + ' at ' + [x, z])
        const roof = overhead.find(({ roof }) => within([x, z], roof))
        if (!roof) continue
        assert.ok(roof.low - y > 2.4, name + ' ceiling at ' + [x, z])
        covered += distance(a, b) / count
      }
    }
    assert.ok(covered > 10, name + ' needs the upper floor above the passage')
    const a = line[0],
      b = line.at(-1)!
    for (const [from, to] of [
      [a, b],
      [b, a],
    ]) {
      const route = walkingRoute(from, to)
      assert.ok(route.length && distance(route.at(-1)!, to) < 1, name + ' stops short')
      const length = route.reduce((d, p, i) => d + distance(i ? route[i - 1] : from, p), 0)
      assert.ok(length < distance(from, to) + 5, name + ' detour')
    }
  }
})

test('The Ryle Yard service spur stays behind the parking shutter', () => {
  const [, bend, end] = road('w1064072660')
  assert.ok(occupies(...bend, hotel))
  assert.ok(occupies(...end, hotel))
})
