import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { boards, combs, gaps, laneWall, outline, ranges } from '../../client/src/three/regional/edenBackwayPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const open = (at: Vec2, what: string) => assert.ok(streetClear(...at, 0.33), `${what} is closed at ${at}`)
const shut = (at: Vec2, what: string) => assert.ok(!streetClear(...at, 0.33), `${what} is open at ${at}`)

test('The walls of the saw-tooth houses stop a walker where they are drawn', () => {
  for (const [id, c] of Object.entries(combs)) {
    const walls = outline(c)
    walls.forEach((a, i) => {
      const b = walls[(i + 1) % walls.length],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (d < 1) return
      const at = (out: number) => c.frame.map([(a[0] + b[0]) / 2 + ((b[1] - a[1]) / d) * out, (a[1] + b[1]) / 2 - ((b[0] - a[0]) / d) * out])
      shut(at(0.15), id + ' wall ' + i)
    })
    // Somebody can stand at the front door of every house, in the middle of its court.
    for (const [l, r] of gaps(c))
      for (let v = c.front - 0.6; v < c.lobby - 0.4; v += 0.3) open(c.frame.map([(l + r) / 2 + 0.2, v]), id + ' court')
  }
  const lane = combs.w304214827
  for (const [l, r] of ranges(lane)) open(lane.frame.map([(l + r) / 2 + 0.6, lane.front - 0.9]), 'forecourt')
  for (const line of [laneWall, ...boards]) {
    const [a, b] = line
    shut([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 'garden wall')
  }
})

test('The Backway and the paths beside it stay open between the garden walls', () => {
  // The garage w1192465479 stands over the mapped line of the path before Portland Place, so that path is followed a
  // metre nearer to the houses.
  const beside: Record<string, Vec2> = { w172296404: [1, -0.5] }
  for (const id of ['w147495412', 'w147495444', 'w289161608', 'w172296404', 'w3986853']) {
    const [dx, dz] = beside[id] ?? [0, 0],
      points = region.roads.find((f) => f.id === id)!.points.map(([x, z]): Vec2 => [x + dx, z + dz])
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
      for (let j = 0; j <= n; j++) open([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], id)
    }
  }
})
