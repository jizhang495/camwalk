import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { boundarySpan } from '../../client/src/three/regional/boundarySpan'
import site, { ansteyHallGround } from '../../client/src/three/regional/places/plans/ansteyHall'

const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [x0, z0], i) => {
    const [x1, z1] = ring[(i + 1) % ring.length]
    return z0 > z !== z1 > z && x < x0 + ((z - z0) / (z1 - z0)) * (x1 - x0) ? !odd : odd
  }, false)

const covers = (points: Vec2[][], p: Vec2) => points.some((ring) => inside(p, ring))

// The open vehicle route reaches the inner courtyard under the clock.
// Its line turns immediately inside the arch and runs between bollards.
test('Anstey Hall keeps the drive through the stable open between the yards', () => {
  const { walks, ceilings } = ansteyHallGround.get('w179268382')!
  const solid = [
    ...[...ansteyHallGround.values()].flatMap((floor) => floor.solid),
    ...site.solids.map(([, points]) => points),
    ...site.walls.flatMap(([, points, d]) =>
      points.slice(1).map((q, i) => boundarySpan(points[i], q, d).points)
    ),
  ]
  const centre: Vec2 = [-463.68, 3446.25]
  assert.ok(covers(ceilings, centre))
  assert.ok(walks.some((w) => w.length >= 2 && w.every((p) => !covers(solid, p))))
  // The 3.6 m service road w32861783 turns at the west mouth of the arch.
  const drive: Vec2[] = [
    [-434.8, 3463.3],
    [-465.9, 3444.9],
    [-492.1, 3433.3],
  ]
  for (let i = 1; i < drive.length; i++) {
    const [x, z] = drive[i - 1],
      [a, b] = drive[i]
    const dx = a - x,
      dz = b - z,
      length = Math.hypot(dx, dz)
    for (let t = 0; t < length; t += 0.25)
      for (const side of [-1.8, 0, 1.8]) {
        const p: Vec2 = [x + (dx * t - dz * side) / length, z + (dz * t + dx * side) / length]
        assert.ok(!covers(solid, p), 'blocked w32861783 at ' + p)
      }
  }
})

test('Only the service passage is open through the historic buildings', () => {
  const rooms: [string, Vec2][] = [
    ['w179268382', [-465.77, 3449.68]], // south of the arch
    ['w179268382', [-461.6, 3442.79]], // north of the arch
    ['w150902643', [-461.32, 3428.54]], // lodge
    ['w150902643', [-466.28, 3420.29]], // closed gate beside the lodge
    ['w32861787', [-520.48, 3457.14]], // north door
  ]
  for (const [id, p] of rooms)
    assert.ok(covers(ansteyHallGround.get(id)!.solid, p), id + ' should be closed at ' + p)
})
