import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { opening, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, panel, sheet, type Coat, type Point } from './homeFinish'
import { pointedArch } from './norfolkCorners'
import { churchAt, churchYaw } from './stMatthewsPlan'

// Brickwork of St Matthew's Church: pointed lights with red dressings, round
// windows, and bands and diamonds laid flat on the wall.

export const blue = '#5fb3d6',
  red = '#ad6048',
  gault = coat('gault:#9a8763'),
  redBrick = coat('brick:#b26a50'),
  plinth = coat('brick:#4a474a')

/** Paint in the frame of the church, turned about its middle. +Z then points out of that side. */
export function facing(k: Kit, site: Feature, turn: number, lift: number, paint: (s: Site) => void) {
  const yaw = churchYaw + turn,
    [c, s] = [Math.cos(yaw), Math.sin(yaw)],
    level = foundationLevel(site) + lift,
    street = k.scope === 'district'
  const map = (x: number, z: number): Vec2 => [churchAt[0] + x * c + z * s, churchAt[1] - x * s + z * c]
  const local = ([x, z]: Vec2): Vec2 => {
    const [u, v] = [x - churchAt[0], z - churchAt[1]]
    return [u * c - v * s, u * s + v * c]
  }
  k.at(churchAt[0], lift, churchAt[1], yaw, () =>
    paint({
      site,
      ring: site.points.map(local),
      width: 0,
      map,
      local,
      grade: (x, z) => (street ? walkHeight(...map(x, z)) - level : -0.05),
      foot: (p, q) => (street ? wallFooting(map(...p), map(...q), level, -0.3) : -0.2),
    })
  )
}

/** Level strip along a line on the wall, mitred at its bends. */
export function ribbon(k: Kit, line: Vec2[], wide: number, z: number, paint: Coat, closed = false) {
  const n = line.length
  const normal = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
  }
  const sides = line.map((p, i): [Vec2, Vec2] => {
    const before = closed || i ? line[(i + n - 1) % n] : undefined,
      after = closed || i < n - 1 ? line[(i + 1) % n] : undefined
    const a = normal(before ?? p, before ? p : after!),
      b = normal(after ? p : before!, after ?? p)
    const reach = wide / 2 / Math.max(0.4, 1 + a[0] * b[0] + a[1] * b[1])
    const [x, y] = [(a[0] + b[0]) * reach, (a[1] + b[1]) * reach]
    return [
      [p[0] - x, p[1] - y],
      [p[0] + x, p[1] + y],
    ]
  })
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, d] = sides[i],
      [b, c] = sides[(i + 1) % n]
    face(
      k,
      [a, b, c, d].map(([x, y]): Point => [x, y, z]),
      paint,
      [a, b, c, d]
    )
  }
}
export const diamond = (k: Kit, x: number, y: number, r: number, z = 0.008) =>
  ribbon(
    k,
    [
      [x - r * 0.8, y],
      [x, y - r],
      [x + r * 0.8, y],
      [x, y + r],
    ],
    0.1,
    z,
    redBrick,
    true
  )
/** Zigzag of red bricks between two heights. */
export function zigzag(k: Kit, from: number, to: number, low: number, high: number, z = 0.008) {
  const n = Math.max(1, Math.round((to - from) / 0.62)) * 2
  ribbon(
    k,
    Array.from({ length: n + 1 }, (_, i): Vec2 => [from + (i * (to - from)) / n, i % 2 ? high : low]),
    0.09,
    z,
    redBrick
  )
}
/** Red bricks up an edge, long and short in turn. `way` points from the edge into the wall. */
export function toothed(k: Kit, x: number, way: number, low: number, high: number, z = 0.012, short = 0.16) {
  const n = Math.max(1, Math.round((high - low) / 0.3)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const wide = short + (i % 2 ? 0.1 : 0),
      [l, r] = way > 0 ? [x, x + wide] : [x - wide, x]
    panel(k, l, r, low + i * h, low + (i + 1) * h, z, redBrick)
  }
}

