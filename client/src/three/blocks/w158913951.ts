import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { paintCourt } from '../regional/chapelCourtGround'
import { axis, garden, gardenTurret, porch, turret, west } from '../regional/chapelCourtPlan'
import {
  aged,
  block,
  course,
  courtWall,
  downpipe,
  dressing,
  gap,
  ketton,
  lead,
  ledge,
  libraryBrick,
  northward,
  oak,
  pane,
  parapet,
  penroseBrick,
  penroseTile,
  south,
  splay,
  steel,
  stoneWindow,
  upper,
  westward,
  type Bay,
} from '../regional/chapelCourtStone'
import {
  both,
  eachSide,
  fill,
  light,
  panel,
  pierced,
  pitch,
  prism,
  quad,
  rake,
  reveal,
  type Point,
  type UV,
} from '../regional/selwynStone'
import type { BuildingDetail } from './types'

// St John's College Library. Edward Cullinan's wings of 1994 run through the
// south half of the west range of Chapel Court, which F. C. Penrose built in
// 1885. A gabled bay with glazed corners stands over an open porch, a round
// stair turret ends the range and a glass lantern lights the crossing.
// Heights were measured from photographs and checked against the 2022 survey.
// https://www.geograph.org.uk/photo/2731248
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_01.JPG
// https://c20society.org.uk/?p=34386

const pale = 'plaster:#d9d3c6',
  roller = 'metal:#b4babd',
  cap = 'enamel:#191b1d',
  clear = 'glass:#64808d',
  soffit = 'plaster:#a79f92'
// Ridge line and slope of the long roof.
const ridge = { v: -5, y: 15.8 },
  eave = { v: -1.75, y: 12.62 },
  back = { v: garden.back, y: 11.85 }
// The four storeys of the Cullinan bay.
const band = { low: 4.41, cill: 5.45, floor: 5.73, mid: 8.7, next: 8.95, top: 10.95, deck: 11.17, rail: 11.66 }
const gable = { half: 2.72, shoulder: 13.38, apex: 16 }

// ---- Penrose's range ----

const arch = (x: number, joined?: number): Bay => ({ x, kind: 'arch', lights: 3, sill: 2.4, head: 4.3, joined })
const low = (x: number): Bay => ({ x, kind: 'plain', lights: 3, sill: 0.82, head: 1.86 })
function penroseFront(k: Kit, foot: number) {
  courtWall(k, 0, 9.98, foot, [
    arch(2.24, 1),
    ...[4.52, 6.8].map((x) => arch(x, 2)),
    arch(9.1, -1),
    ...[4.52, 6.8, 9.1].map(low),
    ...upper(2.2, 3),
    ...upper(5.65, 1),
    ...upper(8.5, 1),
  ])
  courtWall(
    k,
    15.84,
    26.39,
    foot,
    [
      arch(17.3, 1),
      ...[19.66, 22.03].map((x) => arch(x, 2)),
      arch(24.4, -1),
      ...[19.66, 22.03, 24.4].map(low),
      ...upper(17.7, 1),
      ...upper(20.75, 1),
      ...upper(24.42, 3),
    ],
    17.3
  )
  // The small door below the last arch has a plain boarded leaf and a sign too small to read.
  block(k, 16.8, 17.8, -0.17, -0.12, 0.06, 1.98, oak)
  for (const x of [17.05, 17.3, 17.55]) panel(k, x - 0.008, x + 0.008, 0.08, 1.96, -0.117, '#5c3a24')
  panel(k, 17.2, 17.38, 1.42, 1.54, -0.115, '#ddd8cc')
  downpipe(k, 0.42, 0.45, 11.0)
  downpipe(k, 26.13, 0.45, 8.0)
  // South end of the range, above and beside the stair turret.
  south(k, 0, () => {
    const top: Vec2[] = [
      [back.v, 12],
      [ridge.v, 16.05],
      [-0.55, 12],
      [0, 12],
    ]
    pierced(k, back.v, 0, foot, top, penroseBrick)
    for (const s of both)
      rake(k, s > 0 ? -0.5 : back.v, 12.1, ridge.v + s * 0.55, 15.95, 0.2, -0.2, 0.46, dressing)
    block(k, -0.36, 0.06, -0.45, 0.02, 11.7, parapet + 0.02, dressing)
  })
}

function chimney(k: Kit) {
  const u = 0.42,
    v = ridge.v
  block(k, u - 0.5, u + 0.5, v - 0.85, v + 0.85, 14.4, 15.6, dressing)
  splay(k, [u - 0.46, u + 0.46, v - 0.62, v + 0.62], 0.1, 15.6, 15.95, dressing)
  block(k, u - 0.46, u + 0.46, v - 0.62, v + 0.62, 15.6, 16.5, dressing)
  block(k, u - 0.5, u + 0.5, v - 0.66, v + 0.66, 16.42, 16.54, dressing)
  const shaft = penroseBrick
  block(k, u - 0.42, u + 0.42, v - 0.42, v + 0.42, 16.5, 18.25, shaft)
  for (const [y, h, d] of [
    [18.2, 0.12, 0.47],
    [18.32, 0.12, 0.53],
    [18.44, 0.14, 0.59],
    [18.58, 0.36, 0.63],
  ])
    block(k, u - d, u + d, v - d, v + d, y, y + h, shaft)
  splay(k, [u - 0.36, u + 0.36, v - 0.36, v + 0.36], 0.27, 18.94, 19.24, shaft)
  block(k, u - 0.36, u + 0.36, v - 0.36, v + 0.36, 19.2, 19.28, aged)
}

