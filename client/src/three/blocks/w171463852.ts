import type { Kit } from '../kit'
import { paint } from '../regional/jesusLaneHouses'
import {
  blindWindow,
  buff,
  downpipe,
  eaves,
  gardenWalls,
  gutter,
  raked,
  red,
  ridge,
  roofFaces,
  sashWindow,
  stack,
  stairWindow,
  tar,
  white,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { emmanuelRoadWalls } from '../regional/emmanuelRoadPlan'
import { pave } from '../regional/placeParts'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 15 and 16 Emmanuel Road, a late Georgian pair in white painted brick. Two
// blind windows mark the party wall. Each house is entered from the side.
// https://www.geograph.org.uk/photo/7694890 (29 August 2023, from the south)
// https://www.geograph.org.uk/photo/4390186 (17 February 2015, north side)
// https://www.geograph.org.uk/photo/5337103 (27 October 2016, from Elm Street)
// The Kite appraisal of 2014 describes the four sashes and the timber bay.
// The ground floor stood boarded up in August 2023. The model shows the
// windows as they were before.
const top = 5.8,
  crest = 7.18,
  out = 0.34,
  inset = 2.9
const black = '#2d2c2b',
  brick = 'stock:#beb092'
const upper: [number, number] = [3.76, 5.5],
  lower: [number, number] = [0.8, 2.66]

function front(k: Kit, w: number, base: number) {
  const at = (s: number) => s - w / 2
  const sashes = [3.15, 8.5].flatMap((s) => [upper, lower].map(([a, b]) => opening(at(s), 1, a, b, 0.1))),
    blinds = [upper, lower].map(([a, b]) => opening(at(5.83), 0.84, a, b, 0.09))
  masonry(k, w, base, top, white, [...sashes, ...blinds], white)
  for (const o of sashes) sashWindow(k, o, { sill: black })
  for (const o of blinds) blindWindow(k, o, white, 'stone:#cfccc2')
  for (const s of [0.42, w - 0.42]) k.box(at(s), (top + base) / 2, 0.012, 0.84, top - base, 0.05, white)
  k.box(0, (0.26 + base) / 2, 0.03, w + 0.06, 0.26 - base, 0.09, tar)
  k.rod(at(0.9), base + 0.3, 0.05, at(0.9), top - 0.1, 0.05, 0.022, '#d9d8d2', 6)
  downpipe(k, at(4.35), top, top - 0.6, '#dcdbd5')
  eaves(k, -w / 2 - out, w / 2 + out, top, out)
}

/** Timber oriel at the back of No. 15, on two brackets. */
function oriel(k: Kit, x: number, w: number) {
  const low = 3.1,
    high = 5.62,
    deep = 0.95,
    oak = '#a08a6c',
    pane = 'glass:#4a5962'
  k.box(x, low - 0.06, deep / 2, w + 0.12, 0.14, deep + 0.08, oak)
  k.box(x, high + 0.05, deep / 2, w + 0.12, 0.16, deep + 0.08, oak)
  k.box(x, high + 0.18, deep / 2 + 0.04, w + 0.36, 0.1, deep + 0.3, gutter)
  // Dark inside, so that no daylight shows through the back of the glass.
  k.box(x, (low + high) / 2, deep / 2 - 0.05, w - 0.2, high - low - 0.06, deep - 0.16, '#2a2c2d')
  const light = (u: number, wide: number) => {
    panel(k, u, (low + high) / 2, 0, wide, high - low, pane, 1, 0.75)
    for (const s of [-1, 1])
      k.box(u + s * (wide / 2 - 0.03), (low + high) / 2, 0.02, 0.07, high - low, 0.06, oak)
    k.box(u, low + (high - low) * 0.47, 0.02, wide, 0.07, 0.06, oak)
  }
  k.at(x, 0, deep, 0, () => {
    for (const s of [-1, 1]) light((s * w) / 4, w / 2)
  })
  for (const s of [-1, 1]) k.at(x + (s * w) / 2, 0, deep / 2, (s * Math.PI) / 2, () => light(0, deep))
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.2), low - 0.32, 0.22, 0.09, 0.42, 0.44, oak)
}

