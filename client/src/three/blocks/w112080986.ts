import { terrainHeight } from '@camwalk/shared'
import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import {
  both,
  blackPipe,
  brickwork,
  darkBrick,
  forumBrick,
  membrane,
  mended,
  oddBricks,
  panel,
  redBrick,
  reveals,
  sheet,
  standPipe,
  steel,
  tallWindow,
  wallLamp,
  type Hole,
  type Point,
} from '../regional/jesusForumParts'
import {
  bedEdge,
  cornerBed,
  forumFloor,
  inForum,
  links,
  northLong,
  northRamp,
  pavings,
  railTop,
  rampGround,
  terraceWalls,
  wallDeep,
  wallTop,
} from '../regional/jesusForumPlan'
import { slope } from '../regional/wesleyCourt'
import { above, rangeEdge } from '../regional/wesleyRanges'
import { yawOf } from '../streetPlan'
import { forumHall, hallWall } from './jesusWestCourt'
import type { BuildingDetail } from './types'

// The garage behind Marshall’s showroom on Jesus Lane, since September 2020 the
// Forum of Jesus College with its halls and kitchen. Paul Vonberg Architects
// kept the stock brick shed and cut tall windows into the north and east walls.
// https://www.jesus.cam.ac.uk/articles/giving-old-building-new-lease-life
// (photographs of 16 September and October 2020)
// Heights and the ridges come from the public laser survey of 2022. The service
// side and the walls towards Marshall Court were not photographed.
const eaves = 3.8,
  annexe = 3.75,
  darkPane = 'glass:#40484a',
  long = 27.77
// Roof: V from the north wall and height above the floor. West of `split` the
// south half has two small ridges in place of one large one.
const north: Vec2[] = [
    [0, eaves],
    [7.1, 5.8],
    [8, 5.57],
    [13.7, 4.2],
  ],
  southEast: Vec2[] = [
    [13.7, 4.2],
    [20.4, 6.1],
    [27.6, 4],
  ],
  southWest: Vec2[] = [
    [13.7, 4.2],
    [15.6, 4.7],
    [17.9, 4.35],
    [22.8, 5.3],
    [27.6, 4],
  ],
  split = 22
const heightIn = (line: Vec2[], v: number) => {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[i - 1],
      [c, d] = line[i]
    if (v <= c) return b + ((d - b) * (v - a)) / (c - a)
  }
  return line[line.length - 1][1]
}
const eastEnd = (v: number) => (0.38 * v) / long,
  westEnd = (v: number) => (v < 8 ? northLong - 0.034 * v : 47.2 - 0.176 * (v - 8))

// ---- East gable. X runs from the hidden south end to the north corner.
const valley = long - 13.7,
  apex = long - 6.9,
  shoulder = long - 1.05
/** Top of the brick, with the raised pier at the corner. */
const gableTop: Vec2[] = [
  [8.6, 5.93],
  [valley, 4.42],
  [apex, 6],
  [shoulder, 4.3],
]
const topAt = (x: number) => (x >= shoulder ? 4.5 : heightIn(gableTop, x))
const gableWindows = [17.25, 20.6, 23.95].map((x): Hole => ({ l: x - 1, r: x + 1, low: 0, high: 2.8 }))
const ring = { x: apex, y: 4.42, r: 0.88 }

function verge(k: Kit, [a, b]: Vec2, [c, d]: Vec2) {
  const w = Math.hypot(c - a, d - b),
    turn = Math.atan2(d - b, c - a),
    [x, y] = [(a + c) / 2, (b + d) / 2],
    out = (n: number, up: number): Vec2 => [
      x + n * Math.cos(turn) - up * Math.sin(turn),
      y + n * Math.sin(turn) + up * Math.cos(turn),
    ]
  const [mx, my] = out(0, 0.05)
  k.box(mx, my, -0.13, w + 0.05, 0.11, 0.5, steel, 0, 0, turn)
  // Small dark dentils under the metal edge.
  const [bx, by] = out(0, -0.05)
  k.box(bx, by, 0.03, w, 0.05, 0.1, '#35322e', 0, 0, turn)
  const n = Math.round(w / 0.15)
  for (let i = 0; i < n; i++) {
    const [u, v] = out(((i + 0.5) / n - 0.5) * w, -0.11)
    k.box(u, v, 0.02, 0.075, 0.08, 0.07, '#3b3733', 0, 0, turn)
  }
}

