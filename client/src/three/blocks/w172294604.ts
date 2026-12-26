import type { Vec2 } from '../../geo'
import { boards, gutter, pipe, rooflight, side, type Look } from '../regional/conistonHouses'
import { cottage } from '../regional/places/plans/hintonYard'
import { coat, inPlan, paintRoofs, pitched, placeOn } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// House of one and a half storeys in the yard behind 181 to 193 Cherry Hinton Road.
// Papers of Cambridge City Council call it the existing dwelling on the site.
//
// An aerial view of 2010 in the committee report of 2011 shows cream brick, brown tiles,
// four small rooflights in a row, a dark door and a small window in the west wall and
// a gable to the south:
// https://democracy.cambridge.gov.uk/documents/s8383/11-0664-EXP%20187%20Cherry%20Hinton%20Rd.pdf
// The Environment Agency survey of 11 December 2019 gives both ridges, 6.7 and 6.0 m, and
// eaves at 3.8 m. It also shows the range at its full width up to the south end, where the
// map leaves out a corner. Estimates: the other windows and doors. No sign was found.
const look: Look = {
  brick: coat('gault:#c9b48a'),
  frame: '#ebe8df',
  gutter: '#37332f',
  cover: 'concrete:#6f4f41',
  crest: '#63463a',
}
const eaves = 3.8,
  slope = 0.8
const [W, D] = [7.3, 13]
const range = pitched({
  u: [0, W],
  v: [0, D],
  along: 'v',
  eaves,
  ridge: eaves + (slope * W) / 2,
  out: 0.28,
  verge: 0.1,
  cover: look.cover,
  crest: look.crest,
})
const [low, high, far] = [3.75, 9.2, 12.2]
const wing = pitched({
  u: [3.65, far],
  v: [low, high],
  along: 'u',
  eaves,
  ridge: eaves + (slope * (high - low)) / 2,
  out: 0.28,
  verge: [0, 0.1],
  cover: look.cover,
  crest: look.crest,
})

const house: BuildingDetail = {
  id: 'w172294604',
  name: 'House in the yard off Cherry Hinton Road',
  view: [1961, 1758.4, 1954.4, 1749.4, 3],
  wall: 'gault:#c9b48a',
  roof: 'slate:#6f4f41',
  mass(k, b) {
    const place = placeOn(k, b, cottage.a, cottage.b)
    inPlan(k, place, () => {
      paintRoofs(k, place, [range, wing], 0.1)
      const wall = (p: Vec2, q: Vec2, gaps?: Parameters<typeof side>[5], over?: Parameters<typeof side>[6]) =>
        side(k, place, p, q, look, gaps, over)
      const level = { top: eaves }
      // South gable over the drive.
      wall(
        [0, 0],
        [W, 0],
        [
          ['glazed', 2.2, 2.4, 3],
          ['window', 5.4, 1.75, 0.9, 2.15, 3],
          ['window', 3.65, 1.75, 3.7, 4.85, 3],
        ],
        { under: range.planes }
      )
      boards(k, [0, 0], [W, 0], range.planes, look.frame, 0.28)
      // East side, with the front door in the corner of the wing.
      wall([W, 0], [W, low], [['window', 1.7, 1.2, 0.9, 2.15, 2]], level)
      wall(
        [W, low],
        [far, low],
        [
          ['door', 1.1, 1, '#5a3a2c'],
          ['window', 3.2, 1.75, 0.9, 2.15, 3],
        ],
        level
      )
      wall(
        [far, low],
        [far, high],
        [
          ['window', 2.72, 1.75, 0.9, 2.15, 3],
          ['window', 2.72, 1.2, 3.65, 4.7, 2],
        ],
        { under: wing.planes }
      )
      boards(k, [far, low], [far, high], wing.planes, look.frame, 0.28)
      wall([far, high], [W, high], [['window', 2.4, 1.75, 1, 2.15, 3]], level)
      wall([W, high], [W, D], [['window', 1.9, 1.2, 1, 2.15, 2]], level)
      wall(
        [W, D],
        [0, D],
        [
          ['window', 2, 1.2, 1, 2.15, 2],
          ['window', 5.2, 1.2, 1, 2.15, 2],
          ['window', 3.65, 1.75, 3.7, 4.85, 3],
        ],
        { under: range.planes }
      )
      boards(k, [W, D], [0, D], range.planes, look.frame, 0.28)
      // West side: the dark door and the small window of the aerial view.
      wall(
        [0, D],
        [0, 0],
        [
          ['window', 2.6, 1.2, 1, 2.15, 2],
          ['window', 8, 0.8, 1.15, 2.1, 1],
          ['door', 10.4, 0.95, '#3a2f29'],
        ],
        level
      )
      gutter(k, [0, D], [0, 0], range.planes[0], look, 0.28, [0.1, 0.1])
      gutter(k, [W, 0], [W, low - 0.28], range.planes[1], look, 0.28, [0.1, 0])
      gutter(k, [W, high + 0.28], [W, D], range.planes[1], look, 0.28, [0, 0.1])
      gutter(k, [W + 0.28, low], [far, low], wing.planes[0], look, 0.28, [0, 0.1])
      gutter(k, [far, high], [W + 0.28, high], wing.planes[1], look, 0.28, [0.1, 0])
      pipe(k, place, [0, D], [0, 0], 0.3, 3.4, look.gutter)
      pipe(k, place, [0, D], [0, 0], 12.7, 3.4, look.gutter)
      pipe(k, place, [W, 0], [W, low], 0.25, 3.4, look.gutter)
      pipe(k, place, [W, low], [far, low], 4.65, 3.4, look.gutter)
      for (const v of [4.4, 5.6, 6.8, 8]) rooflight(k, range.planes[0], 1.95, v, 0.55, 0.78)
    })
    return true
  },
}
export default house