/** One side. `side` is 1 where the street lies on the left, −1 on the right. */
function flank(k: Kit, w: number, base: number, grade: (x: number) => number, side: 1 | -1) {
  const at = (s: number) => side * (s - w / 2)
  const south = side > 0
  const stair = opening(at(7.15), 2, 3.05, 5.32, 0.12),
    sashes = [opening(at(2.9), 1, ...upper, 0.1), opening(at(2.9), 1, ...lower, 0.1)],
    back = south
      ? [opening(at(11.1), 1.1, ...lower, 0.1)]
      : [opening(at(11.6), 1, ...upper, 0.1), opening(at(11.6), 1, ...lower, 0.1)],
    door = opening(at(south ? 7.6 : 6.6), 0.96, base, 2.42, 0.16)
  masonry(k, w, base, top, white, [stair, ...sashes, ...back, door], white)
  for (const o of [...sashes, ...back]) sashWindow(k, o, { sill: black })
  stairWindow(k, stair, 0.52, white, black)
  // Half-glazed side door under the stair window.
  const foot = grade(door.x) + 0.12
  k.box(door.x, 2.36, -0.1, 0.96, 0.12, 0.12, paint)
  for (const s of [-1, 1]) k.box(door.x + s * 0.44, (2.4 + foot) / 2, -0.1, 0.08, 2.4 - foot, 0.12, paint)
  k.box(door.x, (2.3 + foot) / 2, -0.13, 0.8, 2.3 - foot, 0.06, 'enamel:#838b91')
  panel(k, door.x, 1.72, -0.095, 0.44, 0.9, 'glass:#39434b')
  k.box(door.x, 0.7, -0.09, 0.5, 0.6, 0.02, 'enamel:#757d83')
  k.box(door.x, foot - 0.04, 0.08, 1.2, 0.14, 0.44, 'stone:#a9a294')
  k.box(0, (0.26 + base) / 2, 0.02, w, 0.26 - base, 0.07, tar)
  downpipe(k, at(1.08), top, base)
  if (south) {
    downpipe(k, at(5.05), top, 2)
    k.cyl(at(5.92), 3.9, 0.12, 0.055, 0.055, 5.9, gutter, 10)
    k.cyl(at(5.92), 6.86, 0.12, 0.07, 0.07, 0.1, gutter, 10)
    oriel(k, at(11.1), 2.35)
  } else {
    k.rod(at(5.6), base, 0.07, at(5.6), top, 0.07, 0.045, '#dcdbd5', 8)
    k.rod(at(5.6), 3, 0.07, at(8.6), 2.86, 0.07, 0.035, '#dcdbd5', 8)
  }
  eaves(k, -w / 2 - out, w / 2 + out, top, out)
}

/** Hipped roof of a U shape. The valley between its two arms opens to the
 * back. The frame is that of the south wall, with the street on the left. */