/** Brickwork between a level line and a sloping top. */
function rise(k: Kit, from: number, points: Vec2[], tint = forumBrick) {
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1],
      [c, d] = points[i]
    sheet(k, [a, from, 0], [c, from, 0], [c, d, 0], [a, b, 0], tint)
  }
}

function eastGable(k: Kit, base: number, step: (x: number) => number) {
  // It runs on behind the corner of West Court, which stands a little forward.
  const start = 8.6,
    mid = 3.35
  const way: Hole = { l: 9.3, r: 12.35, low: base, high: 3.02 }
  const holes = [way, ...gableWindows]
  brickwork(k, start, long, base, mid, holes, { tint: forumBrick, foot: true })
  // Above the windows: the wall left and right of the round opening, then around it.
  const { x, y, r } = ring,
    [l, e] = [x - r, x + r]
  rise(k, mid, [gableTop[0], gableTop[1], [l, topAt(l)]])
  rise(k, mid, [[e, topAt(e)], gableTop[3]])
  rise(k, mid, [
    [shoulder, 4.5],
    [long, 4.5],
  ])
  panel(k, x, (mid + y - r) / 2, 0, 2 * r, y - r - mid, forumBrick)
  rise(k, y + r, [[l, topAt(l)], gableTop[2], [e, topAt(e)]])
  const n = 7
  for (let q = 0; q < 4; q++) {
    const at = (i: number): Point => {
      const a = ((q + i / n) * Math.PI) / 2
      return [x + r * Math.cos(a), y + r * Math.sin(a), 0]
    }
    const a = ((q + 0.5) * Math.PI) / 2,
      tip: Point = [x + r * Math.sign(Math.cos(a)), y + r * Math.sign(Math.sin(a)), 0]
    for (let i = 0; i < n; i++) k.tri(tip, at(i + 1), at(i), forumBrick)
  }
  roundWindow(k)
  const round: Hole = { l: x - 1.02, r: x + 1.02, low: y - 1.02, high: y + 1.02 }
  // Pale new brick over and between the windows of 2020.
  const bandL = gableWindows[0].l - 0.3,
    bandR = gableWindows[2].r + 0.32
  panel(k, (bandL + bandR) / 2, 3, 0.004, bandR - bandL, 0.4, mended)
  for (const x of [bandL + 0.12, 18.93, 22.28, bandR - 0.13])
    panel(k, x, 1.4, 0.004, 0.24, 2.8, mended, 0.95, 1)
  const band: Hole = { l: bandL, r: bandR, low: -0.02, high: 3.2 }
  oddBricks(k, [start, long], base + 0.1, topAt, [way, band, round], { red: 0.24, pale: 0.16, dark: 0.16 })
  gableWindows.forEach((h) => {
    reveals(k, h, 0.18, mended)
    tallWindow(k, h)
  })
  hallWall(k, long - 13.42, long - 0.15, gableWindows)
  for (const x of [18.93, 14.75]) wallLamp(k, x, 2.5)
  // Raised pier at the north corner, with its return.
  const deep = 0.6
  k.box((shoulder + long) / 2 + 0.02, 4.54, -deep / 2 + 0.03, long - shoulder + 0.14, 0.09, deep + 0.12, steel)
  k.box((shoulder + long) / 2 + 0.02, 4.46, 0.02, long - shoulder + 0.06, 0.07, 0.1, '#35322e')
  k.box((shoulder + long) / 2, 4.1, -deep / 2 - 0.02, long - shoulder - 0.02, 0.8, deep, forumBrick)
  k.box(long + 0.02, 4.12, -deep - 0.06, 0.2, 0.84, 0.2, steel)
  verge(k, gableTop[0], gableTop[1])
  verge(k, gableTop[1], gableTop[2])
  verge(k, gableTop[2], [shoulder, topAt(shoulder - 0.001)])
  // Slim pier in the valley between both gables.
  k.box(valley, (base + 4.3) / 2, 0.05, 0.5, 4.3 - base, 0.14, forumBrick)
  k.box(valley, 4.34, 0.03, 0.6, 0.1, 0.24, steel)
  oldDoorway(k, step)
}

