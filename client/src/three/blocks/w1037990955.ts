import { mix } from './botolphMasonry'
import type { Kit } from '../kit'
import {
  backWindows,
  black,
  box,
  door,
  frontHole,
  gutter,
  house,
  iron,
  oldTile,
  pierced,
  pipe,
  shopfront,
  white,
  type Face,
  type Hole,
  type Part,
  type Quad,
} from '../regional/kingStreetSouth'
import { leaf } from '../regional/quaysideParts'
import type { BuildingDetail } from './types'

// 62 and 64 King Street, listed Grade II: a low timber-framed row of the late eighteenth century.
// Read from photographs of 29 August 2018, with the east end from 11 January 2014.
// https://www.geograph.org.uk/photo/6027771
// https://www.geograph.org.uk/photo/6027769
// https://www.geograph.org.uk/photo/3916942
// The shops had changed hands, so their boards stay blank. The rooms behind are estimates
// from the 2022 surface.
const render = '#ebeae3',
  dark = '#262523',
  red = '#a5332b',
  leadHood = 'metal:#777e84'
const sides = [-1, 1]

/** Black casements of small panes, set flush in the render. */
function casement(k: Kit, { x, sill, w, h }: Hole, lights: number, cols: number, rows: number) {
  const y = sill + h / 2,
    each = w / lights
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.04), y, 0.01, 0.1, h + 0.18, 0.08, dark)
    k.box(x, y + s * (h / 2 + 0.05), 0.01, w, 0.1, 0.08, dark)
  }
  k.box(x, sill - 0.11, 0.04, w + 0.26, 0.05, 0.14, dark)
  for (let i = 0; i < lights; i++)
    leaf(k, x + (i - (lights - 1) / 2) * each, y, -0.03, each - 0.01, h, cols, rows, dark, 0.045)
}

function hood(k: Kit, l: number, r: number, y: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y - 0.2, 0.12, w, 0.42, 0.24, black)
  k.box(x, y + 0.06, 0.17, w + 0.16, 0.1, 0.36, leadHood, 0.3)
  for (let i = 0; i <= 5; i++) k.box(l + (w * i) / 5, y + 0.11, 0.17, 0.03, 0.03, 0.34, leadHood, 0.3)
}

