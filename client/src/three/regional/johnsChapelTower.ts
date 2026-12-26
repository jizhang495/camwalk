import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  ashlar,
  balustrade,
  both,
  carved,
  circle,
  cornice,
  crockets,
  dressed,
  face,
  figure,
  finial,
  foil,
  gargoyle,
  hollow,
  lead,
  pier,
  pink,
  recess,
  rect,
  ring,
  setOff,
  shaft,
  sides,
  string,
  traceried,
  trefoilHead,
  weathered,
  type Window,
} from './johnsChapelStone'
import { sheet, type Point } from './magdaleneCourt'

// The crossing tower and the west front of the Chapel, St John's College. The
// college gives 163 ft to the tips of the pinnacles. The other levels are
// scaled from Diliff's view of 2014 with the laser survey of 2019 as a check.
export const tower = {
  /** Middle of the tower along the chapel and half its width, below and above the main string. */
  u: -5.65,
  half: 5.95,
  upper: 5.75,
  string: 27.9,
  top: 40.3,
  deck: 40.2,
  tip: 49.7,
}

/** Raised stone rib from one point of the wall to another. */
export function rib(k: Kit, [x, y]: Vec2, [u, v]: Vec2, z: number, w: number, d: number, tint = dressed) {
  k.box((x + u) / 2, (y + v) / 2, z, Math.hypot(u - x, v - y), w, d, tint, 0, 0, Math.atan2(v - y, u - x))
}

const dark = '#1c1b19'
const middle: Window = {
  half: 0.62,
  sill: 20.95,
  spring: 24.65,
  rise: 1.35,
  lights: 2,
  head: 0.46,
  holes: [foil(0, 0.76, 0.31, 5, Math.PI / 2, 4)],
  rings: [[0, 0.76, 0.35]],
  low: 20.5,
  splay: [
    [0.44, 0],
    [0.44, -0.14],
    [0.24, -0.2],
    [0.22, -0.34],
    [0, -0.42],
  ],
  steps: 4,
  shafts: dressed,
}
const belfry: Window = {
  half: 0.74,
  sill: 28.75,
  spring: 34.35,
  rise: 1.5,
  lights: 2,
  head: 0.5,
  holes: [foil(0, 0.86, 0.36, 4, Math.PI / 2, 4)],
  rings: [[0, 0.86, 0.41]],
  low: 28.3,
  splay: [
    [0.44, 0],
    [0.44, -0.24],
    [0.26, -0.28],
    [0.24, -0.48],
    [0, -0.56],
  ],
  steps: 4,
  shafts: dressed,
  louvres: 7,
}

/** Statue on a leafy bracket under a small spire, one on each side of every corner. */
function bracket(k: Kit, x: number) {
  k.at(x, 0, 0.1, 0, () => {
    k.cyl(0, 32.55, 0.14, 0.32, 0.07, 0.62, weathered, 7)
    figure(k, 0, 32.88, 0.2, 1.75)
    const arch = trefoilHead(0, 34.65, 0.5, 0.55),
      h = 0.34
    face(k, [[-h, 34.65], ...arch, [h, 34.65], [0, 36]], [], dressed, 0.45)
    for (const s of both) {
      k.box(s * 0.28, 33.8, 0.38, 0.07, 1.7, 0.07, dressed)
      sheet(k, [s * h, 34.65, 0.45], [s * h, 34.65, 0], [0, 36, 0], [0, 36, 0.45], weathered)
      crockets(k, [s * h, 34.75, 0.45], [0, 36, 0.45], 3, [s * 0.9, 0.42, 0], 0.1)
      crockets(k, [s * 0.16, 35.8, 0.22], [0, 37.1, 0.22], 4, [s * 0.95, 0.3, 0], 0.1)
    }
    k.cyl(0, 36.4, 0.22, 0.02, 0.2, 1.5, dressed, 4)
    finial(k, 0, 37.2, 0.22, 0.2)
  })
}

