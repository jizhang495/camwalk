import type { Vec2 } from '../../geo'
import { boards, gutter, hood, pipe, rooflight, side, type Look } from '../regional/conistonHouses'
import type { Plane } from '../regional/homePlan'
import { eightB } from '../regional/places/plans/conistonEnd'
import { alongEdge, box, coat, inPlan, paintRoofs, placeOn, type Roof } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// 8b Coniston Road, a house of one and a half storeys behind 8a. No photograph was
// found. The Environment Agency survey of 11 December 2019 gives a range with a gable to
// the west, a wing with a gable to the south, both with ridges at 6.6 m, and one long slope
// to the east over both, which comes down to 2.6 m over a low part behind the wing. That
// part is outside the mapped outline and the wing is narrower than on the map.
// Estimates: the brick, the tiles, the front door and all windows.
const look: Look = {
  brick: coat('brick:#94684f'),
  frame: '#e9e7e0',
  gutter: '#34312e',
  cover: 'concrete:#64493d',
  crest: '#594036',
}
/** Range, wing and low part: along the front, then back from it. */
const [front, back] = [2.6, 9]
const [left, right] = [6.7, 13.3]
const [inner, far, near, deep] = [11.2, 16.4, 5.5, 10.3]
const crown = 6.6,
  /** Where the ridges of the range and of the wing run. */
  [across, along] = [5.2, 9.3]
const south: Plane = [0, 0.6, crown - 0.6 * across],
  north: Plane = [0, -0.6, crown + 0.6 * across],
  west: Plane = [0.88, 0, crown - 0.88 * along],
  east: Plane = [-0.56, 0, crown + 0.56 * along]
const over = (plane: Plane, u: number, v = u) => plane[0] * u + plane[1] * v + plane[2]
const out = 0.25,
  verge = 0.09
const roof = (u: Vec2, v: Vec2, planes: Plane[], ridged = true): Roof => ({
  ring: box(u, v),
  planes,
  cover: look.cover,
  crest: ridged ? look.crest : undefined,
})
const roofs = [
  roof([-verge, inner], [front - out, back + out], [south, north, east]),
  roof([left - out, right + out], [-verge, near], [west, east]),
  roof([inner - verge, far + out], [near - verge, deep + verge], [east], false),
]
/** Eaves of each wall. */
const high = over(south, front),
  low = over(north, back),
  beside = over(west, left),
  garden = over(east, right),
  end = over(east, far)

const house: BuildingDetail = {
  id: 'w171783415',
  name: '8b Coniston Road',
  view: [2034.6, 1672.2, 2041, 1662.4, 2.8],
  wall: 'brick:#94684f',
  roof: 'slate:#64493d',
  mass(k, b) {
    const place = placeOn(k, b, eightB.a, eightB.b)
    inPlan(k, place, () => {
      paintRoofs(k, place, roofs, 0.09)
      const wall = (p: Vec2, q: Vec2, gaps?: Parameters<typeof side>[5], over?: Parameters<typeof side>[6]) =>
        side(k, place, p, q, look, gaps, over)
      // West gable and the way in beside the wing.
      wall(
        [0, back],
        [0, front],
        [
          ['window', 3.4, 2.3, 0.9, 2.15, 4],
          ['window', 3.6, 1.75, 3.75, 4.85, 3],
        ],
        { under: [south, north] }
      )
      boards(k, [0, back], [0, front], [south, north], look.frame, 0.26)
      wall(
        [0, front],
        [left, front],
        [
          ['window', 2.2, 1.75, 0.9, 2.15, 3],
          ['door', 5.3, 1, '#6b2b2a'],
          ['window', 2.2, 1.2, 3.7, 4.75, 2],
        ],
        { top: high }
      )
      alongEdge(k, [0, front], [left, front], () => hood(k, 5.3, 2.75, 1.8, look))
      gutter(k, [0, front], [left - 0.05, front], south, look, out, [verge, 0])
      pipe(k, place, [0, front], [left, front], 6.45, high - 0.4, look.gutter)
      wall([left, front], [left, 0], [['window', 1.3, 0.9, 1, 2.15, 1]], { top: beside })
      gutter(k, [left, front], [left, 0], west, look, out, [0, verge])
      // Gable to the garden
      wall(
        [left, 0],
        [right, 0],
        [
          ['glazed', 2.1, 2.4, 3],
          ['window', 5.2, 1.75, 0.9, 2.15, 3],
          ['window', 2.7, 1.75, 3.7, 4.85, 3],
        ],
        { under: [west, east] }
      )
      boards(k, [left, 0], [right, 0], [west, east], look.frame, 0.26)
      wall([right, 0], [right, near], [['window', 2.6, 1.75, 1, 2.15, 3]], { top: garden })
      gutter(k, [right, 0], [right, near - verge], east, look, out, [verge, 0])
      // Low part under the long slope
      wall([right, near], [far, near], [['window', 1.5, 1.2, 1, 2.05, 2]], { under: [east] })
      boards(k, [right + out, near], [far, near], [east], look.frame, 0.26)
      wall([far, near], [far, deep], [['window', 2.4, 1.75, 1, 2.1, 3]], { top: end })
      gutter(k, [far, near], [far, deep], east, look, out, [verge, verge])
      wall([far, deep], [inner, deep], [['door', 3.6, 0.9, '#e6e4dc']], { under: [east] })
      boards(k, [far, deep], [inner, deep], [east], look.frame, 0.26)
      wall([inner, deep], [inner, back], [], { under: [east] })
      wall(
        [inner, back],
        [0, back],
        [
          ['window', 1.9, 1.75, 1, 2.15, 3],
          ['window', 5, 1.2, 1.05, 2.15, 2],
          ['glazed', 8.6, 1.8, 2],
        ],
        { top: low }
      )
      gutter(k, [inner, back], [0, back], north, look, out, [0, verge])
      pipe(k, place, [inner, back], [0, back], 11, low - 0.4, look.gutter)
      for (const u of [2.4, 5.6, 8.4]) rooflight(k, north, u, 7.3, 0.78, 1.1)
      for (const v of [2, 7.6]) rooflight(k, east, 11.8, v, 0.78, 1.1)
    })
    return true
  },
}
export default house
