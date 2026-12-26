import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  buff,
  cheek,
  extrude,
  face,
  flat,
  parapet,
  side,
  slotHead,
  slotHole,
  slotStone,
  stitch,
  stone,
  string,
  windowHoles,
  windowStone,
  worn,
  type Slot,
  type Window,
} from '../regional/evansShalev'
import { notch as recess, notches } from '../regional/jesusRingsPlan'
import type { BuildingDetail } from './types'

// Library Court, Jesus College, by Eldred Evans and David Shalev, 2000. Three
// storeys of student rooms close the court of their library towards Jesus
// Lane. Both long sides and the east end repeat groups of two windows between
// tall recessed slots. The first slot turns the south-west corner.
// https://cambridge2000.com/cambridge2000/html/0008/P8292222.html (August 2000, east end and south side)
// https://www.geograph.org.uk/photo/528570 (6 October 2002, east end)
// https://www.geograph.org.uk/photo/7807568 (16 July 2023, south-west corner)
// https://www.geograph.org.uk/photo/4154822 (21 June 2014, five groups to the lane)
// The coping comes from the perspective of the first view, with the mapped
// length and width: 10.2 to 11 m. The laser survey agrees with a roof at 10.4 m
// inside the east wall. It also shows the monopitch roofs behind the parapets
// and four deep notches in the north side. No photograph of that side was
// found, so its windows and stair doors are an estimate. The sunken yard along
// the south wall is not part of the ground here.
const top = 10.8,
  cornice = 9.73,
  band = 7.41,
  gutter = 9.95
/** Foot and height of the white casements, with the rows of panes. */
const storeys: [number, number, number][] = [
  [0.87, 1.78, 5],
  [4.16, 2.07, 6],
  [7.8, 1.17, 3],
]
const slot = 1.95
const column = (x: number, more: Partial<Window> = {}, from = 0): Window[] =>
  storeys.slice(from).map(([sill, h, rows]) => ({ x, sill, h, rows, ...more }))

function wallOf(
  k: Kit,
  w: number,
  base: number,
  windows: Window[],
  slots: Slot[] = [],
  corner: -1 | 0 | 1 = 0
) {
  face(k, 0, w, base, top - 0.1, [...windows.flatMap(windowHoles), ...slots.map((s) => slotHole(s, base))])
  for (const o of windows) windowStone(k, o)
  const gaps = slots.map(({ x, w }): Vec2 => [x - w / 2, x + w / 2])
  slots.forEach((s, i) => {
    const turn = corner === -1 && !i ? -1 : corner === 1 && i === slots.length - 1 ? 1 : 0
    slotStone(k, s, base, band, turn)
    for (const e of [-1, 1]) if (e !== turn) stitch(k, s.x + e * (s.w / 2 + 0.09), slotHead + 0.32, top - 0.14)
  })
  string(k, 0, w, cornice, gaps)
  string(k, 0, w, band, gaps)
}
function plinth(k: Kit, from: number, to: number, base: number) {
  k.box((from + to) / 2, (base + 0.6) / 2, -0.02, to - from, 0.6 - base, 0.11, stone)
  k.box((from + to) / 2, 0.64, -0.03, to - from, 0.09, 0.1, stone)
}

export const southSlots: Slot[] = [0.975, 10.5, 20, 29.5, 39, 48.55].map((x) => ({ x, w: slot }))
const notch = recess.w,
  back = recess.deep,
  low = 7.2,
  deep = 4.5

function notchParts(k: Kit, x: number, base: number, step: number) {
  const [l, r] = [x - notch / 2, x + notch / 2]
  for (const [u, s] of [
    [l, 1],
    [r, -1],
  ] as [number, 1 | -1][]) {
    cheek(k, u, 0, -back, base, top - 0.1, s)
    cheek(k, u, -back, -deep, low, 11.1, s)
    k.box(u - s * 0.1, top - 0.07, -deep / 2, 0.3, 0.14, deep, worn)
  }
  k.at(0, 0, -back, 0, () => {
    const parts: Window[] = [
      { x, sill: step + 0.12, h: 2.35, rows: 7 },
      { x, sill: 4.16, h: 1.55, rows: 4 },
    ]
    face(k, l, r, base, low, parts.flatMap(windowHoles))
    for (const o of parts) windowStone(k, o)
    string(k, l, r, low - 0.1, [], 0.05)
  })
  k.box(x, (base + step) / 2 + 0.02, -back / 2, notch, step - base + 0.04, back, 'flags:#cfc6b5')
  flat(k, l, r, -back, -deep, low)
  // The corridor behind looks out over the low roof.
  k.at(0, 0, -deep, 0, () => {
    const o: Window = { x, sill: 7.8, h: 1.17, rows: 3 }
    face(k, l, r, low, 10.2, windowHoles(o))
    windowStone(k, o)
    k.box(x, 10.2, -0.1, notch, 0.12, 0.36, worn)
  })
}

