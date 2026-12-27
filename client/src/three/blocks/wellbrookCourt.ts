import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import type { Elevation } from './types'
import { between, girtonRoof, top, type Range } from './girtonRoofs'

// Carter Jonas / BTG Eddisons, August 2026. Pages 3, 4 and 8 show the
// glazed stairs, blue boards, warm brick, blank end and paired hipped roofs.
// Pages 5 and 7 distinguish the four eastern roof bays from the three units.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
// The 11 December 2019 survey shows a lower north extension to Unit 3 and
// single-storey projections on both terraces. Dimensions follow the mapped
// walls. The entrance pods stand outside them, so bring their glass and
// uprights back to the wall and keep the roof overhang above head height.
export const buff = 'stock:#ffdeae'
export const cover = 'slate:#a49a92'
const frame = 'metal:#373639'
const edge = 'metal:#3a3836'
const zinc = 'metal:#a7afbc'
const blue = 'enamel:#00628a'
const panes = ['glass:#423e43', 'glass:#3c3d43', 'glass:#514e50', 'glass:#34363d', 'glass:#46454b']

function strip(k: Kit, x: number, w: number, low: number, high: number, count: number, z: number) {
  const h = high - low,
    mid = low + h / 2
  for (let i = 0; i < count; i++) {
    const c = x + w * ((i + 0.5) / count - 0.5)
    k.box(c, mid, z, w / count, h, 0.052, panes[(i * 3 + Math.round(2 * low)) % panes.length])
  }
  for (let i = 0; i <= count; i++)
    k.box(x + (w - 0.06) * (i / count - 0.5), mid, z + 0.052, 0.066, h, 0.083, frame)
  for (const y of [low + 0.036, high - 0.036]) k.box(x, y, z + 0.06, w, 0.072, 0.098, frame)
}

// Blue directory between glazed door leaves and a full-height side light.
// The model deliberately omits the tenant plates and access information.
function lobby(k: Kit, h: number, entry: number, stair: boolean) {
  const narrow = stair ? 1.38 : 1.52
  const hood = 3.08,
    stairBase = 3.93,
    stairTop = h - 0.53
  const high = hood - 0.12
  strip(k, 0, 4.98, entry, high, 5, 0.034)
  for (const s of [-1, 1]) k.box(s * 2.51, (entry + high) / 2, 0.115, 0.134, high - entry, 0.205, zinc)
  const x = stair ? 0.9 : 0
  k.box(x, (entry + high) / 2, 0.141, 1.65, high - entry, 0.085, blue)
  for (let i = 1; i < 12; i++) k.box(x, entry + ((high - entry) * i) / 12, 0.189, 1.64, 0.013, 0.015, '#2f7e9d')
  const door = stair ? -1.5 : -1.64
  strip(k, door, 0.96, entry, entry + 2.21, 1, 0.118)
  k.box(door + 0.33, entry + 1.13, 0.229, 0.03, 0.64, 0.036, zinc)
  k.box(door, entry + 0.071, 0.194, 0.85, 0.128, 0.058, zinc)
  k.box(door, entry - 0.088, 0.048, 1.28, 0.176, 0.368, 'stone:#d9cbb4')
  k.box(x + 0.21, entry + 1.82, 0.207, 0.85, 0.38, 0.036, '#c7c4ba')
  k.box(x - 0.48, entry + 1.37, 0.206, 0.18, 0.29, 0.045, frame)
  k.box(x - 0.48, entry + 1.4, 0.233, 0.13, 0.08, 0.014, zinc)
  const e = 2.98,
    d = 2.59,
    b = 1.61
  sheet(
    k,
    [
      [-e, hood, d],
      [e, hood, d],
      [narrow, stairBase, b],
      [-narrow, stairBase, b],
    ],
    cover
  )
  k.box(0, hood - 0.1, d, 2 * e + 0.04, 0.2, 0.115, zinc)
  k.box(0, hood - 0.065, d / 2, 2 * e, 0.102, d, '#888580')
  k.box(0, stairBase - 0.053, b / 2, narrow * 2, 0.22, b, frame)
  strip(k, 0, 2 * narrow, stairBase, stairTop, 3, b)
  for (const s of [-1, 1]) {
    sheet(
      k,
      [
        [s * e, hood, s < 0 ? 0 : d],
        [s * e, hood, s < 0 ? d : 0],
        [s * narrow, stairBase, s < 0 ? b : 0],
        [s * narrow, stairBase, s < 0 ? 0 : b],
      ],
      cover
    )
    k.rod(s * e, hood, d, s * narrow, stairBase, b, 0.068, '#82776d', 6)
    k.box(s * e, hood - 0.1, d / 2, 0.094, 0.2, d, zinc)
    k.at(s * narrow, 0, b / 2, (s * Math.PI) / 2, () => strip(k, 0, b, stairBase, stairTop, 2, 0))
    k.box(
      s * narrow,
      (h + stairTop) / 2 - 0.055,
      b / 2,
      0.12,
      0.124,
      Math.hypot(b, h - stairTop),
      edge,
      Math.atan2(h - stairTop, b)
    )
    sheet(
      k,
      [
        [s * narrow, stairTop, b],
        [s * narrow, stairTop, 0],
        [s * narrow, h, 0],
      ],
      frame
    )
  }
  sheet(
    k,
    [
      [-narrow, stairTop, b],
      [narrow, stairTop, b],
      [narrow, h, 0],
      [-narrow, h, 0],
    ],
    cover
  )
}