/** Ring of brick headers around a recess with a small window. */
function roundWindow(k: Kit) {
  const { x, y } = ring,
    n = 40
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n
    const tint = i % 5 === 1 ? redBrick : i % 7 === 3 ? darkBrick : i % 2 ? mended : forumBrick
    k.box(x + 0.9 * Math.cos(a), y + 0.9 * Math.sin(a), -0.125, 0.225, 0.122, 0.28, tint, 0, 0, a)
  }
  panel(k, x, y, -0.25, 1.62, 1.62, forumBrick, 0.75, 0.55)
  // Pale lintel and brick sides close the ring round the window.
  k.box(x + 0.04, y + 0.56, -0.2, 0.98, 0.14, 0.1, '#9c8c74')
  const [w, h] = [0.8, 1.06]
  panel(k, x + 0.06, y - 0.05, -0.22, w, h, darkPane)
  for (const s of both) {
    k.box(x + 0.06 + (s * (w - 0.06)) / 2, y - 0.05, -0.19, 0.07, h, 0.09, steel)
    k.box(x + 0.06, y - 0.05 + (s * (h - 0.06)) / 2, -0.19, w, 0.07, 0.09, steel)
  }
}

/** The old doorway beside West Court: oak boards under a beam, a glazed door and an oak arch. */
function oldDoorway(k: Kit, step: (x: number) => number) {
  const oak = '#a8713a',
    pale = '#b57c41',
    foot = Math.min(step(9.8), step(12)),
    head = 2.7
  const [l, m, r] = [9.3, 10.95, 12.35]
  const n = 9
  for (let i = 0; i < n; i++)
    k.box(
      l + ((i + 0.5) * (m - l)) / n,
      (foot + head) / 2,
      -0.05,
      (m - l) / n - 0.008,
      head - foot,
      0.06,
      i % 3 === 1 ? pale : oak
    )
  panel(k, (l + m) / 2, (foot + head) / 2, -0.07, m - l, head - foot, '#54371c')
  k.box((l + 12.62) / 2, head + 0.16, 0, 12.62 - l, 0.32, 0.12, pale)
  // Glazed door in a dark frame.
  const x = (m + r) / 2,
    w = r - m,
    z = -0.16
  panel(k, x, (foot + head) / 2, z, w, head - foot, 'glass:#39413f', 1, 0.8)
  for (const u of [m + 0.035, m + 0.36, r - 0.035])
    k.box(u, (foot + head) / 2, z + 0.04, 0.07, head - foot, 0.09, steel)
  for (const [y, h] of [
    [head - 0.04, 0.08],
    [foot + 1.02, 0.07],
    [foot + 0.12, 0.24],
  ])
    k.box(x, y, z + 0.035, w, h, 0.08, steel)
  k.box(r - 0.16, foot + 1.1, z + 0.12, 0.03, 0.4, 0.05, 'metal:#b9bcbb')
  sheet(k, [r, foot, 0], [r, foot, z], [r, head, z], [r, head, 0], '#75644f', 0.9, 0.6)
  k.box(x, foot - 0.03, -0.02, w, 0.08, 0.34, 'stone:#c9bda5')
  // Oak boards fill the old arch over the beam, under a ring of headers.
  const [ax, half, low, spring] = [10.12, 0.48, 3.02, 3.42]
  panel(k, ax, (low + spring) / 2, 0.008, 2 * half, spring - low, oak)
  for (let i = 0; i < 8; i++) {
    const [a, b] = [(i * Math.PI) / 8, ((i + 1) * Math.PI) / 8]
    k.tri(
      [ax, spring, 0.008],
      [ax + half * Math.cos(a), spring + half * Math.sin(a), 0.008],
      [ax + half * Math.cos(b), spring + half * Math.sin(b), 0.008],
      oak
    )
  }
  for (let i = 0; i < 15; i++) {
    const a = ((i + 0.5) * Math.PI) / 15
    k.box(
      ax + (half + 0.11) * Math.cos(a),
      spring + (half + 0.11) * Math.sin(a),
      -0.02,
      0.215,
      0.092,
      0.08,
      i % 3 ? mended : darkBrick,
      0,
      0,
      a
    )
  }
  wallLamp(k, 11.75, 3.3)
  // Blue alarm box.
  k.box(13.2, 2.05, 0.05, 0.2, 0.28, 0.1, 'enamel:#1d4a9c')
}

