import type { Kit } from '../kit'
import {
  backWindows,
  black,
  dormer,
  door,
  gutter,
  house,
  hung,
  joinery,
  oldTile,
  pierced,
  pipe,
  plinth,
  stack,
  white,
  box,
  lead,
  type Face,
  type Hole,
} from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import type { BuildingDetail } from './types'

// 66 King Street, listed Grade II, an eighteenth-century house with a symmetrical front.
// Read from photographs of 17 October 2015, 29 August 2018 and 11 January 2014.
// https://www.geograph.org.uk/photo/4881877
// https://www.geograph.org.uk/photo/6027775
// https://www.geograph.org.uk/photo/3916942
// The long slope at the back follows the 2022 surface, its openings are estimates.
const sides = [-1, 1]

function front(k: Kit, f: Face) {
  const { w, base, grade } = f,
    foot = grade(0)
  const pairs = sides.flatMap((s) =>
      sides.map((t): Hole => ({ x: s * 3.25 + t * 0.53, sill: 0.8, w: 0.96, h: 1.5 }))
    ),
    upper = [-3.2, 0, 3.15].map((x): Hole => ({ x, sill: 3.45, w: 0.92, h: 1.45 })),
    entry: Hole = { x: 0, sill: base + 0.01, w: 0.96, h: foot + 2.12 - base }
  pierced(k, box(w, base, 5.2), [...pairs, ...upper, entry], white)
  plinth(k, f, [[-0.82, 0.82]])
  for (const o of pairs) hung(k, o, 3, 2, { sill: false })
  for (const o of upper) hung(k, o, 3, 2, { architrave: 0.055 })
  for (const s of sides) {
    // The two sashes share a frame and a sill.
    k.box(s * 3.25, 1.55, 0, 0.1, 1.5, 0.09, joinery)
    k.box(s * 3.25, 0.76, 0.03, 2.2, 0.08, 0.16, joinery)
    k.box(s * 3.25, 2.33, 0.01, 2.12, 0.06, 0.06, joinery)
    // Short raised band over each window.
    k.box(s * 3.25, 2.86, 0.03, 1.65, 0.09, 0.09, white)
  }
  door(k, 0, foot, 0.96, foot + 2.12, black, { panels: 3 })
  k.sign(0, foot + 1.86, -0.03, 0.24, 0.13, '66', 'transparent', '#f1ede2', 0, {
    border: false,
    pixelsPerMetre: 400,
    height: 0.9,
  })
  // Doorcase: flat pilasters, a frieze, and a shallow pediment under lead.
  for (const s of sides) {
    k.box(s * 0.64, (foot + 2.28) / 2, 0.05, 0.3, 2.28 - foot, 0.12, joinery)
    k.box(s * 0.64, foot + 0.14, 0.06, 0.34, 0.28, 0.15, joinery)
    k.box(s * 0.64, (foot + 2.3) / 2 + 0.1, 0.115, 0.16, 1.6, 0.02, joinery)
    k.box(s * 0.64, 2.24, 0.08, 0.34, 0.09, 0.18, joinery)
    k.box(s * 0.52, 2.665, 0.19, 1.16, 0.1, 0.38, joinery, 0, 0, -s * 0.47)
    k.box(s * 0.53, 2.735, 0.19, 1.2, 0.045, 0.42, lead, 0, 0, -s * 0.47)
  }
  k.box(0, 2.2, 0.04, 0.98, 0.16, 0.1, joinery)
  k.box(0, 2.36, 0.17, 2.06, 0.1, 0.36, joinery)
  plate(
    k,
    [
      [-0.95, 2.4],
      [0.95, 2.4],
      [0, 2.88],
    ],
    [],
    joinery,
    0.12
  )
  k.box(0.78, 1.5, 0.1, 0.09, 0.36, 0.03, '#55524c')
  // The boards stand a little off the painted wall.
  k.at(0, 0, 0.008, 0, () => gutter(k, w, 5.26))
  pipe(k, w / 2 - 0.12, 0.05, 5.1)
  // The slope climbs 3.1 m in 3.5 m.
  dormer(k, [-3, 5.95, -0.62], 1.12, 0.78, 1.0, { hip: 0.5, cheek: joinery })
  dormer(k, [0, 5.95, -0.62], 0.92, 0.78, 1.0, { hip: 0.45, cheek: joinery })
  dormer(k, [2.95, 5.95, -0.62], 1.12, 0.78, 1.0, { hip: 0.5, cheek: joinery })
  stack(k, -w / 2 + 0.45, -3.6, 6.4, 9.7, 0.8, 1.7, 4, 'stock:#94806a')
  stack(k, w / 2 - 0.4, -3.9, 6.2, 10, 0.75, 1.05, 2, 'brick:#a5806c')
}

export default {
  id: 'w1037990954',
  name: '66 King Street',
  view: [463.4, -379, 464.5, -372.2, 2.9],
  wall: white,
  roof: 'slate:#8c6f5c',
  mass(k, site) {
    house(k, site, {
      quad: [
        [469.9, -371.5],
        [459, -372.9],
        [457.8, -363.2],
        [468.9, -361.9],
      ],
      section: [
        [0, 5.2],
        [3.5, 8.3],
        [7, 5.4],
        [9.8, 3.4],
      ],
      roof: [oldTile],
      wall: white,
      front: (f) => front(k, f),
      left: true,
      right: true,
      back: ({ w, grade }) => {
        backWindows(k, w, [1.7], 3)
        door(k, w / 2 - 0.8, grade(w / 2 - 0.8), 0.85, grade(w / 2 - 0.8) + 2.05, black, { z: 0.03 })
      },
    })
    return true
  },
} satisfies BuildingDetail
