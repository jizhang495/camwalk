import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pantileUV, sheet, type P3 } from '../regional/placeParts'
import { panel, windowGlass } from '../wallPanel'
import { foldedPane } from './collegeGlazing'

export const lime = 'render:#f2eee6'
const tar = 'paintedStock:#29282a'
const white = '#e8e7e0'

// Yorkshire sashes slide sideways. The middle meeting stile is heavier
// than the bars, and the second leaf runs just behind the first.
export function lights(k: Kit, x: number, top: number, w: number, h: number, columns = 4, paint = white) {
  const y = top - h / 2
  const seed = Math.round(10 * x + top)
  k.box(x, y, 0.016, w + 0.074, h + 0.076, 0.055, '#756f61')
  for (const sign of [-1, 1]) {
    const z = 0.063 + sign * 0.008
    const left = x + (sign * w) / 4
    windowGlass(k, left, y, z, w / 2, h, seed)
    if (top < 2.4 && w > 1 && seed % 3 !== 1 && seed % 7 !== 1) {
      const span = w * (seed % 2 ? 0.11 : 0.16)
      foldedPane(k, sign < 0 ? x - w / 2 : x + w / 2 - span, y, z + 0.008, span, h, 'glass:#b7b1a4')
    }
    for (let col = 1; col < columns / 2; col++) {
      panel(k, left + w * (col / columns - 0.25), y, z + 0.016, 0.023, h, paint)
    }
    for (const dy of [-1, 1]) panel(k, left, y + (dy * h) / 6, z + 0.017, w / 2, 0.025, paint)
    k.box(x + (sign * w) / 2, y, 0.078, 0.051, h + 0.045, 0.065, paint)
    k.box(x, y + (sign * h) / 2, 0.08, w + 0.077, 0.048, 0.07, paint)
  }
  k.box(x, y, 0.087, 0.055, h, 0.066, paint)
  k.box(x, top - h - 0.041, 0.08, w + 0.15, 0.047, 0.165, paint)
}

export function wall(k: Kit, left: number, right: number, top: number, base = 0.28) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, (top + base) / 2, -0.087, w + 0.025, top - base, 0.174, lime)
  k.box(x, (base - 0.61) / 2, -0.086, w + 0.032, base + 0.61, 0.19, tar)
}

export function boardedDoor(k: Kit, x: number) {
  const paint = '#425044'
  k.box(x, 1.046, 0.031, 1.049, 2.097, 0.084, '#282a28')
  for (let i = 0; i < 6; i++) k.box(x + (i - 2.5) * 0.141, 1.039, 0.082, 0.133, 1.977, 0.049, paint)
  for (const dir of [-1, 1]) k.box(x + dir * 0.471, 1.03, 0.089, 0.085, 2.048, 0.074, paint)
  k.box(x, 2.064, 0.085, 1.07, 0.094, 0.116, paint)
  k.cyl(x + 0.342, 0.981, 0.144, 0.037, 0.037, 0.05, 'metal:#a68e64', 8, Math.PI / 2)
  k.box(x, -0.05, 0.092, 1.099, 0.197, 0.223, 'stone:#b8b3a7')
}

export function entrance(k: Kit, x: number, floor: number, paint: string) {
  k.box(x, floor + 1.013, 0.022, 1.02, 2.07, 0.068, '#342f29')
  k.box(x, floor + 1, 0.059, 0.86, 1.99, 0.047, paint)
  for (const sign of [-1, 1]) {
    k.box(x + sign * 0.469, floor + 1.01, 0.072, 0.071, 2.02, 0.088, paint)
    for (const [height, h] of [
      [0.46, 0.626],
      [1.226, 0.661],
      [1.783, 0.254],
    ]) {
      const u = x + sign * 0.179
      panel(k, u, floor + height, 0.091, 0.294, h, '#242724')
      panel(k, u, floor + height, 0.097, 0.241, h - 0.052, paint)
    }
  }
  k.box(x, floor + 2.034, 0.075, 1.054, 0.082, 0.132, paint)
  k.box(x, floor + 0.87, 0.116, 0.24, 0.055, 0.039, 'metal:#9b8563')
  k.cyl(x + 0.324, floor + 1.025, 0.147, 0.038, 0.038, 0.058, 'metal:#a08d70', 8, Math.PI / 2)
  k.box(x, floor - 0.108, 0.094, 0.984, 0.216, 0.253, 'stone:#bfbbad')
}