function longRoof(k: Kit) {
  const l = 0.38,
    r = 26.42
  const slope = (v: number, y: number, tint = penroseTile, from = l, to = r) => {
    const front = v > ridge.v
    const [a, b] = front ? [from, to] : [to, from]
    pitch(k, [a, y, v], [b, y, v], [b, ridge.y, ridge.v], [a, ridge.y, ridge.v], tint)
  }
  slope(eave.v, eave.y)
  slope(back.v, back.y)
  // Dark edge of the raised eaves on small brackets over a strip of glass.
  for (const [a, b] of [
    [l, 9.98],
    [15.84, r],
  ]) {
    block(k, a, b, eave.v - 0.1, eave.v + 0.02, eave.y - 0.13, eave.y - 0.02, steel)
    quad(k, [b, eave.y - 0.13, eave.v], [a, eave.y - 0.13, eave.v], [a, 12.5, -2.15], [b, 12.5, -2.15], soffit)
    panel(k, a, b, 11.5, 12.52, -2.1, 'glass:#a8b6b4')
    const n = Math.round((b - a) / 1.17)
    for (let i = 0; i <= n; i++) {
      const u = a + ((b - a) * i) / n
      k.box(u, 12.0, -2.06, 0.07, 1.02, 0.09, steel)
      k.box(u, 12.47, -1.85, 0.05, 0.09, 0.5, steel, 0.12)
    }
    quad(k, [a, 11.55, -0.36], [b, 11.55, -0.36], [b, 11.62, -2.1], [a, 11.62, -2.1], lead)
  }
  k.box((l + r) / 2, ridge.y + 0.03, ridge.v, r - l, 0.1, 0.2, 'slate:#bfa796')
  // The roof runs on over the turret as a short pitch above dark louvres.
  for (const s of both) {
    const v = ridge.v + s * 0.95,
      y = 14.92
    const [a, b] = s > 0 ? [turret.u, 0] : [0, turret.u]
    pitch(k, [a, y, v], [b, y, v], [b, ridge.y, ridge.v], [a, ridge.y, ridge.v], penroseTile)
    k.box(turret.u / 2, y - 0.03, v, -turret.u, 0.08, 0.06, steel)
    k.box(turret.u / 2, 13.9, v - s * 0.22, -turret.u, 1.95, 0.05, 'matte:#2b2320')
    for (let i = 0; i < 7; i++)
      k.box(turret.u / 2, 13.25 + i * 0.24, v - s * 0.12, -turret.u, 0.05, 0.2, 'matte:#7a5a41', s * 0.55)
  }
  k.box(turret.u / 2, ridge.y + 0.03, ridge.v, -turret.u, 0.1, 0.2, 'slate:#bfa796')
}

// ---- Round stair turrets ----

