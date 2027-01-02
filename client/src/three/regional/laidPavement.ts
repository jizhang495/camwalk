import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { beside, dropped, kerb, low, part, strip, stationsOf, stripe } from './madingleyRoad'
import { tiled } from './stationRoadParts'
import type { Pavement } from './laidStreet'

// Draws the streets that laidStreet.ts lays out: tar from kerb to kerb, stone
// kerbs, flags up to the walls and the painted lines. Feet stay on the ground
// there, so everything lies within 2 cm of it.
/** The road keeps the tar of the streets around it, so that no joint shows at a corner. */
const tar = 'asphalt:#c6c1b7',
  footTar = 'asphalt:#a9a49b',
  flags = 'pavement:#cbc6ba',
  granite = 'stone:#b8babb',
  yellow = 'marking:#d3b04a',
  white = 'marking:#dddbd1'

export function layRoad(k: Kit, outline: Vec2[]) {
  tiled(k, outline, -0.014, tar)
}
export function* layPavement(k: Kit, { kerb: line, back, yaw, finish, drops }: Pavement) {
  tiled(k, [...line, ...back.slice().reverse()], 0.018, finish === 'tar' ? footTar : flags, yaw)
  yield
  terrain(k, () => kerb(k, low(dropped(line, drops), 0.6), -1, false, granite))
  yield
}
/** Yellow lines on the road beside a kerb, one or two. */
export function noWaiting(k: Kit, line: Vec2[], count = 2) {
  terrain(k, () => {
    for (let i = 0; i < count; i++) stripe(k, line, 0.26 + i * 0.13, 0.055, yellow)
  })
}
/** Dashed edge of the parking bays, with a line across each end. */
export function bay(k: Kit, line: Vec2[], wide = 2) {
  const at = beside(line)
  terrain(k, () => {
    stripe(k, line, wide, 0.07, white, 0.62, 0.68)
    for (const i of [0, line.length - 1]) strip(k, [at(i, 0.06), at(i, wide)], -0.035, 0.035, 0, 0, white)
  })
}
export function dashes(k: Kit, line: Vec2[], on = 2, gap = 4, wide = 0.1, finish = white) {
  terrain(k, () => stripe(k, line, 0, wide, finish, on, gap))
}
/** One unbroken white line. */
export function mark(k: Kit, line: Vec2[], wide = 0.1) {
  terrain(k, () => stripe(k, line, 0, wide, white))
}
/** A 20 mph road marking in metres to the right of and ahead of its centre. */
export function twenty(k: Kit, point: (right: number, ahead: number) => Vec2) {
  const oval = (x: number, w: number, h: number, stroke: number) =>
    mark(
      k,
      Array.from({ length: 25 }, (_, i) => {
        const a = (i * Math.PI) / 12
        return point(x + w * Math.cos(a), h * Math.sin(a))
      }),
      stroke
    )
  oval(0, 0.78, 1.48, 0.11)
  oval(0.25, 0.16, 0.65, 0.092)
  mark(
    k,
    [
      point(-0.44, 0.34),
      point(-0.4, 0.56),
      point(-0.27, 0.66),
      point(-0.13, 0.57),
      point(-0.09, 0.3),
      point(-0.19, -0.07),
      point(-0.46, -0.63),
      point(-0.06, -0.63),
    ],
    0.1
  )
}
/** Two broken lines across a mouth where traffic gives way, clear of the yellow lines at both kerbs. */
export function giveWay(k: Kit, [a, b]: [Vec2, Vec2]) {
  const inset = 0.62 / Math.hypot(b[0] - a[0], b[1] - a[1]),
    mix = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  terrain(k, () => {
    for (const offset of [-0.15, 0.15]) stripe(k, [mix(inset), mix(1 - inset)], offset, 0.13, white, 0.6, 0.3)
  })
}
/** Painted centre and clockwise arrows of a small roundabout. */
export function miniRoundabout(k: Kit, [x, z]: Vec2) {
  const at = (t: number, r: number): Vec2 => [x + Math.cos(t) * r, z + Math.sin(t) * r]
  tiled(
    k,
    Array.from({ length: 24 }, (_, i) => at((-i * Math.PI) / 12, 1.55)),
    0.004,
    white
  )
  for (let i = 0; i < 3; i++) {
    const turn = 0.5 + (i * Math.PI * 2) / 3
    mark(
      k,
      Array.from({ length: 7 }, (_, j) => at(turn + j * 0.17, 2.45)),
      0.16
    )
    tiled(k, [at(turn + 1.02, 2.1), at(turn + 1.02, 2.8), at(turn + 1.36, 2.45)], 0.0005, white)
  }
}

/** One line of long dashes across the lane that enters a small roundabout, from its middle to the kerb. */
export function entry(k: Kit, middle: Vec2, kerbside: Vec2) {
  const t = 1 - 0.55 / Math.hypot(kerbside[0] - middle[0], kerbside[1] - middle[1])
  const end: Vec2 = [middle[0] + (kerbside[0] - middle[0]) * t, middle[1] + (kerbside[1] - middle[1]) * t]
  dashes(k, [middle, end], 0.8, 0.5, 0.18)
}
/** White zigzag along a line before a crossing. */
export function zigzag(k: Kit, line: Vec2[], reach = 0.16) {
  const long = stationsOf(line).at(-1)!,
    n = Math.max(2, Math.round(long / 1.1))
  const middle = part(
    line,
    0,
    long,
    [...Array(n).keys()].map((i) => (i * long) / n),
    0.01
  )
  const at = beside(middle)
  const zig = middle.map((_, i) => at(i, i % 2 ? reach : -reach))
  terrain(k, () => strip(k, zig, -0.045, 0.045, 0.0005, 0.0005, white))
}
/** Bars of a zebra from one point to another, each along the road. */
export function zebra(k: Kit, a: Vec2, b: Vec2, deep: number) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(3, Math.round(d / 0.58) | 1)
  terrain(k, () => {
    for (let i = 0; i < n; i += 2)
      strip(
        k,
        [i, i + 1].map((j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]),
        -deep / 2,
        deep / 2,
        0,
        0,
        white
      )
  })
}