/** Points of a pointed arch from its left foot over the crown to its right foot. */
export function crown(x: number, half: number, spring: number, rise: number, n = 7): Vec2[] {
  const w = 2 * half,
    r = (rise * rise) / w + w / 4,
    span = Math.acos((r - half) / r)
  const arc = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = (i / n) * span
    return [r * Math.cos(t) - (r - half), r * Math.sin(t)]
  })
  return [
    ...arc.map(([u, v]): Vec2 => [x - u, spring + v]),
    ...arc
      .slice(0, -1)
      .reverse()
      .map(([u, v]): Vec2 => [x + u, spring + v]),
  ]
}

export const lancet = (x: number, w: number, sill: number, top: number): Opening =>
  opening(x, w, sill, top, 0.16)
/** Glass, bars and red dressings of one pointed light. `vent` puts blue casements in it. */
export function lancetWork(k: Kit, o: Opening, { vent = false, ring = true, brick = gault } = {}) {
  const { x, w, low, top, deep } = o
  const spring = top - w * 0.88
  pointedArch(k, o, spring, brick, ring ? red : undefined, 5)
  sheet(k, x - w / 2, x + w / 2, low, top, -deep + 0.01, 'leaded:#4b5460')
  if (vent)
    for (const [y, h] of [
      [low + (spring - low) * 0.78, 0.045],
      [low + (spring - low) * 0.55, 0.045],
      [spring + 0.02, 0.045],
    ])
      k.box(x, y, -deep + 0.04, w, h, 0.05, blue)
  if (vent)
    for (const s of [-1, 1])
      k.box(
        x + s * (w / 2 - 0.02),
        low + (spring - low) * 0.78,
        -deep + 0.04,
        0.04,
        (spring - low) * 0.46,
        0.05,
        blue
      )
  if (!ring) return
  for (const s of [-1, 1]) toothed(k, x + (s * w) / 2, s, low, spring, 0.014, 0.17)
}
/** Dark brick sill under a pair. */
export const ledge = (k: Kit, x: number, y: number, w: number) => {
  k.box(x, y - 0.05, 0.03, w, 0.1, 0.16, '#3a393c')
  k.box(x, y - 0.14, 0.015, w - 0.1, 0.08, 0.1, '#48464a')
}
/** Round window on the face of the wall: glass, blue spokes and brick rings. */
export function rose(k: Kit, x: number, y: number, r: number, spokes = 8) {
  const circle = (q: number, n: number): Vec2[] =>
    Array.from({ length: n }, (_, i): Vec2 => {
      const t = (i / n) * 2 * Math.PI
      return [x + q * Math.cos(t), y + q * Math.sin(t)]
    })
  k.cyl(x, y, 0.004, r + 0.02, r + 0.02, 0.02, 'glass:#2c3742', 16, Math.PI / 2)
  ribbon(k, circle(r + 0.045, 16), 0.09, 0.03, { ...plinth, gain: plinth.gain * 0.9 }, true)
  ribbon(k, circle(r + 0.15, 16), 0.13, 0.022, redBrick, true)
  if (!spokes) return
  for (let i = 0; i < spokes; i++) {
    const t = (i / spokes) * 2 * Math.PI
    k.box(x + (r / 2) * Math.cos(t), y + (r / 2) * Math.sin(t), 0.022, r, 0.022, 0.02, blue, 0, 0, t)
  }
  k.cyl(x, y, 0.024, 0.07, 0.07, 0.024, blue, 8, Math.PI / 2)
}
/** Pointed plank door on strap hinges. */
export function plankDoor(k: Kit, o: Opening, spring: number, tint = '#6b4227') {
  const { x, w, low, top, deep } = o
  pointedArch(k, o, spring, gault, undefined, 6)
  k.box(x, (low + top) / 2, -deep + 0.03, w, top - low, 0.05, tint)
  const n = 8
  for (let i = 1; i < n; i++)
    k.box(x - w / 2 + (i * w) / n, (low + top) / 2, -deep + 0.056, 0.012, top - low, 0.006, dim(tint, 0.55))
  for (const y of [low + 0.42, spring - 0.12])
    k.box(x - 0.06, y, -deep + 0.066, w * 0.82, 0.055, 0.02, '#26211f')
  k.cyl(x + w * 0.36, low + 1.02, -deep + 0.08, 0.045, 0.045, 0.02, '#26211f', 8, Math.PI / 2)
}