/** One side of the open bell chamber, seen from outdoors with x = 0 in its middle. */
function bells(k: Kit) {
  const h = tower.upper,
    low = tower.string,
    centres = [-2.5, 0, 2.5]
  face(
    k,
    rect(-h, h, low, tower.top),
    centres.map((x) => recess(belfry, x)),
    ashlar
  )
  // Dark screen behind the louvres, from corner to corner.
  face(k, rect(-h, h, low, tower.deck), [], dark, -1.3)
  for (const x of centres) {
    traceried(k, x, belfry)
    // Steep gable over the arch, with a trefoil.
    for (const s of both) rib(k, [x + s * 1.24, 34.75], [x, 38.95], 0.05, 0.14, 0.17)
    const [eye, rim] = [0.48, 0.6].map((r) => foil(x, 37.15, r, 3, Math.PI / 2, 4))
    face(k, eye, [], hollow, 0.012)
    ring(k, eye, rim, 0.06, dressed, 0)
    finial(k, x, 39.15, 0.1, 0.34)
  }
  for (const x of [-3.74, -1.25, 1.25, 3.74]) {
    k.box(x, 37.2, 0.06, 0.13, 4.3, 0.18, dressed)
    k.tri([x - 0.17, 36.9, 0.17], [x + 0.17, 36.9, 0.17], [x, 38, 0.15], dressed)
    finial(k, x, 39.3, 0.1, 0.3)
  }
  for (const s of both) {
    pier(k, s * (h - 1), 2, low, tower.top, 0.1)
    bracket(k, s * (h - 1.02))
  }
  // Pointed arches of the corbel table.
  const n = 15,
    p = 7.5 / n
  for (let i = 0; i < n; i++) {
    const l = -3.75 + i * p,
      m = l + p / 2,
      r = l + p,
      z = 0.18
    k.tri([l, 39.5, z], [m, 39.92, z], [l, 40.15, z], dressed)
    k.tri([r, 39.5, z], [r, 40.15, z], [m, 39.92, z], dressed)
    k.tri([l, 40.15, z], [m, 39.92, z], [r, 40.15, z], dressed)
    for (const u of [l, r]) sheet(k, [u, 39.5, z], [m, 39.92, z], [m, 39.92, 0], [u, 39.5, 0], hollow)
  }
  string(k, -h - 0.3, h + 0.3, tower.top, 0.3, 0.26)
  string(k, -h - 0.2, h + 0.2, tower.top - 0.2, 0.2, 0.12, weathered)
  k.at(0, 0, -0.05, 0, () => {
    balustrade(k, -h + 1.6, h - 1.6, tower.top + 0.12, 1.42, 0.53)
    for (const s of both) {
      const x = s * (h - 1.35)
      pier(k, x, 0.5, tower.top, 41.75, 0.16, dressed, -0.2)
      k.tri([x - 0.32, 41.6, 0.18], [x + 0.32, 41.6, 0.18], [x, 42.6, 0.1], dressed)
    }
  })
}

/** Band of upright leaves on the main string. */
function crest(k: Kit, half: number) {
  const n = Math.round(half / 0.24)
  string(k, -half - 0.2, half + 0.2, tower.string - 0.06, 0.24, 0.24)
  string(k, -half - 0.06, half + 0.06, tower.string - 0.26, 0.1, 0.16)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * 2 * half,
      d = (half / n) * 0.86
    sheet(
      k,
      [x - d * 0.6, tower.string + 0.05, 0.1],
      [x + d * 0.6, tower.string + 0.05, 0.1],
      [x + d, tower.string + 0.36, 0.2],
      [x - d, tower.string + 0.36, 0.2],
      weathered
    )
  }
}

/** The stage below the main string with its pairs of windows, or three on the west side. */
export function lowerStage(k: Kit, from: number, centres: number[], more: Vec2[][] = []) {
  const h = tower.half
  face(k, rect(-h, h, from, tower.string), [...centres.map((x) => recess(middle, x)), ...more], ashlar)
  for (const x of centres) traceried(k, x, middle)
  for (const s of both) pier(k, s * (h - 1), 2, from, tower.string - 0.2, 0.12)
  // String that ties the capitals of the windows together.
  const edge = middle.half + 0.62
  const marks = [-h + 2, ...centres.flatMap((x) => [x - edge, x + edge]), h - 2]
  for (let i = 1; i < marks.length; i += 2)
    if (marks[i] - marks[i - 1] > 0.1) string(k, marks[i - 1], marks[i], middle.spring - 0.04, 0.1, 0.13)
  crest(k, h)
}

function spire(k: Kit, x: number, z: number) {
  const turn = Math.PI / 8
  k.cyl(x, 41.8, z, 0.86, 0.86, 3.1, dressed, 8, 0, turn)
  k.cyl(x, 43.3, z, 1.02, 0.88, 0.22, weathered, 8, 0, turn)
  k.cyl(x, 43.5, z, 0.84, 1.02, 0.2, weathered, 8, 0, turn)
  k.cyl(x, (43.55 + 49.3) / 2, z, 0.05, 0.8, 49.3 - 43.55, dressed, 8, 0, turn)
  // Bands of scale pattern on the spire.
  for (const [y, h] of [
    [44.6, 0.42],
    [45.9, 0.36],
    [47.1, 0.3],
  ]) {
    const r = (t: number) => 0.055 + (0.75 * (49.3 - t)) / 5.75 + 0.012
    k.cyl(x, y, z, r(y + h / 2), r(y - h / 2), h, carved, 8, 0, turn)
  }
  finial(k, x, 49.42, z, 0.34, weathered)
}

/** Bell chamber, parapet and pinnacles. In the frame of the chapel. */
export function bellTower(k: Kit) {
  const { u, upper: h, deck, top } = tower
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2
    k.at(u + h * Math.sin(yaw), 0, h * Math.cos(yaw), yaw, () => bells(k))
  }
  sheet(k, [u - h, deck, h], [u + h, deck, h], [u + h, deck, -h], [u - h, deck, -h], lead)
  const floor = tower.string + 0.1
  sheet(k, [u - h, floor, h], [u + h, floor, h], [u + h, floor, -h], [u - h, floor, -h], dark)
  for (const s of both)
    for (const t of both) {
      spire(k, u + s * (h - 0.75), t * (h - 0.75))
      gargoyle(k, u + s * (h + 0.1), top - 0.02, t * (h + 0.1), 1.15, Math.atan2(s, t))
    }
}

