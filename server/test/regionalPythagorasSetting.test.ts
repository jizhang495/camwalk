import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import mertonPainter from '../../client/src/three/regional/places/mertonGarden'
import gardenPainter from '../../client/src/three/regional/places/pythagorasGarden'
import { flights, onHouse, reach } from '../../client/src/three/regional/mertonPlan'
import { places } from '../../client/src/three/regional/places'
import merton, { range, rear } from '../../client/src/three/regional/places/plans/mertonGarden'
import garden, { drive, hall, school } from '../../client/src/three/regional/places/plans/pythagorasGarden'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const road = (id: string) => region.roads.find((r) => r.id === id)!.points
const along = (line: Vec2[], step = 0.4) =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)
    return Array.from(
      { length: n + 1 },
      (_, j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
    )
  })
/** Say where a walk of the given half width meets something solid. */
const blocked = (line: Vec2[], r: number, what: string) =>
  along(line)
    .filter(([x, z]) => !streetClear(x, z, r))
    .map(([x, z]) => `${what} at ${x.toFixed(1)}, ${z.toFixed(1)}`)

test('the gates, paths and front doors of Merton Hall and its neighbours stay open', () => {
  const faults: string[] = []
  const free = (...walk: Parameters<typeof blocked>) => faults.push(...blocked(...walk))
  for (const id of ['w158932482', 'w158932463', 'w158932483']) free(road(id), 0.45, id)
  // The map draws this path against the wall of the squash court.
  free(
    road('w1586636286').map(([x, z]): Vec2 => [x - 0.6, z + 0.5]),
    0.45,
    'the yard'
  )
  free([drive(8, 0), drive(-2, 0)], 1, 'the gateway')
  free([hall(2, 1.9), hall(34, 2.1)], 0.45, 'the gravel before the hall')
  free([school(0, 1.5), school(21, 1)], 0.33, 'the path before the School')
  // From the small gate and from the drive to every door of 32 to 38.
  free([range(29.6, 4.6), range(29.6, 0.8), range(-1.4, 0.8), range(-4.5, 0.8)], 0.4, 'the path along 32 to 38')
  for (const x of [2.95, 4.25, 10.8, 12.2, 16.55, 23.6, 25.6])
    free([range(30.52 - x, 0.8), range(30.52 - x, 0.5)], 0.33, 'door ' + x)
  for (const s of [6.7, 10.7, 18.5]) free([rear(s, 0.6), rear(s, 5)], 0.45, 'back door ' + s)
  // The junction, the drive and both flights of Merton House.
  free(
    [
      [-389.5, -668],
      [-389, -658],
      [-384, -650.5],
      [-378.5, -644.5],
    ],
    0.6,
    'the drive of Merton House'
  )
  for (const { u, v } of [flights.front, flights.porch]) {
    const foot = v - reach({ ...flights.front, u, v }) - 0.8
    free([onHouse(u, foot - 2), onHouse(u, foot)], 0.5, 'the foot of the steps')
  }
  assert.deepEqual(faults, [])
})

test('trees and walls of both gardens keep off the mapped ways', () => {
  const ways = region.roads.filter(({ points }) =>
    points.some(([x, z]) => x > -430 && x < -255 && z > -700 && z < -550)
  )
  const gap = ([x, z]: Vec2) =>
    Math.min(
      ...ways.flatMap(({ points }) => points.slice(1).map((b, i) => Math.sqrt(nearest(x, z, points[i], b))))
    )
  const faults: string[] = []
  for (const plan of [garden, merton]) {
    for (const [x, z] of plan.trees!) {
      if (gap([x, z]) < 1.15) faults.push(`tree on a path at ${x}, ${z}`)
      const wall = (b: (typeof region.buildings)[number]) =>
        b.points.some((p, i) => nearest(x, z, p, b.points[(i + 1) % b.points.length]) < 1.2 ** 2)
      if (region.buildings.some(wall)) faults.push(`tree against a wall at ${x}, ${z}`)
    }
    const [w, n, e, s] = plan.bounds!
    for (const [name, line] of plan.walls!)
      for (const [x, z] of line) if (x < w || x > e || z < n || z > s) faults.push(name + ' leaves its bounds')
  }
  assert.deepEqual(faults, [])
  assert.ok(places.has('pythagorasGarden') && places.has('mertonGarden'))
})

test('both gardens are painted within their triangle budget', () => {
  for (const [name, { paint }] of Object.entries({ gardenPainter, mertonPainter })) {
    const k = new Kit('district')
    let faces = 0
    const tri = k.tri.bind(k)
    k.tri = (...face: Parameters<Kit['tri']>) => {
      faces++
      assert.ok(
        face.slice(0, 3).every((p) => (p as number[]).every(Number.isFinite)),
        name
      )
      tri(...face)
    }
    for (const _ of paint(k)) continue
    assert.ok(faces > 1000 && faces < 60000, `${name} draws ${faces} loose faces`)
  }
})
