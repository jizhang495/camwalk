import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cream, marble } from './floor'
import { second } from './levels'
import { liftDepth, liftDoor, liftHead, liftWidth } from './liftPlan'
import { south } from './plan'
import { stairFlight } from './stairFlight'
import { stairBank } from './stairs'
import { southHead, southLanding, southLift, southOffset, southStairCut, southUpper } from './upperSouth'

// AccessAble's Grand Arcade survey, November 2017. See the South Lifts
// photographs for the steel portals, wrapped doors and call station.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade
const steel = 'metal:#cdcac1'
const bronze = 'metal:#49413a'
const plinth = 'stone:#817264'
const ashlar = 'portland:#f4debb'

// Fit the short courses to the diagonal threshold and keep the joint
// bed just underneath the court paving.
function paving(k: Kit, level: number) {
  const next = rng(1301086366)
  const [a, b, c, d] = level ? southUpper : south
  const head = southHead[level]
  const at = (u: number, v: number): Vec2 => {
    const x = a[0] + (b[0] - a[0]) * v
    const s = a[1] + (d[1] - a[1]) * u
    return [x + u * (d[0] + (c[0] - d[0]) * v - x), -s - v * (b[1] - s)]
  }
  const outline: Vec2[] = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)]
  k.convexGround(outline, -0.006, '#917f6a')
  k.convexGround(outline.reverse(), head, '#f2e3ce')
  const rows = level ? 10 : 22
  const course = (j: number) => (j ? 0.005 + (0.995 * (j - 1)) / rows : 0)
  for (let j = 0; j <= rows; j++) {
    const v = course(j)
    const end = course(j + 1) - 0.0003
    for (let i = 0; i < 6; i++) {
      const u = i / 6
      const right = (i + 1) / 6 - 0.0009
      const colours = j === 0 ? marble : cream
      const tint = colours[Math.floor(next(colours.length))]
      k.convexGround([at(u, v), at(right, v), at(right, end), at(u, end)], 0, 'enamel:' + tint)
    }
  }
  const lamps = level ? 3 : 6
  for (const u of [0.21, 0.79]) {
    for (let i = 0; i < lamps; i++) {
      const [x, z] = at(u, (i + 0.5) / lamps)
      const square = (d: number): Vec2[] => [
        [x - d, z - d],
        [x + d, z - d],
        [x + d, z + d],
        [x - d, z + d],
      ]
      k.convexGround(square(0.09), head - 0.006, bronze)
      k.convexGround(square(0.062), head - 0.012, '!#fff5dd')
    }
  }
}

// Flush inlays and indicator lights only need the face seen by the visitor.
export function face(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    low = y - h / 2,
    high = y + h / 2
  k.tri([l, low, z], [r, low, z], [r, high, z], tint)
  k.tri([l, low, z], [r, high, z], [l, high, z], tint)
}

// Two graphic wraps in the surveyed muted pink and teal. The temporary
// photographic campaigns have been replaced with original paper folds.
function wrap(k: Kit, blue: boolean) {
  const dark = blue ? '#345864' : '#806161'
  const mid = blue ? '#4d8692' : '#b78684'
  const pale = blue ? '#a6c8c7' : '#eed0bc'
  k.tri([-0.65, 0, 0], [-0.04, 0, 0], [-0.65, 1.94, 0], mid)
  k.tri([-0.65, 0, 0.003], [-0.12, 1.6, 0.003], [-0.65, 0.67, 0.003], pale)
  k.tri([-0.65, 0, 0.006], [-0.02, 0.5, 0.006], [-0.12, 1.6, 0.006], dark)
  k.tri([0.02, 0.58, 0], [0.65, 1.22, 0], [0.65, 2.08, 0], mid)
  k.tri([0.02, 0.58, 0.003], [0.65, 0.83, 0.003], [0.65, 1.22, 0.003], pale)
}