// ---- North wall. X runs west from the same corner.
const bay = 3.35,
  // The bay of the door is narrower.
  piers = [0, 1, 2, 3, 4]
    .map((i) => 3.2 + i * bay)
    .concat(
      [18.95, 21.65],
      [1, 2, 3, 4, 5, 6, 7].map((i) => 21.65 + i * bay)
    ),
  door: Hole = { l: 19.42, r: 21.18, low: -0.02, high: 2.4 }
const northWindows = [0, 1, 2, 3].map((i): Hole => {
  const x = piers[i] + bay / 2
  return { l: x - 1, r: x + 1, low: 0.06, high: 2.8 }
})

function northWall(k: Kit, w: number, base: number) {
  const holes = [...northWindows, door],
    top = eaves + 0.06
  brickwork(k, 0, w, base, top, holes, { tint: forumBrick, foot: true })
  oddBricks(k, [0, w], base + 0.1, () => 3.5, holes, { red: 0.3, pale: 0.14, dark: 0.14 })
  // Paler mended brick round the new windows.
  for (const h of northWindows) {
    for (const [a, b] of [
      [h.l - 0.22, h.l],
      [h.r, h.r + 0.22],
    ])
      panel(k, (a + b) / 2, (h.low + h.high) / 2, 0.006, b - a, h.high - h.low, mended, 0.95, 1)
    panel(k, (h.l + h.r) / 2, h.high + 0.2, 0.006, h.r - h.l + 0.44, 0.4, mended)
  }
  northWindows.forEach((h, i) => {
    reveals(k, h, 0.18, mended)
    tallWindow(k, h, i !== 2)
  })
  hallWall(k, 0.16, 17.66, northWindows)
  for (const x of piers)
    if (x < w - 0.3) k.box(x, (base + 3.42) / 2, 0.045, 0.48, 3.42 - base, 0.13, forumBrick)
  // Two courses step out over a row of dentils under the gutter.
  k.box(w / 2, 3.68, 0.04, w, 0.16, 0.12, forumBrick)
  k.box(w / 2, 3.5, 0.02, w, 0.045, 0.09, darkBrick)
  const n = Math.round(w / 0.23)
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) / n) * w, 3.565, 0.035, 0.11, 0.075, 0.1, i % 4 ? forumBrick : darkBrick)
  k.box(w / 2 + 0.05, 3.83, 0.1, w - 0.1, 0.15, 0.17, steel)
  k.box(w / 2 + 0.05, 3.92, 0.12, w - 0.1, 0.04, 0.22, steel)
  standPipe(k, 0.42, base, 2.1)
  for (const x of [6.55, 23.2, 26.3]) blackPipe(k, x, base, 3.76, x < 7 ? 0.15 : 0.08)
  // White louvre, estimated from the edge of one photograph.
  k.box(30, 2.3, 0.02, 1.1, 1.1, 0.05, '#c9ccc9')
  for (let i = 0; i < 9; i++) k.box(30, 1.86 + i * 0.11, 0.055, 1, 0.075, 0.03, '#dcdedb', 0.5)
  wallLamp(k, 18.45, 2.75)
  k.box(19.7, 2.85, 0.05, 0.2, 0.28, 0.1, 'enamel:#1d4a9c')
  // Glazed double door with a side light.
  const { l, r, low, high } = door
  reveals(k, door, 0.16, forumBrick)
  panel(k, (l + r) / 2, (low + high) / 2, -0.15, r - l, high - low, 'plateGlass:#a2b3bd')
  for (const x of [l + 0.04, (l + r) / 2 - 0.03, (l + r) / 2 + 0.05, r - 0.04])
    k.box(x, (low + high) / 2, -0.11, 0.075, high - low, 0.09, steel)
  for (const y of [low + 0.13, high - 0.05])
    k.box((l + r) / 2, y, -0.115, r - l, y < 1 ? 0.24 : 0.1, 0.08, steel)
  for (const s of both) k.box((l + r) / 2 + 0.01 + s * 0.14, 1.02, -0.04, 0.03, 0.42, 0.04, 'metal:#c4c6c4')
}

