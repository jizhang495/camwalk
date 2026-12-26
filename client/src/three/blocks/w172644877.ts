import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { casement } from '../regional/homeFronts'
import { pave, shrub } from '../regional/placeParts'
import { rake, soldiers } from '../regional/planBlocks'
import {
  box,
  coat,
  deck,
  eavesBoard,
  groundAt,
  hole,
  inPlan,
  paintRoofs,
  panel,
  pitched,
  placeOn,
  sheet,
  sheetOf,
  wall,
  type Place,
  type Roof,
} from '../regional/vineryWork'
import { cottageBay } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// 1b Brackyn Road, a detached house on a back plot. No photograph was found.
// The Environment Agency survey flown on 11 December 2019 gives the shape: a
// front slope from eaves at 2.6 m, a gabled bay at its right end, a flat porch
// beside it, a wide box dormer at 5.4 m over the whole back and a carport along
// the west wall. Brick, tile, windows, doors and the paving are estimates.
const brick = coat('gault:#a16b55')
const cover = 'concrete:#5b4a42',
  crest = '#4a3b34',
  white = '#e9e7e0',
  black = '#2b2a29',
  grey = 'board:#6f7376'
const eaves = 2.66,
  pitch = 0.68
const [W, D] = [12.2, 9.12]
/** Front wall of the west part, the back of the porch. */
const { wide: bayWide, back } = cottageBay
const top = 5.42
const crown = back + (5.5 - eaves) / pitch