// Kit +Z faces the visitor. Leave 190 mm for each jamb and 250 mm
// behind the wall for the return. North's leaves are bare steel.
export function lift(k: Kit, width = 1.3, blue?: boolean, active = false, height = 2.92) {
  const edge = width / 2
  // The moving cabin reaches the wall plane. Keep every piece of trim
  // and the header on the landing side, clear of the sliding leaves.
  if (active) {
    for (const side of [-1, 1]) {
      k.box(side * (edge + 0.095), height / 2, 0.01, 0.19, height, 0.02, steel)
      k.box(side * (edge + 0.012), height / 2, 0.024, 0.023, height, 0.008, 'metal:#958e80')
    }
    k.box(0, (liftHead + height) / 2, 0.011, width, height - liftHead, 0.022, steel)
    return
  }
  k.box(0, height / 2, -0.22, width + 0.08, height, 0.06, '#292735')
  for (const side of [-1, 1]) {
    k.box(side * (edge + 0.095), height / 2, -0.09, 0.19, height, 0.22, steel)
    k.box(side * (edge + 0.012), height / 2, 0.023, 0.023, height, 0.012, 'metal:#958e80')
    const door = blue === undefined ? steel : blue ? '#386971' : '#886e70'
    k.box((side * edge) / 2, 1.083, -0.164, edge - 0.014, 2.154, 0.05, door)
  }
  if (blue !== undefined) k.at(0, 0, -0.132, 0, () => wrap(k, blue))
  k.box(0, 0.005, -0.066, width, 0.012, 0.192, steel)
  k.box(0, (liftHead + height) / 2, -0.134, width, height - liftHead, 0.105, steel)
  k.box(0, height - 0.026, -0.029, width, 0.052, 0.104, steel)
  const indicator = Math.min(2.417, height - 0.19)
  face(k, 0, indicator, -0.076, 0.29, 0.115, '#242637')
  face(k, 0, indicator, -0.072, 0.055, 0.062, '!#758aff')
  face(k, 0, indicator, -0.068, 0.033, 0.044, '#242637')
}

export function station(k: Kit, x: number) {
  k.box(x, 1.14, 0.035, 0.177, 0.51, 0.047, bronze)
  k.box(x, 1.14, 0.062, 0.139, 0.47, 0.016, steel)
  for (const y of [1.053, 1.211]) {
    k.box(x, y, 0.076, 0.05, 0.05, 0.013, '#32333b')
    face(k, x, y, 0.086, 0.028, 0.028, '!#93acff')
  }
}

function wall(k: Kit, a: Vec2, b: Vec2, level: number, side: 'bank' | 'lower' | 'sign') {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  const w = Math.hypot(dx, ds)
  k.at(a[0], 0, -a[1], Math.atan2(ds, dx), () => {
    const head = southHead[level]
    const height = Math.min(head, 2.92)
    if (head > height) face(k, w / 2, (height + head) / 2, 0, w, head - height, ashlar)
    const panel = (start: number, end: number) => {
      const u = (start + end) / 2,
        width = end - start
      if (width <= 0) return
      face(k, u, height / 2, 0, width, height, ashlar)
      k.box(u, 0.228, 0.011, width, 0.456, 0.022, plinth)
      for (const y of [0.83, 1.71, 2.59]) {
        if (y < height) face(k, u, y, 0.005, width, 0.39, 'portland:#ebcca4')
      }
    }
    if (side === 'bank') {
      const right = w - southOffset,
        left = right - 3.06
      panel(0, left - 0.84)
      panel(left + 0.84, right - 0.84)
      panel(right + 0.84, w)
      k.at(left, 0, 0, 0, () => lift(k, liftDoor, false, false, height))
      k.at(right, 0, 0, 0, () => lift(k, liftDoor, true, true, height))
      const mid = (left + right) / 2
      station(k, mid - 0.22)
      k.box(mid + 0.15, 1.52, 0.028, 0.33, 1.34, 0.044, '#302c30')
      k.sign(mid + 0.15, 1.96, 0.055, 0.24, 0.31, String(level), 'transparent', '#faf8ea', 0, { weight: 400 })
      for (let i = 0; i < 6; i++) face(k, mid + 0.12, 1.72 - i * 0.131, 0.054, 0.19, 0.009, steel)
    } else if (side === 'lower') {
      const x = w - 2.06
      panel(0, x - 0.74)
      panel(x + 0.74, w)
      k.at(x, 0, 0, 0, () => lift(k, 1.1))
      station(k, x - 1.05)
    } else {
      panel(0, w)
      k.sign(
        w / 2,
        1.63,
        0.014,
        3.25,
        1.14,
        ['ground', 'first', 'second'][level],
        'transparent',
        '#453e37',
        0,
        {
          font: 'Arial',
          weight: 400,
          height: 0.87,
        }
      )
    }
  })
}