// Y and Z of the low edge and of the ridge, in local wall coordinates.
// Cut the slope away completely around each window. The hood climbs
// from the window head to the surrounding pitch.
type Hood = { x: number; width: number; face: number; head: number; peak?: number; frame?: string }
export function slope(
  k: Kit,
  left: number,
  right: number,
  low: Vec2,
  high: Vec2,
  finish: string,
  hoods: Hood[] = []
) {
  const [foot, edge] = low
  const [ridge, back] = high
  const straw = finish.startsWith('thatch:')
  const z = (y: number) => edge + ((back - edge) * (y - foot)) / (ridge - foot)
  const uv = (x: number, y: number): Vec2 => {
    const v = Math.hypot(y - foot, z(y) - edge)
    return straw ? [x, v] : pantileUV(x / 0.22, v)
  }
  function strip(a: number, b: number, y = foot) {
    const p: P3 = [a, y, z(y)],
      q: P3 = [b, ridge, back]
    k.tri(p, [b, y, z(y)], q, finish, [uv(a, y), uv(b, y), uv(b, ridge)])
    k.tri(p, q, [a, ridge, back], finish, [uv(a, y), uv(b, ridge), uv(a, ridge)])
    if (y !== foot) return
    if (!straw) k.box((a + b) / 2, foot - 0.04, edge - 0.47, b - a, 0.078, 0.934, '#38352e')
  }
  function roll(a: number, b: number) {
    // Roll the eave under and back to the wall in short facets.
    const profile: Vec2[] = [
      [foot, edge],
      [foot - 0.135, edge + 0.032],
      [foot - 0.251, edge - 0.038],
      [foot - 0.299, edge - 0.174],
      [foot - 0.297, -0.145],
      [foot, -0.145],
    ]
    const point = (x: number, i: number): P3 => [x, ...profile[i]]
    for (let i = 1; i < profile.length; i++) {
      sheet(
        k,
        [point(a, i), point(b, i), point(b, i - 1), point(a, i - 1)],
        i >= 4 ? '#473f34' : 'thatch:#5e5446'
      )
      if (i === 1) continue
      for (const x of [a, b]) k.tri(point(x, 0), point(x, i - 1), point(x, i), '#514539')
    }
  }
  let from = left
  let eave = left
  for (const [index, { x, width, face, head, peak = 0, frame }] of hoods.entries()) {
    const a = x - width / 2,
      b = x + width / 2
    const depth = straw ? 0.226 : 0.082
    const top = head + depth
    const join = top + Math.max(0.51, peak + 0.2)
    const front = straw ? face + 0.347 : face + 0.26
    // The straw bends up over each hood. Leave half the gap for the next
    // shoulder, including where two dormers are close to a gable.
    const next = hoods[index + 1]
    const limit = next ? next.x - next.width / 2 : right
    const start = straw ? a - Math.min(0.508, (a - from) * 0.67) : a
    const stop = straw ? b + Math.min(0.508, (limit - b) * 0.49) : b
    strip(from, start)
    strip(start, stop, join)
    if (straw) roll(eave, a)
    const shoulder = (u: number): P3 => [u, top, front]
    const centre: P3 = [x, top + peak, front + 0.043]
    const end: P3 = [x, join, z(join)]
    for (const side of [-1, 1]) {
      const u = x + (side * width) / 2
      const p = shoulder(u),
        q: P3 = [u, join, z(join)]
      const hood = side === 1 ? [centre, p, q, end] : [p, centre, end, q]
      if (peak > 0.2) {
        // The pointed dormer at No. 10 folds back into the main pitch.
        // Give the two planes their own straw direction.
        sheet(k, [hood[0], hood[1], hood[2]], finish)
        sheet(k, [hood[2], hood[3], hood[0]], finish)
      } else sheet(k, hood, finish)
      const lower: P3 = [u, head, front],
        mid: P3 = [x, head + peak, centre[2]]
      sheet(
        k,
        side === 1 ? [mid, lower, p, centre] : [lower, mid, centre, p],
        straw ? 'thatch:#514539' : '#4b423b'
      )
      // The cut straw returns into the opening on both sides. Pantile
      // dormers have a rendered cheek and a thin, straight verge.
      const sill: P3 = [u, foot, edge]
      const inner: P3 = [u, foot, face]
      if (straw) {
        const v = side === 1 ? stop : start
        const lower: P3 = [v, foot, edge],
          upper: P3 = [v, join, z(join)]
        for (const piece of [
          [sill, lower, p],
          [lower, upper, p],
          [upper, q, p],
        ])
          sheet(k, side === 1 ? piece : piece.reverse(), finish)
      }
      const cheek = straw ? 'thatch:#40382f' : lime
      const border = [inner, sill, p, q]
      sheet(k, side === 1 ? border : border.reverse(), cheek)
      const soffit = [mid, lower, [u, head, face] as P3, [x, head + peak, face] as P3]
      sheet(k, side === 1 ? soffit.reverse() : soffit, '#453d31')
    }
    k.box(x, (head + foot - 0.36) / 2, face - 0.106, width - 0.022, head - foot + 0.36, 0.212, lime)
    if (peak) k.tri([a, head, face], [b, head, face], [x, head + peak, face], lime)
    k.at(x, 0, face, 0, () => lights(k, 0, head - 0.085, width - 0.145, 0.918, 4, frame))
    from = stop
    eave = b
  }
  strip(from, right)
  if (straw) roll(eave, right)
}

