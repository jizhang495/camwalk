import type { Kit } from '../kit'
import {
  backWindows,
  black,
  box,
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
  slice,
  white,
  type Face,
  type Hole,
  type Quad,
} from '../regional/kingStreetSouth'
import type { BuildingDetail } from './types'

// 50 and 52 King Street, listed Grade II, a pair of the early nineteenth century under one mansard.
// Read from photographs of 16 February 2015, 9 April 2016 and 29 August 2018.
// https://www.geograph.org.uk/photo/4378678
// https://www.geograph.org.uk/photo/5141958
// https://www.geograph.org.uk/photo/6027761
// The back and its low rooms are estimates from the 2022 surface.
const quad: Quad = [
  [415.1, -371.3],
  [406.4, -370],
  [407.5, -361.8],
  [416, -362.8],
]
const redTile = 'pantile:#7c4a3a'

function front(k: Kit, f: Face) {
  const { w, base, grade } = f
  const doors = [-3.46, 3.46],
    windows = [-1.5, 1.5].flatMap((x): Hole[] => [
      { x, sill: 0.82, w: 0.78, h: 1.42 },
      { x, sill: 3.4, w: 0.78, h: 1.34 },
    ]),
    entries = doors.map((x): Hole => ({ x, sill: base + 0.01, w: 0.8, h: grade(x) + 2.14 - base }))
  pierced(k, box(w, base, 5.2), [...windows, ...entries], white)
  plinth(
    k,
    f,
    doors.map((x) => [x - 0.45, x + 0.45])
  )
  for (const o of windows) hung(k, o, 3, 2, { architrave: 0.075 })
  for (const x of doors) {
    const foot = grade(x)
    door(k, x, foot, 0.8, foot + 2.14, black, { panels: 0, z: -0.08 })
    // Boarded leaves with a thin white frame.
    for (let i = 1; i < 5; i++)
      k.box(x + (i / 5 - 0.5) * 0.74, foot + 1.08, -0.053, 0.014, 1.96, 0.008, '#3a3936')
    for (const s of [-1, 1]) k.box(x + s * 0.43, (foot + 2.17) / 2, 0.012, 0.06, 2.17 - foot, 0.05, joinery)
    k.box(x, foot + 2.17, 0.012, 0.92, 0.06, 0.05, joinery)
  }
  gutter(k, w, 5.26)
  pipe(k, -0.42, 0.05, 5.05, '#e8e6de')
  k.box(-0.42, 5.0, 0.12, 0.2, 0.16, 0.18, '#e8e6de')
  k.box(3.98, 1.5, 0.02, 0.1, 0.14, 0.04, '#55524c')
  for (const x of [-1.35, 1.55]) dormer(k, [x, 6, -0.36], 0.98, 0.84, 0.75)
}

export default {
  id: 'w1038025914',
  name: '50 and 52 King Street',
  aliases: ['50 King Street', '52 King Street'],
  view: [410, -376.5, 410.8, -370.6, 3.4],
  wall: white,
  roof: 'slate:#8c6f5c',
  mass(k, site) {
    house(k, site, {
      quad: slice(quad, 0, 0.74),
      section: [
        [0, 5.2],
        [1.05, 7.4],
        [3.1, 8.7],
        [5.15, 7.4],
        [6.2, 5.2],
      ],
      roof: [oldTile, redTile, redTile, oldTile],
      wall: white,
      front: (f) => front(k, f),
      left: true,
      right: true,
      back: ({ w }) => backWindows(k, w, [4.1], 2),
    })
    house(k, site, {
      quad: slice(quad, 0.74, 1),
      section: [
        [0, 3.1],
        [2.2, 2.5],
      ],
      roof: ['felt:#5b5c5c'],
      wall: white,
      over: 0,
      left: true,
      right: true,
      back: ({ w, grade }) => {
        backWindows(k, w, [1.5], 2)
        door(k, 0, grade(0), 0.8, grade(0) + 2, black, { z: 0.03 })
      },
    })
    return true
  },
} satisfies BuildingDetail
