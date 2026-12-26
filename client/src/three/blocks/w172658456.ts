import type { Vec2 } from '../../geo'
import { colours, pipe, tileRolls } from '../regional/brackynFlats'
import { garageDoor, pave } from '../regional/placeParts'
import { rake } from '../regional/planBlocks'
import {
  coat,
  eavesBoard,
  groundAt,
  hole,
  inPlan,
  paintRoofs,
  pitched,
  placeOn,
  wall,
  type Place,
} from '../regional/vineryWork'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Low range between the two groups of flats, with a yard to the north. The
// survey of 11 December 2019 gives a cross range at the west end, a long roof
// at right angles and eaves at 2.7 m. No photograph shows it. Garages of the
// same estate behind the flats, seen from a kitchen window, have this brick and
// these tiles: https://www.onthemarket.com/details/18321517/ (looked at, not used)
// The use as garages and all the doors are estimates.
const brick = coat('gault:#a87257')
const cover = 'concrete:#5c5048',
  crest = '#4c413b'
const eaves = 2.72,
  slope = 0.5
const cross = pitched({
  cover,
  crest,
  u: [0, 6.57],
  v: [0, 9.05],
  along: 'v',
  eaves,
  ridge: eaves + 3.285 * 0.42,
  out: 0.2,
})
const long = pitched({
  cover,
  crest,
  u: [3.3, 25.65],
  v: [1.79, 7.12],
  along: 'u',
  eaves,
  ridge: eaves + 2.665 * slope,
  out: 0.2,
  verge: [0, 0.08],
})
const doors = [
  '#5a3230',
  '#4b3b33',
  '#e3e0d7',
  '#5a3230',
  '#6a6f6c',
  '#4b3b33',
  '#e3e0d7',
  '#34483c',
  '#5a3230',
]

/** Wall with garage doors at the given places. */
function side(k: Kit, place: Place, p: Vec2, q: Vec2, at: number[], gable = false, seed = 0) {
  const roof = gable ? (p[0] === q[0] ? long : cross) : undefined
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const step = (x: number) =>
    groundAt(
      place,
      p[0] + ((q[0] - p[0]) * x) / w + (q[1] - p[1]) / w,
      p[1] + ((q[1] - p[1]) * x) / w - (q[0] - p[0]) / w
    )
  const steps = at.map((x) => step(x) + 0.03)
  wall(
    k,
    place,
    p,
    q,
    {
      paint: () => brick,
      top: eaves,
      under: roof?.planes,
      holes: at.map((x, i) => hole(x, 2.3, steps[i], steps[i] + 2.1, 0.12)),
    },
    (_, foot) => {
      at.forEach((x, i) =>
        k.at(x, 0, -0.11, 0, () =>
          garageDoor(k, 0, steps[i], 2.16, doors[(i + seed) % doors.length], '#453832')
        )
      )
      if (roof) {
        const rise = roof === long ? slope : 0.42
        const mid: Vec2 = [w / 2, eaves + (w / 2) * rise]
        rake(k, [-0.2, eaves - 0.2 * rise], mid, 0.11, 0, 0.086, colours.board)
        rake(k, mid, [w + 0.2, eaves - 0.2 * rise], 0.11, 0, 0.086, colours.board)
      } else if (w > 3) pipe(k, 0.2, eaves - 0.12, foot, colours.gutter, 0.034)
    }
  )
}
const gutter = (k: Kit, p: Vec2, q: Vec2, rise: number) =>
  eavesBoard(k, p, q, eaves - 0.2 * rise, {
    board: colours.board,
    gutter: colours.gutter,
    high: 0.13,
    soffit: 0.2,
  })

const range: BuildingDetail = {
  id: 'w172658456',
  name: 'Garage range between the red-brick flats',
  partOf: 'w1000934605',
  view: [1862.4, 1012.6, 1857.5, 1024.4, 1.8],
  wall: 'brick:#a96f50',
  roof: 'slate:#5c5048',
  mass(k, b) {
    const turn = 12.73
    const start = { x: 1839.5, z: 1027.6 }
    const a = (turn * Math.PI) / 180
    const place = placeOn(k, b, [start.x, start.z], [start.x + Math.cos(a), start.z + Math.sin(a)])
    inPlan(k, place, () => {
      paintRoofs(k, place, [cross, long], 0.09)
      tileRolls(k, [cross, long])
      side(k, place, [0, 0], [6.57, 0], [], true)
      side(k, place, [6.57, 0], [6.57, 1.79], [])
      side(k, place, [6.57, 1.79], [25.65, 1.79], [])
      side(k, place, [25.65, 1.79], [25.65, 7.12], [], true)
      side(
        k,
        place,
        [25.65, 7.12],
        [6.57, 7.12],
        [0, 1, 2, 3, 4, 5, 6].map((i) => 1.5 + i * 2.68)
      )
      side(k, place, [6.57, 7.12], [6.57, 9.05], [])
      side(k, place, [6.57, 9.05], [0, 9.05], [1.72, 4.85], true, 4)
      side(k, place, [0, 9.05], [0, 0], [])
      gutter(k, [6.77, 1.59], [25.73, 1.59], slope)
      gutter(k, [25.73, 7.32], [6.77, 7.32], slope)
      gutter(k, [6.77, -0.08], [6.77, 1.59], 0.42)
      gutter(k, [6.77, 7.32], [6.77, 9.13], 0.42)
      gutter(k, [-0.2, 9.13], [-0.2, -0.08], 0.42)
      if (place.inStreet)
        // Tarmac in front of the doors as far as the end of the road.
        pave(
          k,
          [
            [0, 9.1],
            [6.6, 9.1],
            [6.6, 7.2],
            [25.7, 7.2],
            [32.5, 12.6],
            [31.4, 16.4],
            [25, 14.6],
            [0, 14.6],
          ].map(([u, v]): Vec2 => [u, -v]),
          0.006,
          'asphalt:#8a8681'
        )
    })
    return true
  },
}
export default range