export function ridge(
  k: Kit,
  left: number,
  right: number,
  low: Vec2,
  high: Vec2,
  stackX: number,
  spars: boolean
) {
  const [y, z] = high
  const angle = Math.atan2(y - low[0], low[1] - z)
  const lip = (u: number, v: number, t = 0.112): P3 => [
    u,
    y - v * Math.sin(angle) + t * Math.cos(angle),
    z + v * Math.cos(angle) + t * Math.sin(angle),
  ]
  const top = 'thatch:#665a4c'
  const [x, h, d] = lip((left + right) / 2, 0.39, 0.037)
  k.box(x, h, d, right - left, 0.14, 0.78, '#463c32', angle)
  sheet(k, [lip(left, 0.78), lip(right, 0.78), lip(right, 0), lip(left, 0)], top)
  const arr = [-1, -0.83, -0.52, 0, 0.52, 0.83, 1]
  for (let i = 1; i < arr.length; i++) {
    const a = arr[i - 1],
      b = arr[i]
    const v = (t: number) => 0.78 + 0.56 * Math.sqrt(1 - t * t)
    const points: Vec2[] = [
      [stackX + a, v(a)],
      [stackX + b, v(b)],
      [stackX, 0.78],
    ]
    k.tri(lip(...points[0]), lip(...points[1]), lip(...points[2]), top, points)
    sheet(
      k,
      [lip(stackX + a, v(a), 0), lip(stackX + b, v(b), 0), lip(stackX + b, v(b)), lip(stackX + a, v(a))],
      '#453c32'
    )
  }
  if (spars) {
    const n = Math.round((right - left) / 0.49)
    for (let i = 0; i < n; i++) {
      const mid = left + ((i + 0.5) * (right - left)) / n
      for (const dir of [-1, 1]) {
        const t = 0.13 + dir * 0.006
        const a = mid - dir * 0.21,
          b = mid + dir * 0.21
        sheet(
          k,
          [lip(a, 0.62, t), lip(a + 0.028, 0.62, t), lip(b + 0.028, 0.105, t), lip(b, 0.105, t)],
          '#ab997d'
        )
      }
    }
  }
}

export function run(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at(a[0], 0, a[1], Math.atan2(-dz, dx), () => paint(Math.hypot(dx, dz)))
}

const grey = 'stock:#b5b2aa'
export function stack(k: Kit, x: number, z: number, top: number, pots: number, brick = grey) {
  const width = 0.36 + Math.max(1, pots) * 0.273
  k.box(x, top - 1.24, z, width, 2.48, 0.68, brick)
  k.box(x, top - 0.19, z, width + 0.09, 0.106, 0.77, brick)
  k.box(x, top - 0.082, z, width + 0.045, 0.17, 0.738, 'stock:#beb8ac')
  for (let i = 0; i < pots; i++) {
    const u = x + 0.315 * (i - (pots - 1) / 2)
    k.cyl(u, top + 0.081, z, 0.104, 0.125, 0.181, '#ac7355', 8)
    k.cyl(u, top + 0.175, z, 0.132, 0.132, 0.051, '#b77858', 8)
    k.cyl(u, top + 0.205, z, 0.092, 0.092, 0.015, '#463931', 8)
  }
}
