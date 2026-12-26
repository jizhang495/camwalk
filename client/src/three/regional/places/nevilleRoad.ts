import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { closeBoards } from '../closeBoards'
import { parkedCar } from '../parking'
import { boardFence, garageDoor, pave, pitched, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { noWaiting } from '../yardParts'
import { bins, cars, fences, garages, heading, shrubs } from './plans/nevilleRoad'

// What stands between the homes of Neville Road. The street file w3374382.ts has the homes,
// and the boundaries beside them. The six blocks of flats draw the trees on their lawns.
//
// - The round shrubs in front of 8 and 6, grey setts at the door and drive of 6, its two
//   bins, and a car in front of 10 (listing changed on 26 November 2025)
//   https://www.rightmove.co.uk/properties/168102332
// - The pale car on the blocks of 34 (24 February 2025)
//   https://www.rightmove.co.uk/properties/158636132
// - The shrub over the wall in front of 44 (12 September 2024)
//   https://www.rightmove.co.uk/properties/152359610
// - The garages, a row of shrubs across the ends of the eastern gardens, and cars on the
//   drives of 9, 18, 20, 38, 40 and 42 are in the Environment Agency survey of
//   11 December 2019. It has cars at both kerbs as well. The road is about 6 m wide there and
//   5 m in the map, which leaves no room for them.
//
// Estimates: the bricks, roofs and doors of the garages, which side they open to and what
// they are used for, boards at the garden ends, the cars at 3 and 23, and the paint of all but two.
const buff = 'gault:#b3a187',
  edge = '#2f2d2b',
  weathered = ['#84725c', '#8b775f', '#7e6e5a', '#917d64']

function garage(k: Kit, { corners: [a, b, c, d], eaves, ridge }: (typeof garages)[number]) {
  const x = (a[0] + c[0]) / 2,
    z = (a[1] + c[1]) / 2
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    deep = Math.hypot(d[0] - a[0], d[1] - a[1]) / 2
  // Local Z points away from the flats.
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(d[0] - a[0], d[1] - a[1]), () => {
      k.box(0, eaves / 2 - 0.2, 0, 2 * long, eaves + 0.4, 2 * deep, buff)
      for (const s of [-1, 1])
        k.at(0, 0, deep, 0, () => garageDoor(k, s * long * 0.49, 0, 2.3, '#8b8a86', edge))
      if (ridge > eaves)
        pitched(k, {
          w: long,
          d: deep,
          eaves,
          ridge,
          finish: 'slate:#6a6764',
          wall: buff,
          over: 0.2,
          trim: edge,
        })
      else {
        k.box(0, eaves + 0.04, 0, 2 * long + 0.2, 0.2, 2 * deep + 0.2, edge)
        k.box(0, eaves + 0.15, 0, 2 * long + 0.1, 0.03, 2 * deep + 0.1, 'asphalt:#8a8783')
      }
    })
  )
}

// Setts of 6, over the blocks which the kit lays there.
const setts: Vec2[][] = [
  [
    [2197.6, 1785.1],
    [2197.1, 1786.9],
    [2204.6, 1788.8],
    [2205.1, 1787],
  ],
  [
    [2193.6, 1782.5],
    [2192.8, 1785.9],
    [2197.1, 1786.9],
    [2198, 1783.5],
  ],
]

/** The road from Lichfield Road. */
const road: Vec2[] = [
  [2232.2, 1591.5],
  [2211.7, 1686.8],
]

export default {
  *paint(k) {
    // At the west corner of Lichfield Road, up to the bend of the kerb (Geograph 8215463, 20 December 2025)
    noWaiting(k, road, [8, 15], 2.5)
    for (const outline of setts) pave(k, outline, -0.006, 'setts:#a9aaa8')
    for (const [[x, z], size, tint] of shrubs) shrub(k, x, z, size, tint)
    yield
    for (const [i, [name, line]] of fences.entries()) {
      if (name === '26') closeBoards(k, line, 1.7, weathered)
      else boardFence(k, line, 1.7, weathered[i % 4])
      yield
    }
    for (const row of garages) garage(k, row)
    // Recycling and rubbish bins of 6, beside the fence
    for (const [[x, z], body, lid] of bins)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, -1.81, () => {
          k.box(0, 0.52, 0, 0.54, 0.98, 0.6, body)
          k.box(0, 1.03, 0.02, 0.58, 0.08, 0.68, lid)
          k.box(0, 0.94, 0.32, 0.4, 0.05, 0.05, lid)
        })
      )
    yield
    for (const [centre, turn, paint] of cars) {
      parkedCar(k, {
        centre,
        yaw: heading(turn),
        paint,
        scale: 1 - (paint % 3) * 0.058,
        height: paint % 2 ? 1.05 : 0.982,
      })
      yield
    }
  },
} satisfies Place
