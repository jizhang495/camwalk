import type { Kit } from '../kit'
import type { Feature } from '../../geo'
import { panel } from '../wallPanel'
import { glazed, houseDoor, sheet, stack, type P3 } from './placeParts'

// The two pairs share brickwork, white split casements and slate, but
// differ in section. Geograph 6526407 and the 2010 appraisal, p.18.
const stock = 'stock:#eddbb4:#a89b82:0.68'
const gault = 'mixedStock:#e2d4b3:#a99c82:0.62'
const dark = 'metal:#3a4040'
const slate = 'slate:#75808a'
const white = '#e7e4d8'
const sill = 'honedStone:#beb6a1'

// Splayed brick heads rise gently over the openings.
function arch(k: Kit, x: number, y: number, w: number) {
  const head = (t: number, h: number): P3 => [x + t * (w / 2 + 0.227 * h), y + 0.074 * (1 - t * t) + h, 0.026]
  const count = Math.round(w / 0.089)
  for (let i = 0; i < count; i++) {
    const a = (2 * i) / count - 1,
      b = a + 1.88 / count
    sheet(k, [head(a, 0), head(b, 0), head(b, 0.225), head(a, 0.225)], i % 3 ? '#a69473' : '#b09c7c')
  }
}

function window(k: Kit, x: number, y: number, w: number, h: number, n: number, arched = true) {
  k.box(x, y + h / 2, 0.017, w + 0.087, h + 0.048, 0.048, '#5d5543')
  k.at(x, y, 0.045, 0, () => {
    glazed(k, 0, 0, w, h, { lights: n, frame: white, sill })
    for (const t of [0.334, 0.668]) panel(k, 0, h * t, 0.048, w - 0.084, 0.024, white)
  })
  if (arched) arch(k, x, y + h + 0.021, w + 0.155)
}

type Section = {
  a: number
  b: number
  left: number
  right: number
  centre: number
  depth: number
  eaves: number
  ridge: number
  front: number
}

function roof(k: Kit, part: Section, brick: string) {
  const { a, b, left, right, centre, depth, eaves, ridge, front } = part
  const kneel = (s: number) => (s < centre ? left : right)
  const high = (x: number) => ridge - ((ridge - eaves) * Math.abs(x - centre)) / Math.abs(kneel(x) - centre)
  const half = depth / 2
  const top = (x: number): P3 => [x, ridge, -half]
  const edge = (x: number): P3 => [x, eaves, 0]
  // Each half stops at the party wall. On 6 and 8 this lies to the
  // left of the apex, through the longer of the two valleys.
  sheet(k, [[b, eaves - 0.067, -depth - 0.124], [a, eaves - 0.067, -depth - 0.124], top(a), top(b)], slate)
  k.rod(...top(a), ...top(b), 0.069, 'slate:#706f69', 6)
  k.rod(a, eaves - 0.069, -depth - 0.156, b, eaves - 0.069, -depth - 0.156, 0.064, dark, 7)
  for (const s of [-1, 1]) {
    const end = s < 0 ? a : b,
      lim = s < 0 ? left : right
    const span = s < 0 ? lim - end : end - lim
    if (span > 0) {
      sheet(k, [edge(end), edge(lim), top(lim), top(end)], slate)
      k.rod(end, eaves - 0.02, 0.08, lim, eaves - 0.02, 0.08, 0.069, dark, 7)
      sheet(k, [[end, eaves, -depth], edge(end), top(end)], brick)
      for (const z of [0, -depth]) k.rod(end, eaves, z, ...top(end), 0.084, dark, 6)
    }
    const start = Math.max(a, s < 0 ? left : centre),
      stop = Math.min(b, s < 0 ? centre : right)
    if (stop <= start) continue
    const p = (x: number): P3 => [x, high(x), front]
    const valley = (x: number): P3 => [x, high(x), (-(high(x) - eaves) * half) / (ridge - eaves)]
    sheet(k, [[start, eaves, front], [stop, eaves, front], p(stop), p(start)], brick)
    sheet(k, [p(start), p(stop), valley(stop), valley(start)], slate)
    sheet(k, [valley(stop), valley(start), top(start), top(stop)], slate)
    k.rod(...valley(start), ...valley(stop), 0.048, 'metal:#808182', 6)
    const u = p(start),
      v = p(stop)
    k.box(
      (start + stop) / 2,
      (u[1] + v[1]) / 2 - 0.039,
      front + 0.035,
      Math.hypot(stop - start, v[1] - u[1]),
      0.146,
      0.093,
      dark,
      0,
      0,
      Math.atan2(v[1] - u[1], stop - start)
    )
  }
  if (centre > a && centre < b) k.rod(centre, ridge, front + 0.054, ...top(centre), 0.073, slate, 6)
}