/** Concrete ramp and landing before the north door, with black timber rails. */
function ramp(k: Kit) {
  if (k.scope === 'building') return
  const { foot, head, end, wide } = northRamp,
    low = rampGround - forumFloor,
    concrete = '#938b7b',
    side = '#4c5052'
  const deep = low - 0.3
  sheet(k, [foot, low, wide], [head, 0, wide], [head, 0, 0.01], [foot, low, 0.01], concrete)
  sheet(k, [head, 0, wide], [end, 0, wide], [end, 0, 0.01], [head, 0, 0.01], concrete)
  const face = wide + 0.03
  k.tri([foot, deep, face], [head, deep, face], [head, -0.03, face], side)
  k.tri([foot, deep, face], [head, -0.03, face], [foot, low, face], side)
  panel(k, (head + end) / 2, (deep - 0.03) / 2, face, end - head, -0.03 - deep, side)
  k.at(end + 0.02, 0, 0, Math.PI / 2, () =>
    panel(k, -wide / 2, (deep - 0.03) / 2, 0.012, wide + 0.06, -0.03 - deep, side)
  )
  const black = '#25272a',
    out = wide - 0.06
  const level = (u: number) => (u < head ? low * (1 - (u - foot) / (head - foot)) : 0)
  const posts = [foot + 0.15, foot + 1.85, foot + 3.55, foot + 5.25, head, end - 0.06]
  for (const u of posts) k.box(u, level(u) + 0.5, out, 0.1, 1.16, 0.1, black)
  for (let i = 1; i < posts.length; i++) {
    const [a, b] = [posts[i - 1], posts[i]],
      [p, q] = [level(a), level(b)],
      turn = Math.atan2(q - p, b - a),
      w = Math.hypot(b - a, q - p)
    for (const y of [1.02, 0.56]) k.box((a + b) / 2, (p + q) / 2 + y, out, w, 0.1, 0.05, black, 0, 0, turn)
  }
  for (const y of [1.02, 0.56]) k.box(end - 0.06, y, wide / 2, 0.05, 0.1, wide - 0.14, black)
  k.box(end - 0.06, 0.5, 0.1, 0.1, 1.16, 0.1, black)
}