/** A round wall in flat bricks, narrow enough for its edge to look curved. */
function drum(k: Kit, u: number, v: number, r: number, lowY: number, highY: number, tint: string, n = 28) {
  prism(k, n, u, v, lowY, highY, r, r, tint)
}
function hoop(
  k: Kit,
  u: number,
  v: number,
  r: number,
  y: number,
  h: number,
  out: number,
  tint: string,
  n = 28
) {
  prism(k, n, u, v, y, y + h * 0.6, r + out, r + out, tint)
  prism(k, n, u, v, y + h * 0.6, y + h, r + out, r, tint)
  prism(k, n, u, v, y, y + 0.001, r, r + out, tint)
}
/** A tiled cone. Its tip can stand to one side of the drum below it. */
function cone(
  k: Kit,
  [u, v]: Vec2,
  r: number,
  y: number,
  tip: Point,
  from: number,
  to: number,
  n: number,
  tint: string
) {
  const at = (i: number): Point => {
    const t = from + ((to - from) * i) / n
    return [u + r * Math.sin(t), y, v + r * Math.cos(t)]
  }
  for (let i = 0; i < n; i++) {
    const a = at(i),
      b = at(i + 1),
      w = Math.hypot(b[0] - a[0], b[2] - a[2]),
      m: Point = [(a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2],
      l = Math.hypot(tip[0] - m[0], tip[1] - y, tip[2] - m[2])
    const uv: UV[] = [
      [i * w, 0],
      [(i + 1) * w, 0],
      [(i + 0.5) * w, l],
    ]
    k.tri(a, b, tip, tint, [uv[0], uv[1], uv[2]])
    // Underside of the eaves, seen from the court.
    const inner = (p: Point): Point => [u + (p[0] - u) * 0.8, y + 0.1, v + (p[2] - v) * 0.8]
    quad(k, b, a, inner(a), inner(b), soffit)
  }
}

/** Curved glass between posts below a round roof. */
function glazedRing(k: Kit, u: number, v: number, r: number, y: number, Y: number, from: number, to: number) {
  const n = Math.round((to - from) / 0.44)
  for (let i = 0; i < n; i++) {
    const t = from + ((i + 0.5) * (to - from)) / n,
      half = r * Math.tan((to - from) / n / 2)
    k.at(u, 0, v, t, () => {
      panel(k, -half, half, y, Y, r, i % 3 ? clear : 'glass:#8ba0a4')
      k.box(-half, (y + Y) / 2, r, 0.05, Y - y, 0.07, i % 2 ? steel : 'matte:#8a6a4c')
    })
  }
}

function courtTurret(k: Kit, foot: number) {
  const { u, v, base, shaft } = turret
  const top = 11.53
  prism(k, 8, u, v, foot, 5.36, base, base, libraryBrick)
  hoop(k, u, v, base, 2.08, 0.11, 0.05, dressing, 8)
  prism(k, 8, u, v, 5.36, 5.44, base + 0.07, base + 0.07, dressing)
  prism(k, 8, u, v, 5.44, 5.6, base + 0.07, shaft, dressing, true)
  drum(k, u, v, shaft, 5.5, top, libraryBrick)
  hoop(k, u, v, shaft, 8.42, 0.2, 0.06, dressing)
  hoop(k, u, v, shaft, 10.68, 0.14, 0.05, dressing)
  hoop(k, u, v, shaft, top, 0.26, 0.09, dressing)
  // Flat floor behind the glass, in case the walker looks down from a map view.
  prism(k, 28, u, v, 11.78, 11.79, shaft, 0.01, pale)
  glazedRing(k, u, v, shaft - 0.05, 11.76, 12.82, -Math.PI, Math.PI)
  cone(k, [u, v], 2.52, 12.78, [u, ridge.y + 0.04, ridge.v], -Math.PI, Math.PI, 28, penroseTile)
  k.cyl(u, ridge.y + 0.12, ridge.v, 0.02, 0.17, 0.22, lead, 8)
  k.rod(u, ridge.y + 0.2, ridge.v, u, ridge.y + 0.62, ridge.v, 0.02, lead, 6)
  // Square vents left in the brickwork.
  for (const [t, y] of [
    [0.62, 9.86],
    [-0.3, 7.95],
    [0.6, 7.1],
    [-0.45, 5.95],
    [0.72, 4.35],
    [-0.4, 1.9],
  ])
    k.at(u, 0, v, t, () => {
      const r = y < 5.4 ? base * (1 / Math.cos(t - Math.round((t * 4) / Math.PI) * (Math.PI / 4))) : shaft
      k.box(0, y, r - 0.02, 0.17, 0.15, 0.06, '#3a2a24')
    })
  eachSide(k, 8, u, v, base, (i) => {
    if (i !== 1) return
    k.box(0, 1.06, -0.02, 0.9, 2.12, 0.07, oak)
    for (const x of [-0.28, -0.09, 0.1, 0.29]) k.box(x, 1.06, 0.014, 0.018, 2.06, 0.012, '#5c3a24')
    k.box(0, 2.13, 0.01, 1.02, 0.06, 0.09, steel)
    k.box(0.34, 1.04, 0.03, 0.03, 0.22, 0.05, roller)
  })
  // Glass from the ground to the eaves divides the turret from the old range.
  const v0 = -2.35
  for (let i = 0; i < 6; i++) {
    const y = [0.04, 2.13, 5.42, 8.3, 9.6, 10.9, 12.5]
    panel(k, u + shaft - 0.15, 0, y[i], y[i + 1], v0, i > 2 ? 'glass:#b9cbd0' : 'glass:#6f838b')
    k.box(-0.25, y[i + 1], v0 + 0.03, 0.62, 0.09, 0.09, steel)
  }
  for (const x of [-0.42, -0.04]) k.box(x, 6.3, v0 + 0.03, 0.06, 12.5, 0.08, steel)
}

/** Lower link to Second Court with a second round turret in the garden. */
function southLink(k: Kit, foot: number) {
  const top = 8.2
  k.at(0, 0, -3.4, 0, () => panel(k, -5.76, -0.5, foot, top, 0, libraryBrick))
  westward(k, garden.wall, () => {
    panel(k, 0, 5.76, foot, top, 0, libraryBrick)
    course(k, 0, 5.76, 5.5, ketton)
    block(k, 0, 5.76, -0.3, 0.06, top - 0.12, top, ketton)
  })
  k.box(-2.88, top - 0.14, -7.5, 5.72, 0.08, 8.16, lead)
  k.box(-2.88, top - 0.06, -3.5, 5.76, 0.14, 0.3, ketton)
  northward(k, 0, () => panel(k, -back.v, -garden.wall, foot, top, 0, libraryBrick))
  const { u, v, r } = gardenTurret
  prism(k, 8, u, v, foot, 5.36, r, r, libraryBrick)
  prism(k, 8, u, v, 5.36, 5.6, r + 0.07, 1.95, ketton, true)
  drum(k, u, v, 1.95, 5.5, top - 0.1, libraryBrick)
  hoop(k, u, v, 1.95, top - 0.2, 0.22, 0.08, ketton)
  prism(k, 28, u, v, top - 0.06, top - 0.05, 1.96, 0.01, lead)
}

// ---- Cullinan's bay ----

const spread = (a: number, b: number, s: number): Vec2 => (s < 0 ? [axis - b, axis - a] : [axis + a, axis + b])

/** Pale stone post with splayed ends and a steel collar at the rail. */
function post(k: Kit, u: number, v: number, low: number, high: number, collar: number) {
  k.cyl(u, (low + high) / 2, v, 0.105, 0.105, high - low, ketton, 12)
  k.cyl(u, low + 0.07, v, 0.105, 0.15, 0.14, ketton, 12)
  k.cyl(u, high - 0.07, v, 0.15, 0.105, 0.14, ketton, 12)
  k.cyl(u, collar, v, 0.125, 0.125, 0.05, roller, 12)
  k.cyl(u, collar + 0.13, v, 0.12, 0.12, 0.025, '#8b8f90', 12)
}

/** Small square cells of pale metal across half of each window. */
function lattice(k: Kit, l: number, r: number, low: number, high: number, z: number) {
  const nx = 6,
    ny = Math.round((high - low) / 0.112)
  panel(k, l, r, low, high, z - 0.05, 'glass:#2f3a42')
  for (let i = 0; i <= nx; i++)
    k.box(l + ((r - l) * i) / nx, (low + high) / 2, z, 0.022, high - low, 0.07, roller)
  for (let i = 0; i <= ny; i++) k.box((l + r) / 2, low + ((high - low) * i) / ny, z, r - l, 0.028, 0.08, roller)
}

const storeys = [
  { low: band.floor, high: band.mid, collar: 7.31, grid: [7.42, 8.56] },
  { low: band.next, high: band.top, collar: 10.3, grid: [10.38, 10.86] },
]

/** One face of a glazed corner. X runs along it with the posts on z = 0 and the glass behind. */
function glazedFace(k: Kit, posts: number[], l: number, r: number) {
  for (const { low, high, collar, grid } of storeys) {
    const glass = -0.36
    for (const x of posts) post(k, x, -0.06, low, high, collar)
    panel(k, l, r, low, high, glass, pane)
    for (const x of [l, r, ...posts]) k.box(x, (low + high) / 2, glass + 0.03, 0.05, high - low, 0.07, steel)
    k.box((l + r) / 2, low + 0.05, glass + 0.03, r - l, 0.1, 0.08, steel)
    k.box((l + r) / 2, collar, glass + 0.03, r - l, 0.07, 0.07, steel)
    posts.slice(1).forEach((x, i) => lattice(k, posts[i] + 0.13, x - 0.13, grid[0], grid[1], -0.1))
    for (const y of [collar - 0.02, collar + 0.05]) k.rod(l - 0.1, y, 0.08, r + 0.1, y, 0.08, 0.018, roller, 6)
  }
}
/** Low stone posts and a rail along the edge of the flat roof. */
function roofRail(k: Kit, posts: number[], l: number, r: number) {
  for (const x of posts)
    k.cyl(x, (band.deck + band.rail) / 2, -0.06, 0.1, 0.1, band.rail - band.deck, ketton, 12)
  k.box((l + r) / 2, band.rail + 0.06, -0.08, r - l, 0.12, 0.34, ketton)
  k.box((l + r) / 2, band.rail + 0.15, -0.1, r - l - 0.06, 0.08, 0.26, ketton)
}

function pierOf(k: Kit, plan: number[], foot: number, high: number, cill = false) {
  const [u, U, v, V] = plan
  const out = 0.11
  block(k, u - out, U + out, v, V + out, foot, 0.42, libraryBrick)
  splay(k, plan, out, 0.42, 0.55, ketton)
  if (!cill) block(k, u, U, v, V, 0.42, high, libraryBrick)
  block(k, u - 0.04, U + 0.04, v - 0.04, V + 0.04, 2.24, 2.33, ketton)
}

function openPorch(k: Kit, foot: number) {
  const { front, half, notch, corner, pair, slot, deep, screen } = porch
  const inner = front - deep,
    lintel = { outer: 4.13, middle: 3.83 }
  for (const s of both) {
    // The outer corner is cut out of the pier, so that it turns with two arrises.
    pierOf(k, [...spread(corner, notch, s), inner, front], foot, band.cill)
    const side = spread(notch, half, s)
    block(k, side[0] - 0.11, side[1] + 0.11, inner, front - 0.39, foot, 0.3, libraryBrick)
    splay(k, [...side, inner, front - 0.5], 0.11, 0.3, 0.42, ketton)
    block(k, ...side, inner, front - 0.5, 0.3, band.cill, libraryBrick)
    block(k, side[0] - 0.04, side[1] + 0.04, inner, front - 0.46, 2.24, 2.33, ketton)
    // Two posts share a base with a narrow slot between them.
    pierOf(k, [...spread(...pair, s), inner, front], foot, band.cill, true)
    block(k, ...spread(...pair, s), inner, front - 0.02, 0.42, 0.88, libraryBrick)
    const ledgeOf = spread(slot[0] - 0.06, slot[1] + 0.06, s)
    block(k, ...ledgeOf, inner + 0.2, front + 0.05, 0.88, 0.96, ketton)
    for (const [a, b] of [
      [pair[0], slot[0]],
      [slot[1], pair[1]],
    ])
      block(k, ...spread(a, b, s), inner, front, 0.88, band.cill, libraryBrick)
    // Wall below the second glazed corner.
    pierOf(k, [...spread(4.15, half, s), 1.95, 4.83], foot, band.cill)
    // Stone beams, a little lower over the middle. They stand 2 to 3 cm proud of the brick on every side.
    const beam = (a: number, b: number, v: number, V: number, y: number) =>
      block(k, ...spread(a, b, s), v, V, y, band.low, ketton)
    beam(corner - 0.02, notch + 0.02, inner - 0.02, front + 0.03, lintel.middle)
    beam(notch, half + 0.03, inner - 0.02, front - 0.47, lintel.middle)
    beam(pair[1], corner, inner - 0.02, front + 0.028, lintel.outer)
    beam(0, pair[1] + 0.02, inner - 0.02, front + 0.03, lintel.middle)
    beam(corner, half + 0.028, 4.83, inner, lintel.outer)
    beam(4.13, half + 0.03, 1.93, 4.85, lintel.middle)
    // Brickwork above them. The middle stands a brick's depth behind the sides.
    const bricks = (a: number, b: number, v: number, V: number) =>
      block(k, ...spread(a, b, s), v, V, band.low, band.cill, libraryBrick)
    bricks(slot[1] - 0.04, notch, inner, front)
    bricks(0, slot[1] - 0.04, inner, front - 0.07)
    bricks(notch, half, porch.back, front - 0.5)
    panel(k, ...spread(slot[1] - 0.06, slot[1] - 0.03, s), band.low, band.cill, front + 0.002, '#5a3d33')
  }
  // Ceiling, and the link to the old range with its large sliding door.
  k.box(axis, 4.2, (screen + front) / 2 - 0.3, 2 * corner, 0.1, front - screen - 0.6, soffit)
  k.box(axis, 4.36, 4.9, 2 * half, 0.1, 5.6, soffit)
  const l = 9.98,
    r = 15.84
  block(k, l, r, screen - 0.12, screen - 0.04, foot, 4.2, 'glass:#1f262b')
  for (const y of [0.12, 2.42, 3.05, 4.08])
    block(k, l, r, screen - 0.06, screen + 0.04, y - 0.06, y + 0.06, steel)
  for (const x of [l + 0.06, 11.05, 12.02, 14.2, 15.1, r - 0.06]) k.box(x, 2.05, screen, 0.1, 4.1, 0.12, steel)
  for (let i = 0; i < 5; i++) k.box(l + 0.7 + i * 1.12, 3.57, screen - 0.01, 0.98, 0.78, 0.05, oak)
  k.box(axis, 1.12, screen + 0.07, 1.68, 2.16, 0.07, oak)
  for (let i = 0; i <= 4; i++) k.box(axis, 0.06 + i * 0.53, screen + 0.112, 1.68, 0.022, 0.014, '#613c22')
  for (const s of both) {
    k.box(axis + s * 0.93, 1.16, screen + 0.06, 0.16, 2.32, 0.1, steel)
    k.box(axis + s * 0.92, 2.94, 2.4, 0.2, 0.07, 0.2, steel)
    k.box(axis + s * 0.92, 2.9, 2.4, 0.13, 0.02, 0.13, 'light:#dff3ea')
  }
  k.box(axis, 2.27, screen + 0.07, 2.0, 0.1, 0.12, steel)
  const [inside, outside] = porch.cheek
  for (const s of both) {
    k.at(axis + s * inside, 0, 0, (s * Math.PI) / 2, () =>
      panel(k, s > 0 ? -porch.back : 0, s > 0 ? 0 : porch.back, foot, 12.55, 0, libraryBrick)
    )
    // Below the ceiling both faces show.
    block(k, ...spread(inside + 0.01, outside, s), 0, porch.back, foot, 4.2, libraryBrick)
  }
}

function glazedStoreys(k: Kit) {
  const { front, half, back: rear } = porch
  const outer = [axis - half, axis + half, rear, front]
  ledge(k, outer, 0.14, band.cill, band.floor)
  for (const s of both) {
    const corner = [...spread(1.32, half, s), rear, front]
    ledge(k, corner, 0.12, band.mid, band.next)
    // Brick piers between the glass and the middle panel stand in three planes.
    for (const { low: y, high } of storeys) {
      for (const [a, b, d] of [
        [2.19, 2.72, 0],
        [1.78, 2.19, 0.08],
        [1.32, 1.78, 0.05],
      ])
        block(k, ...spread(a, b, s), front - 0.7, front - d, y, high + 0.02, libraryBrick)
      block(k, ...spread(1.32, 2.74, s), front - 0.7, front + 0.02, y - 0.01, y + 0.14, ketton)
      // Brick on the return between the two glazed corners, and behind them.
      block(k, ...spread(half - 0.6, half, s), 4.24, 5.4, y, high + 0.02, libraryBrick)
      block(k, ...spread(2.72, half, s), rear, rear + 0.24, y, high + 0.02, libraryBrick)
    }
    const slot = spread(1.13, 1.32, s)
    panel(k, slot[0], slot[1], band.floor, band.deck, front - 0.4, 'glass:#1d2328')
    // Front of the glazed corner, then its return and the second one behind.
    const xs = [3.02, 3.8, 4.55]
    const line = (list: number[]) => (s < 0 ? list.map((x) => axis - x).reverse() : list.map((x) => axis + x))
    k.at(0, 0, front, 0, () => {
      glazedFace(k, line(xs), ...spread(2.72, half - 0.36, s))
      roofRail(k, line(xs), ...spread(2.7, 4.72, s))
    })
    const returns = [
      [7.5, 6.57, 5.65],
      [4.05, 3.19, 2.33],
    ]
    k.at(axis + s * half, 0, 0, (s * Math.PI) / 2, () => {
      const turn = (list: number[]) => (s > 0 ? list.map((v) => -v) : [...list].reverse())
      const [a, b] = returns.map(turn)
      const ends = (p: number, q: number): Vec2 => (s > 0 ? [-q, -p] : [p, q])
      glazedFace(k, a, ...ends(5.4, front - 0.36))
      glazedFace(k, b, ...ends(rear + 0.1, 4.24))
      roofRail(k, [...a, ...b], ...ends(rear, 7.68))
    })
    // Stone caps end the rails at the corner.
    for (const [u, v] of [
      [4.55, front - 0.07],
      [half - 0.07, 7.5],
    ])
      k.cyl(axis + s * u, band.rail + 0.25, v, 0.02, 0.17, 0.14, ketton, 4, 0, Math.PI / 4)
    // Dark tubes stand at the open corner behind the posts.
    for (const [u, v] of [
      [half - 0.36, front - 0.36],
      [half - 0.36, front - 0.12],
      [half - 0.12, front - 0.36],
    ])
      k.cyl(axis + s * u, (band.floor + band.top) / 2, v, 0.05, 0.05, band.top - band.floor, steel, 8)
    // Raised lead roof set back from the rail.
    const raised = spread(2.72, 4.35, s)
    block(k, ...raised, 2.6, 6.9, band.deck, 11.8, 'glass:#3b474e')
    block(k, raised[0] - 0.06, raised[1] + 0.06, 2.5, 7.0, 11.8, 11.92, lead)
  }
  block(k, axis - 1.13, axis + 1.13, front - 0.7, front - 0.05, band.floor, band.deck, libraryBrick)
  block(k, axis - 1.13, axis + 1.13, front - 0.7, front - 0.03, band.floor - 0.01, band.floor + 0.14, ketton)
  ledge(k, outer, 0.14, band.top, band.deck)
}

/** A flat ring of stone or of bricks on edge, with its joints pointing at the middle. */
function ring(k: Kit, x: number, y: number, r: number, R: number, z: number, tint: string, n = 20) {
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => Math.PI - (Math.PI * j) / n)
    const at = (t: number, d: number): Point => [x + d * Math.cos(t), y + d * Math.sin(t), z]
    const s = (Math.PI * (r + R)) / 2 / n
    quad(k, at(a, r), at(b, r), at(b, R), at(a, R), tint, [
      [0, i * s],
      [0, (i + 1) * s],
      [R - r, (i + 1) * s],
      [R - r, i * s],
    ])
  }
}

