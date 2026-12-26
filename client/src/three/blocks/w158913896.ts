import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { paveCloister } from '../regional/chapelCourtGround'
import { cloister, east, stepBase, stepFoot, walk } from '../regional/chapelCourtPlan'
import { block } from '../regional/chapelCourtStone'
import {
  archHole,
  headerBrick,
  lanternPipe,
  maufeBrick,
  maufeStone,
  pipe,
  plinthStone,
  roundArch,
  type RoundArch,
} from '../regional/maufe'
import { both, panel, pierced, quad, type Point } from '../regional/selwynStone'
import type { BuildingDetail } from './types'

// Cloister of about 1940 at the foot of the west front of the Chapel, St
// John's College. Five round stone arches stand in a low brick wall with a
// stone cornice, on a floor three steps above Chapel Court. The inside and
// the plain end beside Second Court are estimates.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_03.JPG
// https://www.cambridge2000.com/cambridge2000/html/0007/P7261868.html

const top = 3.85,
  ceiling = 3.35
const weathered = 'stone:#a89c84',
  sheet = 'matte:#6f7576',
  flag = 'flags:#cfc6b2'
const { long, arches, half, wall, back } = walk
const wing = { end: 27.9, out: 4.8 }

/** Stone cornice along the top of a wall, with a weathered upper edge. */
function cornice(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, top - 0.23, 0.04, w, 0.07, 0.1, weathered)
  k.box(x, top - 0.14, 0.05, w + 0.1, 0.12, 0.26, weathered)
  k.box(x, top - 0.04, 0, w + 0.06, 0.08, 0.4, weathered, 0.1)
}
function plinth(k: Kit, l: number, r: number, foot: number) {
  k.box((l + r) / 2, (foot + 0.36) / 2, 0.02, r - l, 0.36 - foot, 0.08, plinthStone)
}

/** Lamp in a small glazed box on a bracket. */
function lamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.09, 0.05, 0.06, 0.2, pipe)
  k.box(x, y + 0.02, 0.2, 0.17, 0.3, 0.17, 'light:#e9e6da')
  k.box(x, y + 0.19, 0.2, 0.21, 0.04, 0.21, pipe)
  k.box(x, y - 0.15, 0.2, 0.2, 0.04, 0.2, pipe)
  for (const s of both)
    for (const t of both) k.box(x + s * 0.085, y + 0.02, 0.2 + t * 0.085, 0.02, 0.32, 0.02, pipe)
}

function front(k: Kit, foot: number) {
  const list = arches.map(
    (x): RoundArch => ({ x, w: 2 * half, foot, spring: 1.42, face: 0.3, depth: wall, keystone: 0.2 })
  )
  pierced(k, 0, long, foot, top - 0.2, maufeBrick, list.map(archHole))
  for (const o of list) {
    roundArch(k, o)
    // Bricks on edge follow the stone.
    const r = half + 0.3 + 0.09,
      n = 26
    for (let i = 0; i < n; i++) {
      const t = (Math.PI * (i + 0.5)) / n
      if (Math.abs(t - Math.PI / 2) < 0.11) continue
      k.box(
        o.x + r * Math.cos(t),
        o.spring + r * Math.sin(t),
        0.004,
        0.17,
        (Math.PI * r) / n - 0.012,
        0.03,
        headerBrick,
        0,
        0,
        t
      )
    }
  }
  // The three middle arches share stone piers.
  for (const i of [1, 2]) {
    const l = arches[i] + half + 0.3,
      r = arches[i + 1] - half - 0.3
    block(k, l, r, -0.02, 0.03, foot, 1.42, maufeStone)
    block(k, l, r, -0.02, 0.08, foot, 0.42, plinthStone)
    block(k, l, r, 0, 0.09, 1.31, 1.385, maufeStone)
  }
  const spans: Vec2[] = [
    [0, arches[0]],
    [arches[0], arches[1]],
    [arches[3], arches[4]],
    [arches[4], long],
  ]
  for (const [a, b] of spans) plinth(k, a ? a + half + 0.33 : 0, b === long ? b : b - half - 0.33, foot)
  cornice(k, 0, long)
  lanternPipe(k, 1.02, 0.02, 2.86)
  lanternPipe(k, 23.55, 0.02, 2.86)
  lamp(k, (arches[0] + arches[1]) / 2, 2.05)
  lamp(k, (arches[3] + arches[4]) / 2, 2.05)
}