/** Every roof face in the frame of the north wall: X along it, -Z into the building. */
function roofs(k: Kit) {
  const strips = (line: Vec2[], from: (v: number) => number, to: (v: number) => number) => {
    for (let i = 1; i < line.length; i++) {
      const [[v, y], [w, h]] = [line[i - 1], line[i]]
      slope(k, membrane, [from(v), y, -v], [to(v), y, -v], [to(w), h, -w], [from(w), h, -w])
      // Laps of the membrane.
      const run = Math.hypot(w - v, h - y),
        lean = Math.atan2(h - y, w - v)
      if (run > 2)
        for (let u = Math.max(from(v), from(w)) + 2; u < Math.min(to(v), to(w)) - 0.5; u += 3)
          k.box(u, (y + h) / 2 + 0.006, -(v + w) / 2, 0.06, 0.014, run - 0.1, '#5b5e60', lean)
    }
  }
  strips(north, (v) => eastEnd(v) - 0.02, westEnd)
  strips(
    southEast,
    (v) => eastEnd(v) - 0.02,
    () => split
  )
  strips(southWest, () => split - 0.02, westEnd)
  // End of the large south ridge over the two small ones.
  const cuts = [...new Set([...southEast, ...southWest].map(([v]) => v))].sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [v, w] = [cuts[i - 1], cuts[i]]
    const p = (line: Vec2[], at: number): Point => [split, heightIn(line, at), -at]
    sheet(k, p(southWest, v), p(southWest, w), p(southEast, w), p(southEast, v), '#5d5a52')
  }
  // The membrane turns up along a kerb above the eaves, as on the photographs.
  k.box(northLong / 2, heightIn(north, 1.5) + 0.1, -1.5, northLong - 1.4, 0.24, 0.16, '#3a3d40')
  for (const [v, y] of [north[1], southEast[1]])
    k.box(
      (v < 10 ? northLong : split + 0.4) / 2,
      y + 0.02,
      -v,
      (v < 10 ? northLong : split) - 0.5,
      0.06,
      0.5,
      '#404346'
    )
  // South eaves over the flat roof of the service rooms.
  const [a, b] = [eastEnd(27.6), westEnd(27.6)]
  k.box((a + b) / 2, 3.88, -27.55, b - a, 0.3, 0.14, steel)
}

function flatRoof(k: Kit, site: Feature) {
  const line: Vec2[] = [...site.points.slice(1, 14).map(inForum), [0.35, 26.4], [43.9, 26.4]]
  const flat = line.map(([u, v]) => new Vector2(u, v))
  for (const face of ShapeUtils.triangulateShape(flat, [])) {
    const p = face.map((i): Point => [line[i][0], annexe - 0.02, -line[i][1]])
    slope(k, membrane, p[0], p[1], p[2])
  }
}

function serviceDoor(k: Kit, x: number, foot: number) {
  k.box(x, foot + 1.08, 0.01, 1.9, 2.16, 0.06, '#5b6163')
  for (const s of both) k.box(x + s * 0.44, foot + 1.05, 0.035, 0.84, 2.02, 0.03, '#767c7d')
  k.box(x + 0.1, foot + 1.05, 0.07, 0.03, 0.26, 0.05, steel)
}

// ---- Terrace, walls and plants before the gable.
const turnAt = terraceWalls[1][1]
const red = 'brick:#dfb7a8',
  redCap = 'brick:#e7c3b4',
  bar = '#857b6b'