// The outdoor walkway is above the car park ramps. Show the rising
// return through a fixed glazed guard within the Grand Arcade shell.
function gallery(k: Kit, w: number, night: boolean, rain: boolean) {
  const head = southHead[0]
  const half = w / 2
  const sky = night ? '#263143' : rain ? '!#abbac5' : '!#d8edf9'
  k.box(0, 2.15, -5.65, w, head, 0.08, sky)
  k.box(0, 0.18, -2.8, w, 0.08, 5.62, '#bdae99', 0.079)
  k.box(0, head + 0.05, -2.8, w, 0.1, 5.62, '#dfd8cc')
  for (const side of [-1, 1]) {
    const x = side * half
    k.box(x + side * 0.06, 2.15, -2.8, 0.12, head, 5.66, 'stock:#ebca96')
    k.box(x - side * 0.13, 1.156, -2.8, 0.06, 0.06, 5.58, steel, 0.079)
    for (const z of [-1, -3, -5]) {
      k.box(x - side * 0.13, 0.51 - z * 0.079, z, 0.045, 0.928, 0.045, bronze)
      k.box(x * 0.61, 4.284, z, 0.175, 0.04, 0.175, '!#ffefd7')
    }
  }
  for (let i = -6; i <= 6; i++) k.box((i * w) / 13, 2.15, -5.36, 0.068, head, 0.174, 'metal:#9db3bb', 0, -0.62)
  k.box(0, 1.037, -0.012, w, 2.074, 0.018, 'plateGlass:#aac5c6')
  k.box(0, 0.191, 0, w, 0.382, 0.102, plinth)
  k.box(0, 1.067, 0.012, w, 0.071, 0.107, bronze)
  k.box(0, 2.073, 0, w, 0.048, 0.059, steel)
  for (const x of [-half, -half / 3, half / 3, half]) k.box(x, 1.037, 0, 0.057, 2.074, 0.064, bronze)
  k.box(0, 3.69, 0, w, 1.22, 0.134, '#995d37')
  k.sign(0, 3.43, 0.071, 2.26, 0.39, 'South Lifts', 'transparent', '#fff5d7', 0, { weight: 500 })
}

// High-level louvres face the car park. The outdoor walkway itself is
// only visible from the ground floor, beyond the tall glazed guard.
function screen(k: Kit, w: number, level: number, night: boolean, rain: boolean) {
  const head = southHead[level]
  const tint = night ? '#27374a' : rain ? '!#aab8bd' : '!#dbe4ec'
  k.box(0, 1.7, -0.19, w, 1.22, 0.04, tint)
  k.box(0, 0.55, -0.067, w, 1.1, 0.136, ashlar)
  k.box(0, 0.224, 0.007, w, 0.448, 0.027, plinth)
  k.box(0, (head + 2.28) / 2, -0.066, w, head - 2.28, 0.134, '#925d3b')
  k.box(0, 1.1, 0, w, 0.04, 0.15, steel)
  k.box(0, 1.69, -0.031, w, 1.18, 0.016, 'plateGlass:#bbd6e1')
  for (let i = -6; i <= 6; i++) k.box((i * w) / 13, 1.69, -0.107, 0.074, 1.2, 0.115, 'metal:#878c90', 0, -0.63)
  for (const i of [-1, 0, 1]) k.box((i * w) / 2, 1.69, -0.08, 0.062, 1.21, 0.198, bronze)
  k.sign(0, 2.75, 0.01, 2.19, 0.39, southLift.name, 'transparent', '#fff5d7', 0, { weight: 500 })
}