function roof(k: Kit, w: number, depth: number) {
  const l = -w / 2,
    r = w / 2 + out,
    y = top + 0.05,
    half = depth / 2,
    pitch = (crest - y) / (inset + out),
    low = crest - pitch * (half - inset)
  const x = l + inset,
    end = r - inset - out,
    valley = r - (low - y) / pitch
  const arm = (f: (z: number) => number): Point[][] => [
    [
      [l - out, y, f(-out)],
      [r, y, f(-out)],
      [end, crest, f(inset)],
      [x, crest, f(inset)],
    ],
    [
      [r, y, f(-out)],
      [r, y, f(half)],
      [valley, low, f(half)],
      [end, crest, f(inset)],
    ],
    [
      [x, crest, f(inset)],
      [end, crest, f(inset)],
      [valley, low, f(half)],
      [x + half - inset, low, f(half)],
    ],
  ]
  const near = (z: number) => -z,
    far = (z: number) => z - depth
  roofFaces(k, [
    ...arm(near),
    ...arm(far),
    [
      [l - out, y, out],
      [l - out, y, -depth - out],
      [x, crest, far(inset)],
      [x, crest, near(inset)],
    ],
    [
      [x, crest, near(inset)],
      [x, crest, far(inset)],
      [x + half - inset, low, -half],
    ],
  ])
  for (const f of [near, far]) {
    ridge(k, [x, crest, f(inset)], [end, crest, f(inset)])
    ridge(k, [x, crest, f(inset)], [l - out, y, f(-out)])
    ridge(k, [end, crest, f(inset)], [r, y, f(-out)])
  }
  ridge(k, [x, crest, near(inset)], [x, crest, far(inset)])
  k.rod(x + half - inset, low + 0.01, -half, valley, low + 0.01, -half, 0.07, 'metal:#8a8d8f', 6)
  stack(k, x, -5.3, [1, 0.98], 6.4, 8.3, brick, [])
  for (const [u, v, tint] of [
    [-0.24, -0.24, red],
    [0.24, -0.24, buff],
    [-0.24, 0.24, red],
    [0.24, 0.24, buff],
  ] as [number, number, string][]) {
    k.cyl(x + u, 8.62, v - 5.3, 0.115, 0.15, 0.64, tint, 8)
    k.cyl(x + u, 8.92, v - 5.3, 0.15, 0.15, 0.08, tint, 8)
    k.cyl(x + u, 8.965, v - 5.3, 0.1, 0.1, 0.012, '#2d2825', 8)
  }
}

const model: BuildingDetail = {
  id: 'w171463852',
  name: '15 and 16 Emmanuel Road',
  view: [608.9, -219.4, 621.2, -211.2, 3.4],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[6], p[7], (w, base) => front(k, w, base))
    elevation(k, site, p[7], p[0], (w, base, grade) => {
      flank(k, w, base, grade, 1)
      roof(k, w, 11.58)
    })
    elevation(k, site, p[5], p[6], (w, base, grade) => flank(k, w, base, grade, -1))
    // Back walls and the lower wing between them. No view shows these.
    const back = (i: number, j: number, x?: number) =>
      elevation(k, site, p[i], p[j], (w, base) => {
        const holes = x === undefined ? [] : [opening(x, 0.95, ...upper, 0.1), opening(x, 0.95, ...lower, 0.1)]
        masonry(k, w, base, top, white, holes, white)
        for (const o of holes) sashWindow(k, o, { sill: black })
        eaves(k, -w / 2, w / 2, top, out)
      })
    back(0, 1, -0.6)
    back(1, 4)
    back(4, 5, 0)
    const high = 4.75,
      low = 3.5
    elevation(k, site, p[2], p[3], (w, base) => {
      const o = opening(0, 1.1, 1, 2.3, 0.1)
      masonry(k, w, base, low, white, [o], white)
      sashWindow(k, o, { rows: 1, sill: black })
      roofFaces(k, [
        [
          [-w / 2 - 0.12, low - 0.03, 0.16],
          [w / 2 + 0.12, low - 0.03, 0.16],
          [w / 2 + 0.12, high, -3.95],
          [-w / 2 - 0.12, high, -3.95],
        ],
      ])
      k.box(0, low - 0.02, 0.17, w + 0.26, 0.1, 0.11, gutter)
    })
    elevation(k, site, p[1], p[2], (w, base) => raked(k, -w / 2, w / 2, base, high - 0.04, low - 0.04, white))
    elevation(k, site, p[3], p[4], (w, base) => raked(k, -w / 2, w / 2, base, low - 0.04, high - 0.04, white))
    gardenWalls(k, 'w171463852')
    pavedFoot(k, p[6], p[7], [0.1, 0.1])
    // Pavement in front of the two garden walls and in the side court.
    for (const { host, a, b } of emmanuelRoadWalls) if (host === 'w171463852') pavedFoot(k, a, b, [0.1, 0.1])
    if (k.scope === 'district')
      pave(
        k,
        [
          [626.55, -223.4],
          [623.7, -216.4],
          [636.9, -209.9],
          [640.2, -216.7],
        ],
        -0.05,
        'asphalt:#c6c1b7'
      )
    return true
  },
}
export default model