const big: Window = {
  half: 3,
  sill: 5.75,
  spring: 11.6,
  rise: 5.6,
  lights: 7,
  head: 0.68,
  bar: 0.13,
  holes: [
    foil(0, 3.62, 1.38, 12),
    ...both.flatMap((s) => [
      foil(s * 1.3, 1.1, 0.45, 6, Math.PI / 2, 4),
      foil(s * 2.3, 1.1, 0.45, 6, Math.PI / 2, 4),
      foil(s * 1.8, 2.06, 0.54, 6, Math.PI / 2, 4),
      foil(s * 0.66, 1.4, 0.2, 3),
      foil(s * 1.72, 3.5, 0.2, 3),
      circle(s * 1.8, 1.45, 0.1, 3, -Math.PI / 2),
    ]),
  ],
  rings: [
    [0, 3.62, 1.46],
    ...both.flatMap((s): [number, number, number][] => [
      [s * 1.3, 1.1, 0.49],
      [s * 2.3, 1.1, 0.49],
      [s * 1.8, 2.06, 0.59],
    ]),
  ],
  low: 5.2,
  splay: [
    [0.66, 0],
    [0.66, -0.22],
    [0.44, -0.26],
    [0.42, -0.5],
    [0.1, -0.54],
    [0, -0.75],
  ],
  steps: 8,
  shafts: pink,
}
export const greatWindow = big

/** Great window of seven lights between two gabled buttresses. X runs from north to south. */
export function westFront(k: Kit, from: number, out: number) {
  lowerStage(k, from, [-2.45, 0, 2.45], [recess(big, 0)])
  traceried(k, 0, big)
  string(k, -tower.half + 2, tower.half - 2, 20.3, 0.12)
  // Ribs that cross in the head and the crocketed gable over the middle light.
  const plate = -0.7
  for (const s of both) {
    rib(k, [s * 0.16, 13.05], [s * 1.6, 14.62], plate, 0.13, 0.2)
    rib(k, [s * 0.5, 12.2], [0, 13.45], plate + 0.05, 0.1, 0.16)
    crockets(k, [s * 0.5, 12.25, plate + 0.1], [0, 13.45, plate + 0.1], 4, [s * 0.92, 0.38, 0], 0.1)
    shaft(k, s * 0.45, plate, 0.09, big.sill, big.spring, dressed)
  }
  finial(k, 0, 13.55, plate + 0.08, 0.26)
  for (const s of both) {
    const x = s * 5.08,
      w = 1.86,
      up = out - 0.24
    pier(k, x, w, from, 10.95, out)
    k.box(x, 10.98, out / 2, w + 0.12, 0.13, out + 0.12, weathered)
    setOff(k, x, [11.04, w, out], [12.15, w - 0.06, up])
    pier(k, x, w - 0.06, 12.15, 15.3, up)
    k.at(x, 0, up, 0, () => cornice(k, -w / 2 - 0.02, w / 2 + 0.02, 15.22))
    for (const t of both) k.box(x + t * (w / 2 + 0.06), 15.2, up / 2, 0.22, 0.24, up + 0.1, dressed)
    // Steep saddle roof back to the tower, with a quatrefoil in the gable.
    const eye = circle(x, 16.7, 0.3, 12),
      ridge = 19.3,
      g = w / 2 + 0.08
    face(
      k,
      [
        [x - g, 15.34],
        [x + g, 15.34],
        [x, ridge],
      ],
      [eye],
      ashlar,
      up + 0.04
    )
    sides(k, eye, up + 0.04, up - 0.12, dressed)
    face(k, rect(x - 0.32, x + 0.32, 16.38, 17.02), [foil(x, 16.7, 0.22, 4)], dressed, up - 0.08)
    face(k, rect(x - 0.32, x + 0.32, 16.38, 17.02), [], '#2a2a27', up - 0.12)
    ring(k, eye, circle(x, 16.7, 0.4, 12), up + 0.09, dressed, up + 0.05)
    for (const t of both) {
      rib(k, [x + t * (g + 0.03), 15.4], [x, ridge + 0.06], up + 0.02, 0.16, 0.16)
      const [a, b]: [Point, Point] = [
        [x + t * (g + 0.02), 15.34, up],
        [x + t * (g + 0.02), 15.34, 0.1],
      ]
      const l = Math.hypot(g, ridge - 15.34)
      sheet(k, a, b, [x, ridge + 0.03, 0.1], [x, ridge + 0.03, up], weathered, [
        [0, 0],
        [up, 0],
        [up, l],
        [0, l],
      ])
    }
    finial(k, x, ridge + 0.3, up - 0.02, 0.32)
  }
}
