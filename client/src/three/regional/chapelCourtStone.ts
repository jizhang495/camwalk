import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  bar,
  both,
  fill,
  headLine,
  light,
  panel,
  parallel,
  pierced,
  quad,
  toothing,
  type Light,
  type Line,
  type Point,
} from './selwynStone'

// Brick, stone and windows shared by the ranges round Chapel Court at St John's
// College: F. C. Penrose's west range of 1885, the library which Edward
// Cullinan built into it in 1994 and Edward Maufe's ranges of 1938 to 1940.
// Tints come from daylight photographs and are not measured colours.
export const penroseBrick = 'stock:#cba18c'
const archBrick = 'stock:#b78a77'
export const libraryBrick = 'stock:#dca28d'
export const penroseTile = 'slate:#a88876'
export const ketton = 'portland:#efe8d8'
export const dressing = 'stone:#ecdfce'
export const aged = 'stone:#b8a78c'
// Level sheets of a metal finish would mirror the sky.
export const lead = 'matte:#7d848a'
export const steel = 'metal:#2c3134'
export const iron = 'enamel:#20231f'
export const oak = 'matte:#a8663a'
export const pane = 'glass:#354153'
export const leaded = 'leaded:#777378'

/** A moulded string course with a splayed top. */
export function course(k: Kit, l: number, r: number, y: number, tint = dressing, out = 0.07, high = 0.11) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y - high * 0.28, out / 2, w, high * 0.56, out, tint)
  k.box(x, y + high * 0.22, out * 0.32, w, high * 0.56, out * 0.64, tint)
}

export type Bay = {
  x: number
  /** Three pointed lights under a wide arch, square lights under a label, or plain lights with no moulding. */
  kind: 'arch' | 'label' | 'plain'
  lights: 1 | 2 | 3
  sill: number
  head: number
  /** Width of a light. */
  wide?: number
  /** Stop the hood of an arch short of these sides, where it runs on to the next window. */
  joined?: number
  glass?: string
  tint?: string
}
const mullion = 0.1
const jamb = { arch: 0.2, label: 0.26, plain: 0.22 }
const glassWidth = ({ lights, wide = 0.42 }: Bay) => lights * wide + (lights - 1) * mullion
const outerWidth = (bay: Bay) => glassWidth(bay) + 2 * jamb[bay.kind]
/** The arch over all three lights. */
const crown = (bay: Bay): Light => {
  const w = glassWidth(bay),
    rise = w * 0.44
  return light(bay.x, w, bay.sill, bay.head - rise, rise, 0)
}

/** The hole which the stonework of a window fills. */
export function gap(bay: Bay): Light {
  if (bay.kind === 'arch') {
    const o = parallel(crown(bay), jamb.arch - 0.03)
    return { ...o, sill: bay.sill - 0.11 }
  }
  return light(bay.x, outerWidth(bay) - 0.06, bay.sill - 0.11, bay.head + 0.17, 0, 0)
}

function stoneLights(bay: Bay) {
  const { x, lights, wide = 0.42, sill, head, kind } = bay
  const at = (i: number) => x + (i - (lights - 1) / 2) * (wide + mullion)
  return Array.from({ length: lights }, (_, i) => {
    if (kind === 'plain') return light(at(i), wide, sill, head, 0, 0.2, dressing)
    if (kind === 'label') return light(at(i), wide, sill, head - wide * 0.53, wide * 0.53, 0.2, dressing)
    const middle = i === (lights - 1) / 2,
      top = middle ? head - 0.05 : head - 0.31,
      rise = middle ? wide * 1.05 : wide * 0.95
    return light(at(i), wide, sill, top - rise, rise, 0.2, dressing)
  })
}

/** Stonework, glass and mouldings of one window in the plane of its wall. */
export function stoneWindow(k: Kit, bay: Bay) {
  const { x, sill, head, kind, joined = 0, glass = pane, tint = dressing } = bay
  const w = outerWidth(bay),
    l = x - w / 2,
    r = x + w / 2,
    z = 0.025
  const lights = stoneLights(bay).map((o) => ({ ...o, lining: tint }))
  const arch = parallel(crown(bay), jamb.arch)
  const top: Line = kind === 'arch' ? headLine(arch) : head + 0.2
  pierced(k, l, r, sill - 0.14, top, tint, lights, z)
  for (const o of lights) {
    fill(k, o, z - 0.2, glass)
    // Horizontal bars divide each light in the photographs.
    const n = Math.max(1, Math.round((o.spring + o.rise - sill) / 0.36))
    for (let i = 1; i < n; i++) {
      const y = sill + ((o.spring + o.rise - sill) * i) / n
      if (y < o.spring + o.rise * 0.6)
        panel(k, o.x - o.w / 2, o.x + o.w / 2, y - 0.011, y + 0.011, z - 0.185, iron)
    }
  }
  k.box(x, sill - 0.1, 0.055, w - 0.06, 0.09, 0.1, tint, 0.22)
  const low = sill - 0.14
  if (kind === 'arch') {
    for (const s of both) toothing(k, x + (s * w) / 2, s, low, arch.spring, 0.012, tint)
    const line = headLine(parallel(arch, 0.05), 6)
    bar(k, line, 0.1, 0.09, 0.1, tint)
    for (const s of both) {
      // The hood turns level at the springing. Between close windows it runs on.
      const u = x + s * (w / 2 + 0.05),
        reach = joined === s || joined === 2 ? 0.19 : 0.12
      k.box(u + (s * reach) / 2, arch.spring, 0.05, reach + 0.09, 0.09, 0.1, tint)
      if (reach < 0.15) k.box(u + s * 0.06, arch.spring - 0.07, 0.055, 0.12, 0.13, 0.11, tint)
    }
  } else {
    for (const s of both) toothing(k, x + (s * w) / 2, s, low, head + 0.2, 0.012, tint)
    if (kind === 'label') {
      k.box(x, head + 0.25, 0.055, w + 0.32, 0.09, 0.11, tint)
      k.box(x, head + 0.31, 0.035, w + 0.28, 0.05, 0.07, tint)
      for (const s of both) {
        k.box(x + s * (w / 2 + 0.115), head + 0.06, 0.05, 0.09, 0.34, 0.1, tint)
        k.box(x + s * (w / 2 + 0.15), head - 0.13, 0.055, 0.17, 0.09, 0.11, tint)
      }
    }
  }
}