function landing(k: Kit, level: number) {
  const corners = southLanding(level)
  const floor: Vec2[] = corners.map(([x, s]) => [x, -s])
  const [a, b, c, d] = corners
  const head = southHead[level]
  const stair = stairBank.south
  k.convexGround(floor, 0, 'enamel:#dcc9a8')
  k.convexGround(floor.reverse(), head, '#f2e3ce')
  const left = southStairCut[4][0]
  // The front return backs onto the gallery's stone wall.
  const front = (a[0] + b[0]) / 2
  k.box(front, head / 2, -a[1] - 0.048, b[0] - a[0], head, 0.1, ashlar)
  k.box(front, 0.23, -a[1] - 0.098, b[0] - a[0], 0.46, 0.024, plinth)
  k.box((d[0] + left) / 2, head / 2, -d[1] - 0.036, left - d[0], head, 0.072, ashlar)
  const next = southLift.stops[level + 1]
  if (next) {
    const thickness = next - southLift.stops[level] - head
    k.box(stair.x, head + thickness / 2, -c[1] + 0.052, stair.width, thickness, 0.104, '#ebdabc')
  }
  for (const x of [-5.67, -3.68]) k.box(x, head - 0.013, -(a[1] + d[1]) / 2, 0.48, 0.028, 0.105, '!#fff6dc')
  k.sign(stair.x, 1.67, -a[1] - 0.108, 1.69, 0.36, 'Stairs', 'transparent', '#453e37', Math.PI, { weight: 400 })
}

function stairwell(k: Kit) {
  const { x, s, width, depth } = stairBank.south
  const top = second + southHead[2]
  const end = s + depth
  const [, nearRight, farRight, farLeft, nearLeft] = southStairCut
  k.box(x, top / 2, -end - 0.046, width, top, 0.092, ashlar)
  for (const [a, b, side] of [
    [nearRight, farRight, 1],
    [nearLeft, farLeft, -1],
  ] as const) {
    k.box(a[0] + side * 0.046, top / 2, -(b[1] + a[1]) / 2, 0.092, top, b[1] - a[1], ashlar)
  }
  k.box(x, top + 0.05, -s - depth / 2, width, 0.1, depth, '#ebdabc')
  for (const base of [0, second / 2]) {
    k.box(x, base + 4.05, -end + 0.002, width, 0.59, 0.028, '#935e40')
    k.box(x, base + 4.33, -end + 0.032, width - 0.8, 0.05, 0.058, '!#fff7e3')
  }
}

export function southLobby(k: Kit, night: boolean, rain: boolean) {
  for (const [level, y] of southLift.stops.entries()) {
    k.at(0, y, 0, 0, () => {
      const [a, b, c, d] = level ? southUpper : south
      const [near, , , far] = southLanding(level)
      paving(k, level)
      wall(k, a, b, level, 'bank')
      wall(k, c, far, level, 'sign')
      if (!level) wall(k, near, d, level, 'lower')
      landing(k, level)
      k.at((b[0] + c[0]) / 2, 0, -b[1], 0, () => {
        if (level) screen(k, c[0] - b[0], level, night, rain)
        else gallery(k, c[0] - b[0], night, rain)
      })
    })
  }
  const top = second + southHead[2]
  k.at(southLift.x, 0, -southLift.s, southLift.yaw, () => {
    for (const side of [-1, 1])
      k.box(side * (liftWidth / 2 + 0.035), top / 2, -liftDepth / 2, 0.07, top, liftDepth, bronze)
    k.box(0, top / 2, -liftDepth - 0.035, liftWidth, top, 0.07, bronze)
  })
  stairwell(k)
  stairFlight(k, stairBank.south)
}