function gableWall(k: Kit) {
  const z = porch.front,
    { half, shoulder, apex } = gable,
    spring = 11.74
  const l = axis - half,
    r = axis + half
  const top: Vec2[] = [
    [l, shoulder],
    [axis, apex - 0.1],
    [r, shoulder],
  ]
  const hole = light(axis, 2.74, band.deck, spring, 1.37, 0)
  pierced(k, l, r, band.deck, top, libraryBrick, [hole], z)
  const glass = light(axis, 2.2, spring, spring, 1.1, 0.5, ketton)
  ring(k, axis, spring, 1.37, 1.79, z + 0.004, 'stock:#cf927d')
  ring(k, axis, spring, 1.1, 1.38, z + 0.035, ketton)
  reveal(k, glass, undefined, z + 0.035, false)
  fill(k, light(axis, 2.72, band.deck, spring, 0), z - 0.48, 'glass:#28333a')
  fill(k, glass, z - 0.46, 'glass:#28333a')
  for (const s of both) {
    block(k, ...spread(1.36, 1.8, s), z - 0.5, z + 0.03, band.deck, 11.62, ketton)
    // The stone rail of the glazed corners runs on into the window.
    block(k, ...spread(1.08, half + 0.02, s), z - 0.5, z + 0.05, 11.62, 11.76, ketton)
    block(k, ...spread(1.08, half + 0.02, s), z - 0.5, z + 0.025, 11.76, 11.88, ketton)
    // Kneelers and coping.
    block(k, ...spread(half - 0.5, half + 0.06, s), z - 0.5, z + 0.06, shoulder - 0.02, shoulder + 0.15, ketton)
    rake(k, axis + s * (half - 0.32), shoulder + 0.2, axis, apex, 0.2, z - 0.22, 0.56, ketton)
    // Flank of the gable, then glass below the eaves of the cross roof.
    k.at(axis + s * half, 0, 0, (s * Math.PI) / 2, () => {
      const span = (a: number, b: number): Vec2 => (s > 0 ? [-b, -a] : [a, b])
      panel(k, ...span(z - 0.75, z), band.deck, shoulder, 0, libraryBrick)
      panel(k, ...span(0, z - 0.7), band.deck, 12.7, -0.04, 'glass:#46555c')
      for (let v = 0.2; v < 7.4; v += 0.9) {
        const [a] = span(v, v)
        k.box(a, 12.1, 0, 0.06, 1.3, 0.09, steel)
      }
    })
  }
  k.box(axis, apex + 0.02, z - 0.22, 0.3, 0.2, 0.58, ketton)
  // Back of the gable above the tiles.
  westward(k, z - 0.45, () => {
    pierced(
      k,
      -r,
      -l,
      12.5,
      [
        [-r, shoulder],
        [-axis, apex - 0.1],
        [-l, shoulder],
      ],
      libraryBrick
    )
  })
}