type Side = 'end' | 'back' | 'party' | 'start' | 'finish' | 'entry' | 'stair' | 'ribbon' | 'abut'
type Course = [from: number, to: number, lights: number]
function elevation(k: Kit, site: Feature, face: Elevation, base: number, side: Side, twoStoreys: boolean) {
  const { w, h } = face
  const l = -w / 2,
    r = w / 2
  if (side === 'party') return
  if (side === 'abut') {
    // Close the tiny step to the southern neighbour behind its own wall.
    k.box(0, (h + base) / 2, -0.115, w, h - base, 0.2, buff)
    return
  }
  const panel = (a: number, b: number, y: number, t: number, material = buff) => {
    if (b - a > 0.001 && t - y > 0.001) k.box((a + b) / 2, (y + t) / 2, -0.103, b - a, t - y, 0.206, material)
  }
  const windows = (runs: Course[], bottom: number, low: number, high: number, top: number) => {
    panel(l, r, bottom, low)
    panel(l, r, high, top)
    let last = l
    for (const [a, b, n] of runs) {
      panel(last, a, low, high)
      strip(k, (a + b) / 2, b - a, low, high, n, -0.119)
      k.box((a + b) / 2, low - 0.049, -0.03, b - a + 0.07, 0.096, 0.225, 'stock:#edd2a4')
      last = b
    }
    panel(last, r, low, high)
  }
  const duct = (x: number) => {
    k.cyl(x, (base + h) / 2, 0.082, 0.049, 0.049, h - base, edge, 7)
    k.box(x, h - 0.17, 0.084, 0.19, 0.24, 0.146, edge)
  }
  if (side === 'end') {
    panel(l, r, base, h)
    for (const s of [-1, 1]) duct(s * w * 0.283)
    k.box(0, 0.21, 0.013, w, 0.096, 0.041, 'stock:#d7b088')
  } else if (!twoStoreys) {
    const cap = h - 0.23
    windows([[l + 0.19, r - 0.19, Math.round(w / 1.11)]], base, 0.83, cap, h)
  } else {
    const port = side === 'entry' || side === 'stair'
    const inset = port ? 2.5 : side === 'back' ? Math.min(4.8, w * 0.265) : 0
    const left = l + 0.36,
      right = r - 0.36
    const count = Math.round((right - left) / 1.07)
    const n = Math.max(1, Math.round((right - inset) / 1.07))
    const bottom: Course[] =
      side === 'start'
        ? [[l + 2.48, right, count - 2]]
        : side === 'finish'
          ? [[left, r - 2.48, count - 2]]
          : inset
            ? [
                [left, -inset, n],
                [inset, right, n],
              ]
            : [[left, right, count]]
    windows(bottom, base, 0.87, 2.5, 3.17)
    windows([[left, right, count]], 3.17, side === 'back' ? h - 1.44 : h - 1.79, h - 0.21, h)
    if (side !== 'start') {
      k.box(l + 0.205, (base + h) / 2, 0.019, 0.245, h - base, 0.056, 'stone:#e9d9c1')
      duct(l + 0.122)
    }
    if (side === 'finish') k.at(r, 0, 0, 0, () => lobby(k, h, threshold(k, site, face, r) + 0.077, false))
    if (port) lobby(k, h, threshold(k, site, face, 0) + 0.077, side === 'stair')
  }
  k.box(0, h - 0.048, 0.039, w, 0.164, 0.25, edge)
}

export function office(
  k: Kit,
  site: Feature,
  range: Range,
  h: number,
  sides: [Side, Side, Side, Side],
  hips: Vec2,
  split?: 'start' | 'end'
) {
  const main = h > 5
  const rise = main ? 1.38 : 0.9
  walls(k, site, h, (face, base, i) => elevation(k, site, face, base, sides[i], main), range)
  // The flat centre of the low north wing shows from above. All the
  // shallow, glazed rear bays have three slopes meeting the upper wall.
  if (!main && sides[2] === 'end') {
    const c = between(between(range[0], range[1], 0.5), between(range[2], range[3], 0.5), 0.5)
    const well = range.map((p) => top(between(p, c, 0.56), h + rise))
    sheet(k, well, '#4d4846')
    range.forEach((p, i) => {
      const j = (i + 1) % 4
      sheet(k, [top(p, h), top(range[j], h), well[j], well[i]], cover)
      k.rod(...top(p, h), ...well[i], 0.074, '#76675a', 6)
    })
  } else {
    const [a, b, c, d] = range
    const cap: Range = main ? range : [a, b, between(b, c, 1.075), between(a, d, 1.075)]
    girtonRoof(k, cap, h, rise, hips, cover, main ? 0.5 : 1)
  }
  if (!main || split === 'start') return
  const centre = between(
    between(range[0], range[3], 0.5),
    between(range[1], range[2], 0.5),
    split === 'end' ? 0.83 : 0.46
  )
  for (const d of [-0.78, -0.19, 0.56]) {
    k.cyl(centre[0] + d, h + 1.45, centre[1] - 0.83, 0.14, 0.14, 0.83, zinc, 7)
    k.cyl(centre[0] + d, h + 1.91, centre[1] - 0.83, 0.17, 0.17, 0.099, edge, 7)
  }
}