function front(k: Kit, f: Face) {
  const { w, base, grade } = f
  const upper: Hole[] = [
    { x: -4.6, sill: 3.42, w: 1.02, h: 1.02 },
    { x: -1.5, sill: 3.42, w: 1.02, h: 1.02 },
    { x: 1.55, sill: 3.42, w: 1.02, h: 1.02 },
    { x: 4.6, sill: 3.42, w: 1.02, h: 1.02 },
    { x: 6.3, sill: 3.5, w: 1.0, h: 0.62 },
  ]
  const shop: Hole[] = [
    { x: 1.35, sill: 0.68, w: 1.5, h: 1.52 },
    { x: 5, sill: 0.68, w: 1.5, h: 1.52 },
  ]
  // No. 64: a black door beside its window. No. 62: a black door at the west end.
  const parts: Part[] = [
      { to: -6.9, kind: 'pier', paint: black },
      { to: -5.95, kind: 'door', paint: black, glazed: false },
      { to: -5.75, kind: 'pier', paint: '#e9e8e1' },
      { to: -3.2, kind: 'glass', lights: 2, sill: 0.72, paint: '#e9e8e1' },
      { to: -3.0, kind: 'pier', paint: '#e9e8e1' },
    ],
    east = { l: -7.05, foot: grade(-5), head: 2.4, paint: '#e9e8e1', parts },
    west = {
      l: 6.05,
      foot: grade(6.6),
      head: 2.45,
      paint: black,
      parts: [
        { to: 6.14, kind: 'pier' },
        { to: 7.02, kind: 'door', glazed: false },
        { to: 7.12, kind: 'pier' },
      ] as Part[],
    }
  const boarded: Hole = { x: -0.8, sill: base + 0.01, w: 0.94, h: grade(-0.8) + 2.1 - base }
  pierced(
    k,
    box(w, base, 4.7),
    [...upper, ...shop, boarded, frontHole(east, base), frontHole(west, base)],
    render
  )
  for (const o of upper.slice(0, 4)) casement(k, o, 2, 2, 3)
  casement(k, upper[4], 2, 2, 2)
  shopfront(k, east)
  shopfront(k, west)
  hood(k, -7.15, -2.9, 2.75)
  hood(k, 0.42, 6.05, 2.75)
  k.box(6.58, 2.6, 0.09, 1.12, 0.3, 0.18, black)
  for (const { x, sill, w, h } of shop) {
    k.box(x, sill + h / 2, -0.1, w, h, 0.02, 'glass:#4b545b')
    for (const s of sides) {
      k.box(x + s * (w / 2 - 0.025), sill + h / 2, -0.05, 0.05, h, 0.1, dark)
      k.box(x, sill + h / 2 + s * (h / 2 - 0.025), -0.05, w, 0.05, 0.1, dark)
    }
    k.box(x, sill - 0.03, 0.04, w + 0.16, 0.07, 0.2, red)
  }
  // Raised strips divide the wall under the board.
  for (const x of [2.42, 3.9]) k.box(x, 1.15, 0.012, 0.06, 2.3, 0.03, '#e9e8e1')
  const foot = grade(-0.8)
  door(k, -0.8, foot, 0.94, foot + 2.1, '#e6e5dd', { panels: 2, flap: false, z: -0.06 })
  gutter(k, w, 4.76)
  pipe(k, -0.1, 0.05, 4.6)
  k.cyl(0.4, 3.02, 0.03, 0.13, 0.13, 0.08, '#dfe3e6', 8, Math.PI / 2)
  k.box(-3.05, 2.5, 0.42, 0.04, 0.62, 0.5, '#8d959b')
  k.box(-3.05, 2.86, 0.32, 0.04, 0.04, 0.72, iron)
}

const [a, b, c, d]: Quad = [
    [459, -372.9],
    [444.7, -374.6],
    [444.5, -366.3],
    [457.5, -361.9],
  ],
  // Back wall of the long range, 5.4 m behind the front.
  east = mix(a, d, 0.486),
  west = mix(b, c, 0.65),
  notch: [number, number] = [450.4, -365.7],
  middle = mix(east, west, 0.545)

/** The rooms behind lean on the back wall of the range and need no wall of their own. */
const againstRange = () => {}

export default {
  id: 'w1037990955',
  name: '62 and 64 King Street',
  aliases: ['62 King Street', '64 King Street'],
  view: [450.4, -380, 451.6, -373.6, 2.6],
  wall: render,
  roof: 'slate:#8c6f5c',
  mass(k, site) {
    house(k, site, {
      quad: [a, b, west, east],
      section: [
        [0, 4.7],
        [2.7, 6.85],
        [5.4, 4.7],
      ],
      roof: [oldTile],
      wall: render,
      front: (f) => front(k, f),
      left: true,
      right: true,
      back: ({ w }) => backWindows(k, w, [3.8], 4),
    })
    // Flat rooms across the back, with the notch in the south-west corner.
    house(k, site, {
      quad: [middle, west, c, notch],
      section: [
        [0, 3],
        [3, 2.8],
      ],
      roof: ['felt:#6a6b6a'],
      wall: white,
      over: 0,
      front: againstRange,
      right: true,
      back: ({ w }) => backWindows(k, w, [1.5], 2),
    })
    house(k, site, {
      quad: [east, middle, [450.2, -362.8], d],
      section: [
        [0, 3.2],
        [5, 2.7],
      ],
      roof: ['felt:#5f6060'],
      wall: white,
      over: 0,
      front: againstRange,
      left: true,
      right: true,
      back: ({ w, grade }) => {
        backWindows(k, w, [1.5], 2)
        door(k, 0, grade(0), 0.85, grade(0) + 2, black, { z: 0.03 })
      },
    })
    return true
  },
} satisfies BuildingDetail