const apse = { v: -17.55, r: 2.72 }
function crossRoof(k: Kit) {
  const y = 12.55,
    top = 15.72,
    wide = 2.92,
    front = porch.front - 0.45
  for (const s of both) {
    const u = axis + s * wide
    const [a, b] = s < 0 ? [apse.v, front] : [front, apse.v]
    pitch(k, [u, y, a], [u, y, b], [axis, top, b], [axis, top, a], penroseTile)
    k.box(u - s * 0.02, y - 0.03, (front + apse.v) / 2, 0.08, 0.1, front - apse.v, steel)
  }
  k.box(axis, top + 0.03, (front + apse.v) / 2, 0.2, 0.1, front - apse.v, 'slate:#bfa796')
  cone(k, [axis, apse.v], wide, y, [axis, top, apse.v], Math.PI / 2, 1.5 * Math.PI, 14, penroseTile)
}

/** Glass drum over four round windows, under a stepped black cone with a spike. */
function lantern(k: Kit) {
  const v = ridge.v,
    r = 1.45,
    spring = 16.05
  const rib = 'metal:#9aa3a8'
  k.box(axis, 15.2, v, 3.2, 1.75, 3.2, lead)
  for (let i = 0; i < 4; i++)
    k.at(axis, 0, v, (i * Math.PI) / 2, () => {
      const front = 1.62
      fill(k, light(0, 2 * r, spring - 0.3, spring, r), front - 0.06, 'glass:#9db2ba')
      ring(k, 0, spring, r - 0.05, r + 0.13, front, rib, 18)
      for (const [d, w] of [
        [r + 0.04, 0.18],
        [0.72, 0.06],
      ])
        for (let j = 0; j < 14; j++) {
          const t = ((j + 0.5) * Math.PI) / 14
          k.box(
            d * Math.cos(t),
            spring + d * Math.sin(t),
            front - 0.05,
            w,
            (d * Math.PI) / 13,
            0.12,
            rib,
            0,
            0,
            t
          )
        }
      for (const t of [0.25, 0.5, 0.75])
        k.rod(
          0.72 * Math.cos(t * Math.PI),
          spring + 0.72 * Math.sin(t * Math.PI),
          front - 0.03,
          r * Math.cos(t * Math.PI),
          spring + r * Math.sin(t * Math.PI),
          front - 0.03,
          0.025,
          rib,
          6
        )
      k.box(0, spring - 0.15, front - 0.02, 2 * r + 0.3, 0.1, 0.1, rib)
      // Half barrel from this window to the middle.
      for (let j = 0; j < 12; j++) {
        const [a, b] = [j, j + 1].map((n) => (n * Math.PI) / 12)
        const at = (t: number, z: number): Point => [r * Math.cos(t), spring + r * Math.sin(t), z]
        quad(k, at(a, front), at(a, 0), at(b, 0), at(b, front), j % 6 === 5 ? rib : 'glass:#90a7b0')
      }
    })
  const low = spring + r - 0.08,
    high = 19.15
  k.cyl(axis, low + 0.05, v, 1.5, 1.56, 0.14, rib, 28)
  k.cyl(axis, (low + high) / 2, v, 1.4, 1.4, high - low, 'plateGlass:#cfe2ea', 28)
  for (let i = 0; i < 12; i++) {
    const t = (i * Math.PI) / 6
    k.cyl(
      axis + 1.34 * Math.cos(t),
      (low + high) / 2,
      v + 1.34 * Math.sin(t),
      0.025,
      0.025,
      high - low,
      '#e6e8e6',
      6
    )
  }
  k.cyl(axis, (low + high) / 2, v, 0.09, 0.09, high - low, '#e6e8e6', 10)
  // Nine dark rings step inwards along a hollow curve.
  const rings = 10
  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1),
      R = 0.4 + 1.62 * (1 - t) ** 1.45,
      y = high + 0.06 + t * 3.2
    k.cyl(axis, y, v, R - 0.05, R, 0.09, cap, 28)
    if (i < rings - 1) {
      const next = 0.4 + 1.62 * (1 - (i + 1) / (rings - 1)) ** 1.45
      k.cyl(axis, y + 0.18, v, next * 0.86, R * 0.84, 0.29, cap, 20)
    }
  }
  k.cyl(axis, high + 0.02, v, 1.96, 1.42, 0.1, cap, 28)
  const tip = high + 3.3
  k.cyl(axis, tip + 0.28, v, 0.13, 0.13, 0.56, '#dfe2e0', 12)
  k.cyl(axis, tip + 0.55, v, 0.33, 0.42, 0.08, cap, 20)
  k.cyl(axis, tip + 0.85, v, 0.07, 0.11, 0.54, '#dfe2e0', 10)
  k.cyl(axis, tip + 1.14, v, 0.2, 0.27, 0.07, cap, 16)
  k.rod(axis, tip + 1.1, v, axis, tip + 2.5, v, 0.028, '#dfe2e0', 6)
}