/** A shallow arch of bricks on edge, which carries the wall over a window. */
export function relieving(k: Kit, x: number, w: number, y: number, tint: string) {
  const line = headLine({ x, w, spring: y, rise: 0.2 * w }, 12)
  let left = 0.04
  for (let i = 1; i < line.length; i++) {
    const [a, p] = line[i - 1],
      [b, q] = line[i],
      d = Math.hypot(b - a, q - p),
      turn = Math.atan2(q - p, b - a)
    for (; left < d; left += 0.082) {
      const t = left / d
      k.box(a + (b - a) * t, p + (q - p) * t, 0.002, 0.066, 0.21, 0.014, tint, 0, 0, turn)
    }
    left -= d
  }
}

/** A round pipe with its hopper and brackets. */
export function downpipe(k: Kit, x: number, low: number, high: number, tint = iron) {
  k.cyl(x, (low + high) / 2, 0.11, 0.05, 0.05, high - low, tint, 8)
  k.box(x, high + 0.1, 0.12, 0.27, 0.3, 0.2, tint)
  k.box(x, high + 0.27, 0.13, 0.33, 0.05, 0.24, tint)
  for (let y = low + 0.6; y < high; y += 2.1) k.box(x, y, 0.09, 0.17, 0.07, 0.16, tint)
}

/** Walls of the frame. South, north and west faces keep V, -V and -U as local X. */
export const south = (k: Kit, u: number, paint: () => void) => k.at(u, 0, 0, -Math.PI / 2, paint)
export const northward = (k: Kit, u: number, paint: () => void) => k.at(u, 0, 0, Math.PI / 2, paint)
export const westward = (k: Kit, v: number, paint: () => void) => k.at(0, 0, v, Math.PI, paint)

/** A solid between two plan corners. */
export function block(k: Kit, u: number, U: number, v: number, V: number, y: number, Y: number, tint: string) {
  k.box((u + U) / 2, (y + Y) / 2, (v + V) / 2, U - u, Y - y, V - v, tint)
}
/** A stone splay from a wide foot up to a narrower shaft. */
export function splay(k: Kit, [u, U, v, V]: number[], out: number, low: number, high: number, tint: string) {
  const lower: Point[] = [
    [u - out, low, V + out],
    [U + out, low, V + out],
    [U + out, low, v - out],
    [u - out, low, v - out],
  ]
  const upper: Point[] = [
    [u, high, V],
    [U, high, V],
    [U, high, v],
    [u, high, v],
  ]
  lower.forEach((a, i) => {
    const j = (i + 1) % 4,
      w = Math.hypot(lower[j][0] - a[0], lower[j][2] - a[2])
    quad(k, a, lower[j], upper[j], upper[i], tint, [
      [0, low],
      [w, low],
      [w, high],
      [0, high],
    ])
  })
}
/** Level stone with a splayed top round a rectangle. */
export function ledge(k: Kit, plan: number[], out: number, low: number, high: number, tint = ketton) {
  const [u, U, v, V] = plan,
    turn = low + (high - low) * 0.62
  block(k, u - out, U + out, v - out, V + out, low, turn, tint)
  splay(k, plan, out, turn, high, tint)
}

/** The same square window on both upper floors. */
export const upper = (
  x: number,
  lights: Bay['lights'],
  floors = [
    { sill: 5.82, head: 7.26 },
    { sill: 9.06, head: 10.46 },
  ]
): Bay[] => floors.map(({ sill, head }): Bay => ({ x, kind: 'label', lights, sill, head }))

/** Top of the stone coping along Penrose's range, measured from the floor of the library porch. */
export const parapet = 11.96
/** Penrose's court front between two ends: three storeys, with a string course below each row of windows. */
export function courtWall(
  k: Kit,
  l: number,
  r: number,
  foot: number,
  bays: Bay[],
  door?: number,
  brick = penroseBrick,
  strings = [2.13, 5.5, 8.75]
) {
  const holes = bays.map(gap)
  if (door !== undefined) holes.push(light(door, 1.02, 0.05, 1.98, 0, 0.18, aged))
  pierced(k, l, r, foot, parapet - 0.1, brick, holes)
  for (const bay of bays) {
    stoneWindow(k, bay)
    if (bay.kind === 'label' && bay.sill < 7)
      relieving(k, bay.x, bay.lights === 3 ? 2.1 : 1.2, bay.head + 0.42, archBrick)
  }
  // The plinth breaks at a doorway.
  const parts =
    door === undefined
      ? [[l, r]]
      : [
          [l, door - 0.51],
          [door + 0.51, r],
        ]
  for (const [a, b] of parts) {
    block(k, a, b, 0, 0.08, foot, 0.31, brick)
    course(k, a, b, 0.37, dressing, 0.1, 0.1)
  }
  for (const y of strings) course(k, l, r, y)
  course(k, l, r, 11.36, dressing, 0.12, 0.15)
  block(k, l, r, -0.36, 0.07, parapet - 0.13, parapet, dressing)
  block(k, l, r, -0.36, 0, parapet - 0.5, parapet - 0.13, brick)
}