export default {
  id: 'w13208181',
  name: 'Library Court, Jesus College',
  partOf: 'w161063724',
  view: [544, -470, 525.2, -478, 5.2],
  wall: buff,
  mass(k, site) {
    const p = site.points
    side(k, site, p[1], p[2], (w, base) => {
      const rooms = southSlots
        .slice(0, 5)
        .flatMap((s) => [s.x + slot / 2 + 2.07, s.x + slot / 2 + 5.48].flatMap((x) => column(x)))
      wallOf(k, w, base, rooms, southSlots, -1)
      plinth(k, w - 0.55, w, base)
      parapet(k, 0, w, top, gutter)
      for (let i = 0; i < 5; i++) {
        const from = southSlots[i].x + slot / 2
        extrude(
          k,
          from,
          from + 7.55,
          [
            [-0.34, 10.1],
            [-2.7, 11.1],
            [-4, 10.65],
            [-4, gutter],
          ],
          gutter
        )
      }
      flat(k, 0.3, w - 3.4, -0.3, -7.3, gutter)
      flat(k, w - 3.4, w - 0.3, -0.3, -11.3, 10.35)
      k.box(w - 3.4, 10.15, -5.8, 0.06, 0.42, 11, '#7d8284')
      // Raised brick box near the east end.
      k.box(w - 4.3, 10.6, -4.6, 2.3, 1.4, 4.6, buff)
      k.box(w - 4.3, 11.33, -4.6, 2.4, 0.08, 4.7, worn)
    })
    side(k, site, p[2], p[3], (w, base, step) => {
      const triple = { triple: true }
      const windows = [2.52, w - 2.3].flatMap((x) => [
        { x, sill: 0.87, h: 1.78, rows: 5, triple: true, door: step(x) + 0.16 },
        ...column(x, triple, 1),
      ])
      const s: Slot = { x: 5.92, w: 1.93 }
      wallOf(k, w, base, windows, [s])
      const door = 1.1 / 2 + 0.25 + 0.02
      const cuts = [0, ...[2.52, w - 2.3].flatMap((x) => [x - door, x + door]), w]
      plinth(k, cuts[0], cuts[1], base)
      plinth(k, cuts[2], s.x - s.w / 2, base)
      k.at(0, 0, -0.32, 0, () => plinth(k, s.x - s.w / 2, s.x + s.w / 2, base))
      plinth(k, s.x + s.w / 2, cuts[3], base)
      plinth(k, cuts[4], cuts[5], base)
      for (const x of [0.98, w - 0.75]) {
        k.box(x, 1.13, 0, 0.26, 0.26, 0.03, stone)
        k.cyl(x, 1.13, 0.012, 0.075, 0.075, 0.02, '#8a8f92', 10, Math.PI / 2)
      }
      parapet(k, 0, w, top, 10.3)
    })
    side(k, site, p[3], p[4], (w, base, step) => {
      const extra: Slot = { x: 46.9, w: slot }
      const at = [2.3, 5.4, 11.55, 14.95, 21.4, 24.8, 31.15, 34.55, 40.9, 44.1, 50.1]
      const holes = notches.map((x) => ({ x, w: notch, low: base, high: top }))
      const windows = at.flatMap((x) => column(x))
      face(k, 0, w, base, top - 0.1, [...windows.flatMap(windowHoles), ...holes, slotHole(extra, base)])
      for (const o of windows) windowStone(k, o)
      slotStone(k, extra, base, band)
      for (const e of [-1, 1]) stitch(k, extra.x + e * (slot / 2 + 0.09), slotHead + 0.32, top - 0.14)
      const gaps = [...notches, extra.x].map((x): Vec2 => [x - slot / 2 - 0.02, x + slot / 2 + 0.02])
      string(k, 0, w, cornice, gaps)
      string(k, 0, w, band, gaps)
      plinth(k, 0, 0.55, base)
      let x = 0
      for (const n of [...notches, w + notch / 2]) {
        parapet(k, x, n - notch / 2, top, gutter)
        // The slates stop 2 cm short of the brick cheeks of the notches.
        extrude(
          k,
          Math.max(x + 0.02, 3.4),
          n - notch / 2 - (n > w ? 0.3 : 0.02),
          [
            [-0.34, gutter],
            [-4.2, 11.12],
            [-deep, 11.12],
            [-deep, gutter],
          ],
          gutter
        )
        if (n < w) notchParts(k, n, base, step(n))
        x = n + notch / 2
      }
      // Two brick shafts stand above the rooms.
      for (const [u, h] of [
        [10.4, 11.95],
        [46.2, 12.25],
      ]) {
        k.box(u, (gutter + h) / 2, -3.2, 1.3, h - gutter, 1.6, buff)
        k.box(u, h, -3.2, 1.42, 0.1, 1.72, worn)
      }
    })
    side(k, site, p[4], p[5], (w, base) => {
      wallOf(k, w, base, [])
      parapet(k, 0, w, top, gutter)
    })
    side(k, site, p[5], p[6], (w, base) => {
      wallOf(k, w, base, [
        { x: 3, sill: 4.16, h: 2.07, rows: 6 },
        { x: 3, sill: 7.8, h: 1.17, rows: 3 },
      ])
      parapet(k, 0, w, top, gutter)
    })
    side(k, site, p[6], p[7], (w, base) => {
      wallOf(k, w, base, column(w / 2))
      parapet(k, 0, w, top, gutter)
    })
    side(k, site, p[7], p[0], (w, base) => {
      wallOf(k, w, base, [])
      parapet(k, 0, w, top, gutter)
      flat(k, 0.3, w + 0.4, -0.3, -5.4, gutter)
    })
    side(k, site, p[0], p[1], (w, base) => {
      wallOf(k, w, base, [], [{ x: w - 0.975, w: slot }], 1)
      parapet(k, 0, w, top, gutter)
    })
    return true
  },
} satisfies BuildingDetail