const slope: Roof = {
  ring: box([-0.1, W + 0.1], [back - 0.25, crown]),
  planes: [[0, pitch, eaves - pitch * back]],
  cover,
}
const bayEaves = 3.42
// The bay stands at the east end, on the left as seen from the road. Where the
// main slope rises over its eaves its roof stays within the end wall.
const bay = pitched({ cover, crest, u: [0, 4.65], v: [0, 5.2], along: 'v', eaves: bayEaves, ridge: 4.9 })
const meets = back + (bayEaves - eaves) / pitch
const bayRoofs: Roof[] = [
  { ...bay, ring: box([-0.22, 4.87], [-0.12, meets]) },
  { ...bay, ring: box([-0.1, 4.87], [meets, 5.2]) },
]
type Pane = [x: number, w: number, low: number, top: number, lights: number]
function side(
  k: Kit,
  place: Place,
  p: Vec2,
  q: Vec2,
  panes: Pane[],
  more: { top?: number; under?: Roof['planes']; base?: number; paint?: string } = {}
) {
  const { paint, ...rest } = more
  const tint = paint ? coat(paint) : brick
  wall(
    k,
    place,
    p,
    q,
    { paint: () => tint, holes: panes.map(([x, w, low, high]) => hole(x, w, low, high)), ...rest },
    () =>
      panes.forEach(([x, w, low, high, lights], i) => {
        casement(k, x, low, w, high - low, -0.09, lights, 'plain', white, i + p[0])
        k.box(x, low - 0.025, 0.02, w + 0.08, 0.05, 0.2, white)
        if (!paint) soldiers(k, x - w / 2 - 0.05, x + w / 2 + 0.05, high, high + 0.215, brick)
      })
  )
}
const house: BuildingDetail = {
  id: 'w172644877',
  name: '1b Brackyn Road',
  view: [1968.6, 1078.2, 1970.2, 1091.1, 2.6],
  wall: 'brick:#a5684f',
  roof: 'slate:#5b4a42',
  mass(k, b) {
    // U runs west along the front, as seen from the road.
    const [, a, c] = b.points
    const place = placeOn(k, b, a, c)
    inPlan(k, place, () => {
      paintRoofs(k, place, [slope, ...bayRoofs], 0.09)
      const at = (v: number) => eaves + pitch * (v - back)
      const front = groundAt(place, 6, -0.5) + 0.12
      // Gabled bay.
      side(k, place, [0, 0], [bayWide, 0], [[2.32, 2.3, 0.85, 2.25, 4]], { under: bay.planes })
      side(k, place, [bayWide, 0], [bayWide, 4], [], { top: bayEaves })
      const edge = bayEaves - (0.22 * (4.9 - bayEaves)) / 2.325
      rake(k, [-0.22, edge], [2.325, 4.92], 0.17, 0.02, 0.13, white)
      rake(k, [2.325, 4.92], [4.87, edge], 0.17, 0.02, 0.13, white)
      const trim = { board: white, gutter: black, high: 0.15, soffit: 0.22 }
      eavesBoard(k, [-0.22, meets], [-0.22, -0.12], edge, trim)
      eavesBoard(k, [4.87, -0.12], [4.87, meets], edge, trim)
      // West part with the door behind a flat porch.
      side(k, place, [bayWide, back], [W, back], [[5.4, 1.75, 0.95, 2.2, 3]], { top: eaves })
      k.at(6.55, 0, -back, 0, () => {
        k.box(0, front + 1.04, 0.0, 1.02, 2.16, 0.1, white)
        k.box(0, front + 1.0, 0.05, 0.86, 2.0, 0.05, '#36454c')
        sheet(k, -0.12, 0.12, front + 0.95, front + 1.8, 0.08, 'glass:#4a565d')
        k.box(0.33, front + 1.0, 0.1, 0.03, 0.3, 0.04, 'metal:#b9b8b2')
      })
      k.box(6.35, 2.84, -0.62, 3.2, 0.24, 1.75, white)
      k.box(6.35, 2.97, -0.62, 3.26, 0.03, 1.8, '#5a5d5e')
      for (const u of [4.95, 7.8]) k.box(u, (2.72 + front) / 2 - 0.1, 0.1, 0.14, 2.92 - front, 0.14, white)
      k.box(6.4, front - 0.07, -0.65, 3, 0.14, 1.5, 'flags:#b3aca0')
      eavesBoard(k, [7.95, back - 0.25], [W + 0.1, back - 0.25], at(back - 0.25), {
        board: white,
        gutter: black,
        high: 0.15,
        soffit: 0.25,
      })
      // End walls under the slope, with the boarded cheek of the dormer above.
      for (const [u, s] of [
        [0, -1],
        [W, 1],
      ])
        k.at(u, 0, 0, (s * Math.PI) / 2, () => {
          const seen = (p: Vec2[]) => (s > 0 ? p : p.map(([x, y]): Vec2 => [-x, y]).reverse())
          const front = s > 0 ? back : 0
          sheetOf(k, seen(box([front, D], [-0.2, eaves])), 0, brick)
          sheetOf(
            k,
            seen([
              [back, eaves],
              [D, eaves],
              [crown, 5.5],
            ]),
            0,
            brick
          )
          // The side of the bay stands up to its eaves.
          if (s < 0)
            sheetOf(
              k,
              seen([
                [0, eaves],
                [back, eaves],
                [meets, bayEaves],
                [0, bayEaves],
              ]),
              0,
              brick
            )
          sheetOf(
            k,
            seen([
              [D, eaves],
              [D, top],
              [crown, top],
            ]),
            0.001,
            coat(grey)
          )
          const low = s > 0 ? back - 0.25 : meets
          const [foot, head]: Vec2[] = [
            [s * low, at(low)],
            [s * crown, 5.52],
          ]
          rake(k, s > 0 ? foot : head, s > 0 ? head : foot, 0.16, 0, 0.115, white)
        })
      // The back: windows below, boarded dormer above.
      const garden = groundAt(place, 6, D + 0.5)
      side(
        k,
        place,
        [W, D],
        [0, D],
        [
          [2.2, 1.75, 0.95, 2.2, 3],
          [6.3, 2.4, garden + 0.08, 2.2, 3],
          [10, 1.75, 0.95, 2.2, 3],
        ],
        { top: eaves }
      )
      side(
        k,
        place,
        [W, D],
        [0, D],
        [
          [2.4, 1.75, 3.7, 4.85, 3],
          [6.1, 0.9, 3.95, 4.85, 1],
          [9.7, 1.75, 3.7, 4.85, 3],
        ],
        { base: eaves, top, paint: grey }
      )
      deck(k, [-0.15, W + 0.15], [crown - 0.12, D + 0.2], top + 0.02, coat('felt:#585b5d'))
      k.box(W / 2, top - 0.09, -D - 0.17, W + 0.3, 0.2, 0.06, white)
      for (const u of [-0.12, W + 0.12])
        k.box(u, top - 0.09, -(crown + D) / 2, 0.06, 0.2, D - crown + 0.4, white)
      k.box(W / 2, top - 0.03, -crown + 0.1, W + 0.3, 0.12, 0.06, '#5a5d5e')
      for (const u of [6.6, 10.2])
        k.at(u, at(3.2) + 0.03, -3.2, 0, () => {
          k.box(0, 0.03, 0, 0.8, 0.07, 1.15, '#4c4f51', Math.atan(pitch))
          k.box(0, 0.055, 0, 0.66, 0.05, 1.0, 'glass:#8495a0', Math.atan(pitch))
        })
      // Open carport along the west wall.
      const [u0, u1] = [W + 0.05, W + 3.1]
      k.box((u0 + u1) / 2, 2.86, -6.2, u1 - u0, 0.2, 8.2, white)
      k.box((u0 + u1) / 2, 2.98, -6.2, u1 - u0 + 0.06, 0.04, 8.26, '#66696a')
      for (const v of [2.25, 5, 7.6, 10.1]) {
        const y = groundAt(place, u1 - 0.1, v) - 0.1
        k.box(u1 - 0.1, (y + 2.78) / 2, -v, 0.12, 2.78 - y, 0.12, white)
      }
      if (place.inStreet) {
        pave(
          k,
          box([4.8, W + 3.1], [-6.5, 1.3]).map(([u, v]): Vec2 => [u, -v]),
          0.01,
          'herringbone:#b98f7a'
        )
        pave(
          k,
          box([W + 0.05, W + 3.1], [1.3, 10.3]).map(([u, v]): Vec2 => [u, -v]),
          0.01,
          'herringbone:#b98f7a'
        )
        shrub(k, 1, 0.7, 0.8)
        shrub(k, 3.4, 0.65, 0.65, '#6b8a4c')
      }
    })
    return true
  },
}
export default house