function terraceSetting(k: Kit) {
  terraceWalls.forEach((line, n) => {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1]),
        [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const foot = Math.min(terrainHeight(...a), terrainHeight(...b), terrainHeight(x, z)) - 0.25,
        longer = i < line.length - 1 ? wallDeep : 0
      k.at(x, 0, z, yawOf(a, b), () => {
        const mid = longer / 4
        k.box(mid, (foot + wallTop - 0.1) / 2, 0, w + longer / 2, wallTop - 0.1 - foot, wallDeep, red)
        k.box(mid, wallTop - 0.05, 0, w + longer / 2 + 0.02, 0.1, wallDeep + 0.03, redCap)
        // Joints between the bricks on edge along the top.
        const joints = Math.round(w / 0.3)
        for (let j = 1; j < joints; j++)
          k.box((j / joints - 0.5) * w, wallTop - 0.045, 0, 0.012, 0.1, wallDeep + 0.034, '#a58b7c')
        for (const s of both)
          k.at(0, 0, (s * wallDeep) / 2, s > 0 ? 0 : Math.PI, () => {
            for (let j = 0; j < w * 2.4; j++) {
              const u = (((j * 0.618 + n * 0.3 + i * 0.17) % 1) - 0.5) * (w - 0.4),
                row = Math.floor(((j * 0.414 + 0.2) % 1) * 9)
              panel(
                k,
                u,
                wallTop - 0.2 - row * 0.1,
                0.004,
                j % 3 ? 0.22 : 0.11,
                0.062,
                j % 2 ? 'brick:#7c8292' : 'brick:#8d7f86'
              )
            }
          })
        // Flat steel uprights on the terrace side. The short east wall by the path has none.
        const bars = Math.max(2, Math.round(w / 0.125))
        for (let j = 0; j <= bars; j++)
          k.box((j / bars - 0.5) * w, wallTop + railTop / 2, 0, 0.012, railTop, 0.045, bar)
        k.box(0, wallTop + railTop, 0, w + 0.03, 0.016, 0.06, bar)
        k.box(0, wallTop + 0.07, 0, w, 0.014, 0.045, bar)
      })
    }
  })
  // Square ends of both walls beside the path.
  for (const line of [terraceWalls[0].slice(1, 3), terraceWalls[1].slice(0, 2)]) {
    const [a, b] = line,
      foot = terrainHeight(...a) - 0.25
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(0.05, (foot + wallTop - 0.1) / 2, 0, 0.46, wallTop - 0.1 - foot, 0.46, red)
      k.box(0.05, wallTop - 0.04, 0, 0.49, 0.11, 0.49, redCap)
    })
  }
  // Old sleepers hold the beds.
  for (const line of [bedEdge, cornerBed])
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1]),
        [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        g = terrainHeight(x, z)
      k.at(x, g, z, yawOf(a, b), () => {
        for (const [y, tint] of [
          [0.05, '#6e624e'],
          [0.24, '#7b6f59'],
        ] as [number, string][])
          for (const s of both) k.box((s * w) / 4, y, 0, w / 2 - 0.015, 0.18, 0.2, tint)
      })
    }
  plants(k)
}
function plants(k: Kit) {
  const spot = ([a, b]: Vec2[], t: number, back: number): Point => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
      x = a[0] + u * t * w - v * back,
      z = a[1] + v * t * w + u * back
    return [x, terrainHeight(x, z) + 0.1, z]
  }
  const [one, two] = [bedEdge.slice(0, 2), bedEdge.slice(1, 3)]
  // Striped grass, low leaves and a rose before the east wall.
  for (const [line, t, back, tall, wide] of [
    [one, 0.3, 0.95, 1.55, 1.2],
    [one, 0.52, 1.05, 1.7, 1.35],
    [two, 0.45, 1.2, 1.65, 1.3],
    [two, 0.75, 1.15, 1.75, 1.35],
  ] as [Vec2[], number, number, number, number][]) {
    const p = spot(line, t, back)
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + t * 9,
        r = i ? 0.3 * wide : 0
      clump(
        k,
        [p[0] + r * Math.cos(a), p[1], p[2] + r * Math.sin(a)],
        tall * (i ? 0.72 + 0.05 * (i % 4) : 1),
        0.62,
        ['#c3c98c', '#a9b872', '#93a663'][i % 3],
        { seed: a, cards: 9, light: 1 }
      )
    }
  }
  const green = foliage('#5f7f45'),
    ivy = foliage('#7c8f4c')
  leafyShrub(k, spot(one, 0.85, 0.9), 0.9, 0.8, green, { cards: 60, seed: 2 })
  leafyShrub(k, spot(two, 0.12, 0.85), 1, 0.75, green, { cards: 60, seed: 3 })
  for (const t of [0.12, 0.45, 0.72, 0.95])
    leafyShrub(k, spot(one, t, 0.45), 0.6, 0.3, ivy, { cards: 24, seed: t * 9 })
  for (const t of [0.3, 0.6, 0.9]) leafyShrub(k, spot(two, t, 0.45), 0.6, 0.3, ivy, { cards: 24, seed: t * 5 })
  for (const t of [0.25, 0.6])
    leafyShrub(k, spot(cornerBed, t, -0.5), 0.6, 0.32, ivy, { cards: 26, seed: t * 6 })
  // A climber hangs over the rail beside the ramp.
  const [, a, b] = terraceWalls[0]
  for (const [t, wide, tall] of [
    [0.22, 1.1, 0.85],
    [0.42, 1.3, 1.05],
    [0.62, 1.1, 0.8],
  ]) {
    const x = a[0] + (b[0] - a[0]) * t - 0.12,
      z = a[1] + (b[1] - a[1]) * t
    leafyShrub(k, [x, wallTop - 0.05, z], wide, tall, foliage('#6d8048'), { cards: 60, seed: t * 4 })
  }
}