// ---- Garden side. No photograph shows it close to, so the walls stay plain. ----

function slitWindow(k: Kit, x: number, w: number, low: number, high: number) {
  panel(k, x - w / 2, x + w / 2, low, high, -0.16, pane)
  k.box(x, low - 0.04, 0, w + 0.1, 0.1, 0.24, ketton)
  for (const s of both) k.box(x + s * (w / 2 - 0.03), (low + high) / 2, -0.12, 0.06, high - low, 0.08, steel)
  if (w > 1) k.box(x, (low + high) / 2, -0.12, 0.05, high - low, 0.08, steel)
  k.box(x, high - 0.4, -0.12, w, 0.05, 0.08, steel)
}

function gardenSide(k: Kit, foot: number) {
  // Upper wall of the old range.
  westward(k, back.v, () => {
    for (const [l, r] of [
      [0, 10.4],
      [15.8, 26.5],
    ]) {
      const n = Math.round((r - l) / 3.4)
      const bays = Array.from({ length: n }, (_, i): Bay[] => {
        const x = -(l + ((i + 0.5) * (r - l)) / n)
        return [
          { x, kind: 'plain', lights: 3, sill: 5.95, head: 7.4 },
          { x, kind: 'plain', lights: 3, sill: 9.06, head: 10.4 },
        ]
      }).flat()
      pierced(k, -r, -l, 5, 11.75, penroseBrick, bays.map(gap))
      for (const bay of bays) stoneWindow(k, bay)
      course(k, -r, -l, 8.75)
      block(k, -r + 0.01, -l - 0.01, 0.01, 0.12, 11.62, 11.78, steel)
    }
  })
  // Reading rooms built out along the garden.
  for (const [l, r, v] of [
    [0, 7.9, -10.95],
    [18.7, 26.5, -10.2],
  ]) {
    const top = 5.45
    westward(k, v, () => {
      const n = 3,
        holes = Array.from({ length: n }, (_, i) => {
          const x = -(l + ((i + 0.5) * (r - l)) / n)
          return [light(x, 1.7, 0.75, 2.45, 0, 0.18, ketton), light(x, 1.7, 3.05, 4.75, 0, 0.18, ketton)]
        }).flat()
      pierced(k, -r, -l, foot, top - 0.1, libraryBrick, holes)
      for (const h of holes) slitWindow(k, h.x, h.w, h.sill, h.spring)
      block(k, -r, -l, 0, 0.09, foot, 0.42, libraryBrick)
      course(k, -r, -l, 0.46, ketton, 0.1)
      course(k, -r, -l, 2.72, ketton)
      block(k, -r, -l, -0.3, 0.07, top - 0.12, top, ketton)
    })
    k.box((l + r) / 2, top - 0.16, (v + back.v) / 2, r - l - 0.04, 0.08, back.v - v - 0.04, lead)
  }
  northward(k, 26.5, () => panel(k, -back.v, 10.2, foot, 5.4, 0, libraryBrick))
  // The wing ends in two flat roofed corners beside the round end of the nave.
  const rear = -17,
    half = garden.wing,
    neck = 2.6,
    top = 11.9
  for (const s of both) {
    const [l, r] = spread(neck, half, s)
    const walls = (paint: (span: (a: number, b: number) => Vec2) => void) =>
      k.at(axis + s * half, 0, 0, (s * Math.PI) / 2, () => paint((a, b) => (s > 0 ? [-b, -a] : [a, b])))
    walls((span) => {
      const [p, q] = span(rear, -11.5),
        m = (p + q) / 2
      const holes = [0.9, 5.95, 9.15].flatMap((y, i) =>
        [-1.35, 1.35].map((d) => light(m + d, 1.5, y, [3.9, 8.25, 10.75][i], 0, 0.18, ketton))
      )
      pierced(k, p, q, foot, top - 0.1, libraryBrick, holes)
      for (const h of holes) slitWindow(k, h.x, h.w, h.sill, h.spring)
      for (const y of [5.5, 8.75, 11.2]) course(k, p, q, y, ketton)
      block(k, p, q, -0.3, 0.07, top - 0.12, top, ketton)
    })
    westward(k, rear, () => {
      const x = -(l + r) / 2
      const holes = [
        [0.9, 3.9],
        [5.95, 8.25],
        [9.15, 10.75],
      ].map(([a, b]) => light(x, 1.3, a, b, 0, 0.18, ketton))
      pierced(k, -r, -l, foot, top - 0.1, libraryBrick, holes)
      for (const h of holes) slitWindow(k, h.x, h.w, h.sill, h.spring)
      for (const y of [5.5, 8.75, 11.2]) course(k, -r, -l, y, ketton)
      block(k, -r, -l, -0.3, 0.07, top - 0.12, top, ketton)
    })
    // Front of the wing where it stands clear of the old range.
    k.at(0, 0, -11.5, 0, () => panel(k, l, r, 5, top - 0.1, 0, libraryBrick))
    k.box((l + r) / 2, top - 0.15, (rear - 11.5) / 2, r - l - 0.04, 0.08, -11.54 - rear, lead)
    // Low link between the wing and the range, and glass under the nave eaves.
    k.box(axis + s * 4, 5.35, -10.2, 2.7, 0.1, 2.7, lead)
    k.at(axis + s * neck, 0, 0, (s * Math.PI) / 2, () => {
      const [p, q] = s > 0 ? [-back.v, -apse.v] : [apse.v, back.v]
      panel(k, p, q, 5.3, 11.4, 0, libraryBrick)
      panel(k, p, q, 11.4, 12.7, 0, 'glass:#46555c')
      for (let i = 0; i <= 8; i++) k.box(p + ((q - p) * i) / 8, 12.05, 0.03, 0.06, 1.3, 0.08, steel)
      panel(
        k,
        s > 0 ? -apse.v - 0.6 : apse.v - 0.2,
        s > 0 ? -apse.v + 0.2 : apse.v + 0.6,
        foot,
        11.4,
        0,
        libraryBrick
      )
    })
    // Beside the wing low walls close the way to the back of the old range.
    if (s > 0)
      northward(k, axis + half - 0.02, () => panel(k, -back.v, -garden.wall, foot, 5.35, 0, libraryBrick))
    else south(k, axis - half + 0.02, () => panel(k, garden.wall, back.v, foot, 5.35, 0, libraryBrick))
  }
  // Half octagon below, half circle above, as on the stair turret.
  const half8 = (r: number, y: number, Y: number, tint: string, R = r) => {
    const d = 1 / Math.cos(Math.PI / 8)
    const corner = (i: number, q: number, h: number): Point => {
      const t = Math.PI / 2 + ((i + 0.5) * Math.PI) / 4
      return [axis + q * d * Math.sin(t), h, apse.v + q * d * Math.cos(t)]
    }
    for (let i = -1; i < 4; i++)
      quad(k, corner(i, r, y), corner(i + 1, r, y), corner(i + 1, R, Y), corner(i, R, Y), tint, [
        [0, y],
        [2 * r * Math.tan(Math.PI / 8), y],
        [2 * r * Math.tan(Math.PI / 8), Y],
        [0, Y],
      ])
  }
  half8(apse.r, foot, 5.36, libraryBrick)
  half8(apse.r + 0.07, 2.66, 2.76, ketton)
  half8(apse.r + 0.07, 5.36, 5.44, ketton)
  half8(apse.r + 0.07, 5.44, 5.62, ketton, apse.r - 0.25)
  const R = apse.r - 0.16
  drum(k, axis, apse.v, R, 5.5, 11.5, libraryBrick, 26)
  hoop(k, axis, apse.v, R, 8.65, 0.2, 0.06, ketton, 26)
  hoop(k, axis, apse.v, R, 11.4, 0.26, 0.08, ketton, 26)
  glazedRing(k, axis, apse.v, R - 0.05, 11.6, 12.62, Math.PI / 2, 1.5 * Math.PI)
  for (let i = 2; i <= 6; i++)
    k.at(axis, 0, apse.v, (i * Math.PI) / 4, () => {
      if (i === 2 || i === 6) return
      slitWindow(k, 0, 0.9, 0.9, 2.4)
      k.at(0, 0, apse.r + 0.17, 0, () => slitWindow(k, 0, 0.9, 0.9, 4.6))
      k.at(0, 0, R + 0.17, 0, () => slitWindow(k, 0, 0.6, 6.1, 8.2))
      k.at(0, 0, R + 0.17, 0, () => slitWindow(k, 0, 0.6, 9.3, 10.9))
    })
}

export default {
  id: 'w158913951',
  name: "St John's College Library",
  aliases: ["St John's College Library, Chapel Court", 'Working Library, St John’s College'],
  view: [-24.6, -503.2, -37.6, -505.6, 6],
  mass(k) {
    const foot = k.scope === 'building' ? -0.12 : -0.4
    k.at(west.x, 0, west.z, west.yaw, () => {
      penroseFront(k, foot)
      longRoof(k)
      chimney(k)
      courtTurret(k, foot)
      southLink(k, foot)
      openPorch(k, foot)
      glazedStoreys(k)
      gableWall(k)
      crossRoof(k)
      lantern(k)
      gardenSide(k, foot)
    })
    if (k.scope === 'district') paintCourt(k)
    return true
  },
} satisfies BuildingDetail
