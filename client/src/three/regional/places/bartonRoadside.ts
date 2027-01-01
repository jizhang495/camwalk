import type { Feature } from '../../../geo'
import { plainSash } from '../../blocks/sashWindow'
import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { deck, opening } from '../accordiaParts'
import { atFront, roof, side } from '../bartonCloseParts'
import { coat, soldiers } from '../homeFinish'
import { pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { along, glazed, stack, threshold, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { fence, gardens, gate } from './plans/bartonRoadside'

// The Millington Road corner. Heights and roof breaks taken from the EA
// survey of TL4055. The two photographs in Street Appraisal Area B, p.13:
// https://www.greatercambridgeplanning.org/media/gzmdolnk/south-newnham-street-appraisal-area-b.pdf#page=13
// Smb1001, 22 January 2022, for the west face, gate and clipped hedge:
// https://commons.wikimedia.org/wiki/File:1_Millington_Road,_Cambridge.jpg
const red = coat('brick:#ab6c4f:#c2a37e:0.72').tint,
  clay = 'agedClay:#604437',
  ridgeTile = 'agedClay:#94573d',
  ivory = '#ede7d6',
  iron = 'metal:#2f302d',
  lead = 'metal:#74797b',
  stone = 'stone:#ede6d5'

// The wider sashes have four panes across, the pair on the left have
// three. Each half is three panes high, with the top sash sliding outside.
function sash(k: Kit, w: number, h: number, lights: number, seed: number) {
  for (const s of [-1, 1]) {
    const y = (s * h) / 4 + h / 2,
      z = s > 0 ? 0.044 : 0.018
    windowGlass(k, 0, y, z, w - 0.085, h / 2 - 0.05, seed, s < 0)
    k.box((s * (w - 0.05)) / 2, h / 2, 0.031, 0.05, h, 0.076, ivory)
    k.box(0, h / 2 + (s * (h - 0.06)) / 2, 0.032, w - 0.09, 0.06, 0.075, ivory)
    for (let i = 1; i < lights; i++)
      panel(k, (i / lights - 0.5) * (w - 0.09), y, z + 0.016, 0.021, h / 2 - 0.053, ivory)
    for (const t of [-1, 1]) panel(k, 0, y + (t * (h / 2 - 0.072)) / 6, z + 0.014, w - 0.09, 0.02, ivory)
  }
  k.box(0, h / 2, 0.039, w, 0.064, 0.082, ivory)
}

/** Splayed upright brickwork above the opening. */
function arch(k: Kit, x: number, top: number, w: number) {
  const l = x - w / 2,
    r = x + w / 2
  soldiers(
    k,
    [
      [l, top, 0.012],
      [r, top, 0.012],
      [r + 0.128, top + 0.3, 0.012],
      [l - 0.128, top + 0.3, 0.012],
    ],
    coat('brick:#a9644b:#b78767:0.53'),
    0.3,
    0,
    w
  )
}

/** Paired windows share a projecting stone sill. */
function pair(k: Kit, x: number, y: number, w: number, count = 2): Opening[] {
  const span = count * w + (count - 1) * 0.28
  k.box(x, y - 0.043, 0, span + 0.21, 0.086, 0.29, stone)
  return Array.from({ length: count }, (_, i) => {
    const u = x + (i - (count - 1) / 2) * (w + 0.28)
    arch(k, u, y + 1.59, w)
    return opening(u, y, w, 1.59, (k, w, h) => sash(k, w, h, w < 0.91 ? 3 : 4, u * 11 + y), 0.13)
  })
}

/** The door, its side light and a lantern under the curved canopy. */
function porch(k: Kit, w: number, h: number) {
  const green = '#1a5941',
    brass = 'metal:#c3a261'
  k.box(0, h / 2, 0, w, h, 0.045, ivory)
  k.box(0.41, h / 2, 0.026, 0.98, h - 0.07, 0.056, green)
  for (const x of [0.18, 0.64]) {
    for (const y of [0.48, 1.71]) {
      k.box(x, y, 0.066, 0.35, 0.7, 0.04, '#0d3729')
      k.box(x, y, 0.085, 0.29, 0.64, 0.03, green)
    }
  }
  k.box(0.41, 1.1, 0.073, 0.79, 0.31, 0.05, green)
  k.box(0.41, 1.07, 0.107, 0.25, 0.065, 0.028, brass)
  k.box(-0.03, 1.03, 0.087, 0.055, 0.09, 0.076, brass)
  panel(k, -0.505, 0.39, 0.03, 0.8, 0.78, red)
  windowGlass(k, -0.51, 1.525, 0.039, 0.667, 1.342, 6)
  for (const u of [-0.622, -0.398]) k.box(u, 1.525, 0.051, 0.023, 1.342, 0.031, ivory)
  for (const y of [1.19, 1.525, 1.86]) k.box(-0.51, y, 0.05, 0.668, 0.022, 0.03, ivory)
  k.box(-0.51, 0.799, 0.066, 0.808, 0.092, 0.099, ivory)
  k.box(0, -0.124, 0.39, w + 0.11, 0.25, 0.77, stone)
  for (const s of [-1, 1]) {
    const u = s * 1.16
    k.box(u, 2.27, 0.49, 0.18, 0.11, 0.77, ivory)
    k.box(u, 2.02, 0.207, 0.13, 0.44, 0.13, ivory)
    k.rod(u, 1.81, 0.22, u, 2.13, 0.41, 0.077, ivory, 6)
    k.rod(u, 2.09, 0.39, u, 2.25, 0.82, 0.068, ivory, 6)
  }
  const edge = (i: number) => {
    const t = (Math.PI * i) / 16
    return [-1.214 * Math.cos(t), 2.32 + 0.787 * Math.sin(t)]
  }
  for (let i = 0; i < 16; i++) {
    const [a, b] = edge(i),
      [c, d] = edge(i + 1)
    const x = (a + c) / 2,
      y = (b + d) / 2,
      run = Math.hypot(c - a, d - b),
      slope = Math.atan2(d - b, c - a)
    k.box(x, y, 0.49, run + 0.025, 0.119, 0.8, ivory, 0, 0, slope)
    k.box(x, y + 0.061, 0.5, run + 0.016, 0.033, 0.83, lead, 0, 0, slope)
  }
  k.rod(0, 2.51, 0.73, 0, 3.05, 0.73, 0.009, brass, 5)
  k.cyl(0, 2.42, 0.73, 0.081, 0.063, 0.18, '#efd6a9', 6)
  k.cyl(0, 2.54, 0.73, 0.019, 0.087, 0.07, brass, 6)
  for (const x of [-0.061, 0, 0.061]) k.box(x, 2.419, 0.796, 0.01, 0.191, 0.016, brass)
  k.cyl(0, 2.323, 0.73, 0.073, 0.067, 0.025, brass, 6)
}

function dentils(k: Kit, w: number, top: number) {
  const n = Math.round(w / 0.238)
  k.box(w / 2, top - 0.31, 0.036, w + 0.05, 0.075, 0.103, red)
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, top - 0.217, 0.055, 0.114, 0.086, 0.146, red)
}

function ramseyRoof(k: Kit) {
  const hipped = { wall: red, trim: ivory, finish: clay, over: 0.185 }
  roof(k, [0, 11.1, 0, 9.9], { ...hipped, eaves: 6.81, ridge: 10.58, hips: [4.5, 4.5] })
  roof(k, [6.48, 10.68, -0.55, 3.94], { ...hipped, eaves: 6.97, ridge: 9.02, hips: [1.98, 1.65] }, true)
  for (const x of [6.33, 10.83]) k.rod(x, 6.84, 0.69, 8.58, 9.05, -1.43, 0.073, ridgeTile, 6)
  k.rod(-0.15, 6.689, 0.285, 6.45, 6.689, 0.285, 0.071, '#c9c5b9', 8)
  k.rod(6.28, 6.814, 0.791, 10.87, 6.814, 0.791, 0.065, '#c9c5b9', 8)
  const pitch = Math.atan2(3.77, 4.95)
  k.box(3.61, 9.169, -3.064, 0.796, 0.079, 0.966, lead, pitch)
  k.box(3.61, 9.205, -3.038, 0.674, 0.032, 0.848, 'glass:#4a5a65', pitch)
  // White dormer with two small opening lights between fixed side lights.
  k.at(5.82, 0, -0.85, 0, () => {
    k.box(0, 8.03, -1.18, 2.11, 1.66, 2.36, ivory)
    for (const x of [-0.785, -0.286, 0.286, 0.785])
      k.at(x, 7.32, 0.012, 0, () => sash(k, Math.abs(x) > 0.5 ? 0.415 : 0.55, 1.305, 2, 11))
    k.box(0, 7.245, 0.018, 2.27, 0.083, 0.18, ivory)
    roof(k, [-1.07, 1.07, 0, 2.52], { ...hipped, eaves: 8.86, ridge: 9.985, hips: [1, 0.68], over: 0.12 }, true)
    for (const x of [-1.18, 1.18]) k.rod(x, 8.756, 0.098, 0, 10.031, -1, 0.055, ridgeTile, 6)
  })
  k.at(0.72, 0, -2.55, Math.PI / 2, () => {
    stack(k, 0, 0, 6.41, 11.18, red, 4)
    k.box(0, 10.936, 0, 1.579, 0.074, 0.692, red)
  })
  stack(k, 8.53, -4.43, 8.06, 11.48, red, 2)
}

function ramsey(k: Kit, site: Feature) {
  walls(k, site, 6.81, ({ w, h }, base, i) => {
    if (i === 3) return
    if (i === 2) {
      const lights = [0.78, 4.25].flatMap((y) => [-2.79, 0, 2.79].flatMap((x) => pair(k, x, y, 0.97, 1)))
      pierced(k, [-w / 2, w / 2], [base, h], red, lights)
      k.at(-w / 2, 0, 0, 0, () => dentils(k, w, 6.65))
      k.cyl(1.42, 3.327, 0.108, 0.045, 0.045, 6.84, '#b0aeaa', 7)
    } else {
      panel(k, 0, (base + h) / 2, 0, w, h - base, red)
      for (const x of [-w * 0.28, 0, w * 0.28])
        for (const y of [1.61, 5.045]) {
          plainSash(k, x, y, 0, 1.01, 1.58)
          k.box(x, y - 0.84, 0.045, 1.15, 0.09, 0.16, stone)
        }
    }
    k.box(0, 0.19, 0.016, w, 0.22, 0.05, 'brick:#844c3a')
  })
  atFront(k, site, 3, () => {
    const left = 6.48,
      right = 10.68,
      base = -0.44
    const lights = [0.84, 4.25].flatMap((y) => pair(k, 2.32, y, 0.852))
    lights.push(...pair(k, 5.35, 4.25, 0.96, 1), opening(5.22, 0.12, 1.854, 2.31, porch, 0.165))
    pierced(k, [0, left], [base, 6.81], red, lights)
    arch(k, 5.22, 2.43, 1.854)
    dentils(k, left, 6.65)
    k.box(1.64, 4.013, 0.024, 1.24, 0.172, 0.048, iron)
    k.sign(1.64, 4.013, 0.053, 1.216, 0.143, 'Millington Road', '#252527', ivory, 0, {
      font: 'Georgia',
      smallCaps: true,
      border: false,
    })
    k.sign(6.32, 1.34, 0.027, 0.285, 0.161, 'No. 1', '#273539', ivory)
    k.cyl(6.461, 3.28, 0.59, 0.051, 0.051, 6.72, lead, 8)
    // The right-hand two windows project together under a separate hip.
    for (const x of [left, right]) {
      const from = x === left ? 0 : -0.55
      side(k, [x, from], [x, -0.55 - from], (w) => panel(k, w / 2, (base + 6.97) / 2, 0, w, 6.97 - base, red))
    }
    pierced(k, [right, 11.1], [base, 6.81], red)
    k.at(left, 0, 0.55, 0, () => {
      const lights = [0.84, 4.31].flatMap((y) => pair(k, 2.1, y, 1.01))
      pierced(k, [0, right - left], [base, 6.97], red, lights)
      dentils(k, right - left, 6.81)
    })
    ramseyRoof(k)
  })
}

const white = 'paintedStock:#e8e4d8',
  timber = '#49382c',
  trim = '#eeede6'

/** White frames around broad pivoting lights, with a narrow ventilator. */
function pivot(seed: number): NonNullable<Opening['fill']> {
  return (k, w, h, d) => {
    const n = w > 2.7 ? 3 : w > 1.85 ? 2 : 1
    panel(k, 0, h / 2, 0.001, w, h, trim)
    const step = (w - 0.066) / n
    for (let i = 0; i < n; i++) {
      const x = step * (i - (n - 1) / 2)
      windowGlass(k, x, h / 2, 0.014, step - 0.078, h - 0.134, seed + i)
      if (i) k.box(x - step / 2, h / 2, 0.033, 0.077, h, 0.052, trim)
    }
    if (n === 1 && h > 1.07) k.box(0, h * 0.736, 0.029, w, 0.06, 0.052, trim)
    k.box(0, 0.016, d / 2 + 0.016, w, 0.044, d + 0.04, trim)
  }
}

/** The common entrances face the drive. The canopy framing is estimated
 * from the appraisal's description, not visible on the east flank. */
function lobby(k: Kit, w: number, h: number, d: number) {
  glazed(k, 0, 0, w, h, { lights: 2, transom: 0.83, frame: timber, sill: '' })
  k.box(0.13, 1, 0.092, 0.029, 0.39, 0.05, trim)
  k.box(-w / 2 - 0.125, 1.28, d + 0.024, 0.14, 0.24, 0.065, lead)
  k.box(0, -0.103, d + 0.5, w + 0.31, 0.21, 1.05, 'castConcrete:#b1a99b')
  k.at(0, 0, d, 0, () => {
    roof(
      k,
      [-1.19, 1.19, -1.07, 0.04],
      {
        eaves: 2.38,
        ridge: 2.94,
        wall: ivory,
        finish: 'slate:#624e45',
        trim: timber,
        over: 0.135,
        verge: 0.11,
      },
      true
    )
    k.box(0, 2.325, 0.53, 2.4, 0.126, 1.09, timber)
    k.box(0, 2.602, 1.091, 0.094, 0.501, 0.076, timber)
    for (const s of [-1, 1]) k.rod(s * 1.01, 1.89, 0, s * 1.01, 2.3, 0.84, 0.061, timber, 4)
  })
}

// Metres along a wall from its left end, opening width and kind. The
// Millington Road flank is visible. Bay spacings elsewhere are estimates.
type Bay = [number, number, ('high' | 'lobby' | 'garden')?]
function bays(east: boolean, i: number, w: number): Bay[] {
  if (east) {
    if (i === 2)
      return [
        [2.39, 1.28, 'high'],
        [4.15, 0.77, 'high'],
      ]
    if (i === 4)
      return [
        [1.25, 1.43],
        [3.43, 0.94],
        [6.34, 2.55],
        [9.69, 2.22],
      ]
    if (i === 5)
      return [
        [1.93, 2.15],
        [4.57, 1.32],
        [6.22, 0.87, 'high'],
        [7.91, 1.49],
      ]
    if (i === 8)
      return [
        [1.99, 2.42],
        [5.29, 1.78, 'lobby'],
        [8.58, 2.26],
        [11.71, 1.53],
        [15.2, 2.98, 'garden'],
      ]
    if (i === 9)
      return [
        [1.81, 2.04],
        [5.38, 2.88, 'garden'],
      ]
    return []
  }
  if (i === 1)
    return Array.from({ length: 9 }, (_, n): Bay => {
      const x = ((n + 0.5) * w) / 9
      return n === 2 || n === 6 ? [x, 1.77, 'lobby'] : [x, n % 2 ? 2.08 : 2.59]
    })
  if (i === 3)
    return Array.from(
      { length: 8 },
      (_, n): Bay => [((n + 0.5) * w) / 8, n % 2 ? 2.97 : 2.09, n % 2 ? 'garden' : undefined]
    )
  return [
    [2.25, 1.62],
    [4.8, 0.97, 'high'],
    [7.36, 2.18],
  ]
}

function lodge(k: Kit, site: Feature) {
  const east = site.id === 'w175103919',
    levels = east ? 4 : 3,
    step = east ? 2.67 : 2.74,
    top = step * levels + 0.13,
    brick = coat(east ? 'brick:#835943:#978069:0.69' : 'brick:#916550:#a99276:0.65').tint
  walls(k, site, top, (wall, base, i) => {
    const { w } = wall
    const lights: Opening[] = []
    for (const [u, wide, kind] of bays(east, i, w)) {
      const x = u - w / 2
      for (let n = 0; n < levels; n++) {
        if (kind === 'lobby' && n === 0) {
          lights.push(opening(x, threshold(k, site, wall, x) + 0.065, wide, 2.17, lobby, 0.203, white))
          continue
        }
        const low = kind === 'garden' && n === 0 ? 0.14 : kind === 'high' ? 1.38 : 0.803
        lights.push(
          opening(x, n * step + low, wide, 2.21 - low, pivot(17 * i + 9 * u + n * 3), 0.122, n ? brick : white)
        )
      }
    }
    pierced(k, [-w / 2, w / 2], [base, top], brick, lights, [[base, step, white]])
    for (let n = 1; n < levels; n++) k.box(0, n * step, 0.009, w + 0.042, 0.092, 0.088, 'castConcrete:#b9b5aa')
    k.box(0, top - 0.044, 0, w + 0.073, 0.145, 0.132, lead)
    if (w > 6) k.cyl(-w / 2 + 0.16, top / 2, 0.088, 0.046, 0.046, top + 0.37, iron, 7)
  })
  deck(k, site.points, top, 'matte:#686865')
}

function* paint(k: Kit) {
  yield* paintYard(k, gardens)
  // Keep daylight between the silvered boards. The hedge is clipped just
  // above the top rail, with the same break as the pedestrian gate.
  const wood = ['#948c75', '#aaa08a', '#86826f', '#9c927b']
  for (const line of fence) {
    along(k, line, 1.92, (w, j, last) => {
      for (const y of [0.17, 1.08]) k.box(0, y, -0.035, w, 0.07, 0.044, wood[2])
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.61, -0.056, 0.089, 1.36, 0.082, wood[2])
      const count = Math.round(w / 0.146)
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count - 0.5) * w,
          tone = wood[(3 * i + j) % 4]
        k.box(x, 0.628, 0.005, 0.084, 1.179, 0.028, tone)
        k.tri([x - 0.042, 1.216, 0.019], [x + 0.042, 1.216, 0.019], [x, 1.257, 0.019], tone)
      }
    })
    yield
  }
  along(k, gate, 2, (w) => {
    for (const y of [0.066, 0.36, 1.07, 1.18]) k.box(0, y, 0, w, 0.023, 0.021, iron)
    for (let i = -4; i <= 4; i++) {
      k.box(i * 0.113, 0.651, 0, 0.014, 1.202, 0.019, iron)
      k.cyl(i * 0.113, 1.274, 0, 0.002, 0.025, 0.075, iron, 4)
    }
    k.box(-0.444, 1.038, 0.012, 0.123, 0.066, 0.041, iron)
  })
}

export default {
  paint,
  homes: { w174922648: ramsey, w175103919: lodge, w48799736: lodge },
} satisfies Place