function inside(k: Kit) {
  // Back of the arcade.
  k.at(0, 0, -wall, Math.PI, () =>
    pierced(
      k,
      -long,
      0,
      0,
      ceiling,
      maufeBrick,
      arches.map((x) => archHole({ x: -x, w: 2 * half, foot: 0, spring: 1.42, face: 0, depth: 0 }))
    )
  )
  panel(k, 0, long, 0, ceiling, -back, maufeBrick)
  k.box(long / 2, 0.14, -back + 0.03, long, 0.28, 0.07, plinthStone)
  k.at(0.02, 0, 0, Math.PI / 2, () => panel(k, wall, back, 0, ceiling, 0, maufeBrick))
  k.at(long, 0, 0, -Math.PI / 2, () => panel(k, -back, -wall, 0, ceiling, 0, maufeBrick))
  quad(k, [0, ceiling, -back], [long, ceiling, -back], [long, ceiling, 0], [0, ceiling, 0], 'plaster:#c9c0ae')
  // Oak ribs across the plaster and a small lamp in every other bay.
  for (let i = 1; i < 11; i++) {
    const x = (i * long) / 11
    k.box(x, ceiling - 0.06, -(wall + back) / 2, 0.14, 0.14, back - wall, 'matte:#6b563f')
    if (i % 2) k.cyl(x + 1.13, ceiling - 0.06, -(wall + back) / 2, 0.14, 0.14, 0.1, 'light:#f1e4c4', 12)
  }
}

/** Low flat end beside Second Court. */
function southEnd(k: Kit, foot: number) {
  const face = (l: number, r: number) => {
    panel(k, l, r, foot, top - 0.2, 0, maufeBrick)
    plinth(k, l, r, foot)
    cornice(k, l, r)
  }
  // North side towards the court, then the west end.
  k.at(long, 0, 0, -Math.PI / 2, () => face(0, wing.out))
  k.at(0, 0, wing.out, 0, () => face(long, wing.end))
  k.at(wing.end, 0, 0, Math.PI / 2, () => panel(k, -wing.out, 7, foot, top - 0.1, 0, maufeBrick))
}

function roofs(k: Kit) {
  const lid = (l: number, r: number, v: number, V: number) =>
    quad(k, [l, top - 0.12, V], [r, top - 0.12, V], [r, top - 0.06, v], [l, top - 0.06, v], sheet, [
      [l, V],
      [r, V],
      [r, v],
      [l, v],
    ])
  lid(0, long, -6.25, -0.1)
  lid(long, wing.end, -7, wing.out - 0.1)
  // Rolls in the lead.
  for (let x = 1.2; x < long; x += 1.25) k.box(x, top - 0.07, -3.2, 0.05, 0.05, 6, sheet, 0.01)
}

/** Floor of the walk and the long steps in front of it, whose ends follow the ground. */
function floors(k: Kit, base: number) {
  const slab = (l: number, r: number, v: number, V: number, y: number) =>
    quad(k, [l, y, V], [r, y, V], [r, y, v], [l, y, v], flag, [
      [l, V],
      [r, V],
      [r, v],
      [l, v],
    ])
  // The nosings of the steps take the last 12 cm of every tread, 2 cm of it in front of the riser.
  const nose = 0.12
  slab(0, long, -back, 0, 0)
  const [from, to] = walk.steps,
    n = 12
  slab(from, to, 0, walk.first - nose, 0)
  const u = (i: number) => from + ((to - from) * i) / n
  const edge = 'stone:#b9ad95',
    riser = 'stone:#8d826d'
  for (let j = 0; j < 3; j++) {
    const v = walk.first + j * walk.tread
    // Height above the court at both ends of one length of step.
    const level = (i: number, part: number) => (stepBase(u(i)) - base) * part
    for (let i = 0; i < n; i++) {
      const at = (e: number, part: number, z: number): Point => [u(i + e), level(i + e, part), z]
      const upper = j / 3,
        lower = (j + 1) / 3
      // The nosing overhangs a shaded riser.
      quad(
        k,
        at(0, upper, v + 0.02),
        at(1, upper, v + 0.02),
        at(1, upper, v - nose),
        at(0, upper, v - nose),
        edge
      )
      const face = (h: number, d: number): Point[] =>
        [0, 1].map((e) => [u(i + e), level(i + e, upper) - h, v + d] as Point)
      const [a, b] = face(0, 0.02),
        [c, d] = face(0.05, 0.02)
      quad(k, c, d, b, a, edge)
      quad(k, at(0, lower, v), at(1, lower, v), [d[0], d[1], v], [c[0], c[1], v], riser)
      if (j < 2)
        quad(
          k,
          at(0, lower, v + walk.tread - nose),
          at(1, lower, v + walk.tread - nose),
          at(1, lower, v),
          at(0, lower, v),
          'stone:#c4b89f'
        )
    }
  }
  for (const s of both) {
    const x = s < 0 ? from : to
    k.box(x + s * 0.09, -0.24, stepFoot / 2, 0.18, 0.5, stepFoot, plinthStone)
  }
}

export default {
  id: 'w158913896',
  name: 'Chapel Court cloister',
  partOf: 'w158913951',
  view: [-26.5, -495, -14.6, -491.6, 2.2],
  mass(k) {
    // Heights are measured from the floor of the walk.
    const district = k.scope === 'district',
      lift = walk.floor - foundationLevel(cloister)
    if (district) paveCloister(k)
    k.at(east.x, district ? lift : 0.5, east.z, east.yaw, () => {
      const foot = -0.62
      front(k, foot)
      inside(k)
      southEnd(k, foot)
      roofs(k)
      floors(k, walk.floor)
    })
    return true
  },
} satisfies BuildingDetail