const model: BuildingDetail = {
  id: 'w112080986',
  name: 'Jesus College Forum',
  aliases: ['Elena Hall', 'Sibilla Room'],
  view: [257.4, -580.6, 246, -559, 2.6],
  mass(k, site) {
    const p = site.points
    const side = (i: number, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, p[i], p[(i + 1) % p.length], paint, forumFloor)
    side(13, (_, base, step) => eastGable(k, base, step))
    side(14, (w, base) => {
      northWall(k, w, base)
      forumHall(k, northWindows)
      ramp(k)
      roofs(k)
      flatRoof(k, site)
    })
    // West end. The tops of the walls follow both ridges.
    const end = (from: number, to: number, w: number, base: number, line: Vec2[]) => {
      const x = (v: number) => ((v - from) / (to - from)) * w
      brickwork(k, 0, w, base, 3.7, [], { tint: forumBrick, foot: true })
      const inner = line.filter(([v]) => v > from && v < to)
      const top: Vec2[] = [[from, heightIn(line, from)], ...inner, [to, heightIn(line, to)]]
      rise(
        k,
        3.7,
        top.map(([v, y]) => [x(v), y])
      )
      for (let i = 1; i < top.length; i++) {
        const [a, b] = [top[i - 1], top[i]].map(([v, y]): Vec2 => [x(v), y]),
          run = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 + 0.03,
          -0.1,
          run + 0.04,
          0.1,
          0.36,
          steel,
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0])
        )
      }
    }
    const west: Vec2[] = [...north, ...southWest.slice(1)]
    side(15, (w, base) => end(0, 8, w, base, west))
    side(0, (w, base, step) => {
      end(8, 26.7, w, base, west)
      serviceDoor(k, w * 0.62, step(w * 0.62))
    })
    for (let i = 1; i < 13; i++)
      side(i, (w, base, step) => {
        brickwork(k, 0, w, base, annexe, [], { tint: forumBrick, foot: true })
        k.box(w / 2, annexe + 0.02, -0.1, w + 0.1, 0.09, 0.32, steel)
        if (i === 6) serviceDoor(k, 5.2, step(5.2))
      })
    if (k.scope === 'district') {
      above(k, site, () => terraceSetting(k), 0)
      terrain(k, () => {
        for (const piece of pavings) k.convexGround(piece, 0.03, 'flags:#ecdcb8')
        // Slabs between the mapped path and the foot of both ramps.
        for (const piece of links) k.convexGround(piece, 0.012, 'flags:#ecdcb8')
        k.convexGround(
          [...bedEdge, [258.95, -566.6], [256.9, -566.45], [turnAt[0], turnAt[1] - 0.2]],
          0.026,
          '#4c4134'
        )
        k.convexGround([cornerBed[1], cornerBed[0], [247.35, -566.1], [244.9, -562.9]], 0.026, '#4c4134')
      })
    }
    return true
  },
}
export default model