function body(k: Kit, part: Section, brick: string) {
  const { a, b, left, right, depth, eaves, front } = part,
    l = Math.max(a, left),
    r = Math.min(b, right)
  k.box((a + b) / 2, (eaves - 0.327) / 2, -depth / 2, b - a, eaves + 0.327, depth, brick)
  k.box((l + r) / 2, (eaves - 0.327) / 2, front / 2, r - l, eaves + 0.327, front, brick)
  roof(k, part, brick)
  k.at((a + b) / 2, 0, -depth, Math.PI, () => {
    for (const x of [-1.18, 1.148]) glazed(k, x, 0.893, 1.107, 1.248, { transom: 0.503, sill })
  })
}

function pipe(k: Kit, x: number, h: number, z = 0) {
  k.cyl(x, h / 2 - 0.04, z + 0.083, 0.047, 0.055, h + 0.103, dark, 7)
  for (const y of [0.711, 2.806]) k.box(x, y, z + 0.05, 0.117, 0.038, 0.147, dark)
}

export function twinGables(k: Kit, b: Feature) {
  const east = b.id === 'w150902633',
    a = east ? 6.5 : 0
  // Centre both roof halves on the common surveyed datum.
  k.at(0, east ? 0.024 : -0.024, 0, 0, () => {
    const left = east ? 6.5 : 2.104,
      right = east ? 10.925 : 6.5,
      centre = (left + right) / 2
    const section = {
      a,
      b: a + 6.5,
      left,
      right,
      centre,
      depth: 6.63,
      eaves: 3.756,
      ridge: 6.436,
      front: 1.293,
    }
    body(k, section, stock)
    k.at(centre, 0, section.front, 0, () => {
      window(k, 0, 0.84, 1.337, 1.272, 3)
      window(k, 0, 3.397, 0.882, 1.13, 2)
    })
    const door = east ? 11.893 : 1.057
    houseDoor(k, door, 0.068, 'enamel:#202d40', '#30353c', false)
    arch(k, door, 2.212, 1.117)
    k.at(east ? 13 : 0, 0, -3.315, east ? Math.PI / 2 : -Math.PI / 2, () => {
      window(k, 0, 3.311, 0.906, 1.233, 2)
      for (const u of [-1.43, 1.447]) window(k, u, 0.844, 1.021, 1.278, 2)
    })
    pipe(k, east ? 12.841 : 0.185, 3.74)
    if (!east) {
      pipe(k, 6.491, 3.862, 1.293)
      k.at(6.502, 0, -3.285, 0.12, () => stack(k, 0, 0, 5.211, 7.492, gault, 3))
    }
  })
}

function canopy(k: Kit) {
  const timber = 'weatheredOak:#315146'
  houseDoor(k, 0, 0.031, 'enamel:#633f31', timber)
  sheet(
    k,
    [
      [-0.763, 2.375, 0.823],
      [0.763, 2.375, 0.823],
      [0.763, 2.937, 0],
      [-0.763, 2.937, 0],
    ],
    slate
  )
  k.box(0, 2.35, 0.792, 1.559, 0.072, 0.121, timber)
  for (const s of [-1, 1]) {
    k.box(s * 0.667, 2.258, 0.094, 0.092, 0.821, 0.131, timber)
    k.rod(s * 0.669, 1.876, 0.109, s * 0.669, 2.329, 0.718, 0.047, timber, 6)
  }
}

export function sharedGable(k: Kit, b: Feature) {
  const east = b.id === 'w150902639'
  k.at(0, east ? 0.047 : -0.047, 0, 0, () => {
    const section = {
      a: east ? 5.601 : 0,
      b: east ? 11.208 : 5.601,
      left: 4.122,
      right: 9.26,
      centre: 6.691,
      depth: 6.74,
      eaves: 4.022,
      ridge: 6.331,
      front: 0.475,
    }
    body(k, section, gault)
    if (east) {
      k.at(6.722, 0, 0.475, 0, () => {
        window(k, 0, 0.886, 2.11, 1.226, 4)
        window(k, 0, 3.162, 2.152, 1.277, 4, false)
      })
      window(k, 10.357, 0.931, 1.039, 1.178, 2)
      pipe(k, 11.052, 4.044)
      k.at(11.208, 0, -1.577, Math.PI / 2, () => canopy(k))
      k.at(11.208, 0, -4.957, Math.PI / 2, () => window(k, 0, 0.871, 1.299, 1.273, 3))
    } else {
      // The upper western light rises into the pitch below the lead cap.
      k.box(1.947, 4.279, -0.473, 2.409, 0.655, 1.037, gault)
      sheet(
        k,
        [
          [0.643, 4.63, 0.158],
          [3.264, 4.63, 0.158],
          [3.264, 4.836, -1.322],
          [0.643, 4.836, -1.322],
        ],
        slate
      )
      window(k, 1.937, 0.918, 1.898, 1.166, 4)
      k.at(0, 0, 0.049, 0, () => window(k, 1.954, 3.268, 2.138, 1.223, 4, false))
      pipe(k, 0.311, 4.052)
      k.at(0, 0, -1.715, -Math.PI / 2, () => canopy(k))
      k.at(0, 0, -4.685, -Math.PI / 2, () => window(k, 0, 0.927, 1.273, 1.16, 3))
      stack(k, 5.583, -3.376, 5.217, 7.054, stock, 4)
    }
  })
}
