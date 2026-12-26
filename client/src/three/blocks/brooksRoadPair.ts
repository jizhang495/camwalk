import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { light, pierced, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'

// The first pair south of the church shares one hipped roof. The first
// floor band runs round each end and the bays have separate tiled caps.
// https://commons.wikimedia.org/wiki/File:Brooks_Road_in_February_-_geograph.org.uk_-_4358660.jpg
// https://commons.wikimedia.org/wiki/File:Ring_road_traffic_-_geograph.org.uk_-_8226514.jpg
export const tiles = 'slate:#bc9582'
export const rise = 2.68
const trim = '#efece3',
  gutter = 'metal:#383636',
  cap = '#936955'
const band = 'stock:#d4b58b'
type Hand = -1 | 1 // outer end as seen from Brooks Road

function hip(k: Kit, hand: Hand, h: number) {
  // The two mapped fronts span (6.1, -9.5) m. Align their roof halves
  // about the midpoint of the party wall, allowing 16 cm for the eaves.
  const end = hand * 5.81,
    d = 3.89,
    ridge = h + rise,
    tip = hand * 1.92
  const peak: P3 = [tip, ridge, 0]
  const corner = (side: number): P3 => [end, h, side * d]
  for (const side of [-1, 1]) {
    const p = corner(side)
    const slope: P3[] = [[0, h, p[2]], p, peak, [0, ridge, 0]]
    sheet(k, hand === side ? slope : [p, slope[0], slope[3], peak], tiles)
    k.rod(end, h + 0.018, p[2], tip, ridge + 0.018, 0, 0.074, cap, 6)
    k.box(end / 2, h - 0.062, side * (d - 0.115), Math.abs(end), 0.13, 0.23, trim)
    k.box(end / 2, h - 0.025, side * (d + 0.045), Math.abs(end), 0.096, 0.115, gutter)
  }
  sheet(k, [corner(hand), corner(-hand), peak], tiles)
  k.box(end - hand * 0.115, h - 0.062, 0, 0.23, 0.13, 2 * (d - 0.23), trim)
  k.box(end + hand * 0.045, h - 0.025, 0, 0.115, 0.096, 2 * (d + 0.2), gutter)
  k.rod(0, ridge + 0.018, 0, tip, ridge + 0.018, 0, 0.085, cap, 6)
  if (hand < 0) return
  // Shared red stack, with a corbelled head and short clay terminals.
  k.box(0, ridge + 0.25, 0, 0.92, 1.33, 0.69, 'brick:#d89877')
  k.box(0, ridge + 0.91, 0, 1.01, 0.11, 0.79, 'brick:#c3967d')
  k.box(0, ridge + 1, 0, 0.96, 0.07, 0.73, 'stone:#c3af94')
  for (const x of [-0.29, 0, 0.29]) k.cyl(x, ridge + 1.105, 0, 0.101, 0.118, 0.17, '#a67154', 7)
}

// Timber casements have a small opening light in just one leaf.
function casement(
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  vent: number,
  tint: string
): Opening {
  return {
    x,
    y,
    w,
    h,
    deep: 0.165,
    plain: true,
    fill(k, w, h, deep) {
      light({ frame: trim, cols, tint, sill: false })(k, w, h, deep)
      if (vent) k.box(vent * w * (0.5 - 0.5 / cols), h - 0.35, 0.041, w / cols - 0.072, 0.058, 0.071, trim)
      k.box(0, -0.052, deep / 2 + 0.05, w + 0.1, 0.088, deep + 0.08, 'stone:#e5dbc8')
    },
  }
}

function entry(x: number, foot: number, paint: string, back = false): Opening {
  return {
    x,
    y: foot + 0.115,
    w: 1.01,
    h: 2.08,
    deep: 0.195,
    fill(k, w, h, deep) {
      const leaf = w - 0.135
      panel(k, 0, h / 2, 0, w, h, trim)
      k.box(0, 1.022, 0.04, leaf, 1.982, 0.067, paint)
      const glass = back ? 'glass:#728084' : 'glass:#48525a'
      for (const side of [-1, 1]) {
        const dx = side * 0.194
        k.box(dx, 0.519, 0.088, 0.314, 0.714, 0.045, paint)
        k.box(dx, 1.49, 0.088, 0.312, 0.808, 0.045, paint)
        panel(k, dx, 1.49, 0.119, 0.257, back ? 0.748 : 0.54, glass)
      }
      k.box(0.331, 0.971, 0.105, 0.052, 0.21, 0.053, 'metal:#c6b991')
      k.box(0.284, 1.018, 0.141, 0.151, 0.033, 0.034, 'metal:#d4c79d')
      if (!back) {
        k.box(0, 0.986, 0.096, 0.325, 0.076, 0.045, 'metal:#beaa74')
        k.box(0, h + 0.071, deep + 0.136, 1.27, 0.099, 0.433, 'stone:#dbceb8')
        k.box(0, h + 0.134, deep + 0.152, 1.31, 0.037, 0.453, 'metal:#6d6966')
      }
      k.box(0, -0.083, deep / 2 + 0.1, w + 0.13, 0.19, deep + 0.24, 'stone:#c3b7a3')
    },
  }
}

function bay(k: Kit, x: number, base: number, wall: string, hand: Hand) {
  // Compress the projection at walking height to stay close to the
  // collision outline. The splayed cheeks and the hood retain their hips.
  const sill = 0.734,
    head = 2.25,
    full = 1.066,
    front = 0.864,
    depth = 0.166
  k.at(x, 0, 0, 0, () => {
    panel(k, 0, (base + sill) / 2, depth, 2 * front, sill - base, wall)
    k.box(0, sill - 0.034, 0.109, 1.88, 0.085, 0.27, 'stone:#dfd5c3')
    k.at(0, sill, depth, 0, () => {
      light({ frame: trim, cols: 3, sill: false, tint: hand > 0 ? 'glass:#4d5b62' : 'glass:#667077' })(
        k,
        2 * front,
        head - sill,
        0
      )
      for (const side of [-1, 1])
        k.box((side * front * 2) / 3, head - sill - 0.367, 0.034, 0.51, 0.058, 0.067, trim)
    })
    for (const side of [-1, 1]) {
      const sideWidth = Math.hypot(full - front, depth)
      k.at((side * (front + full)) / 2, 0, depth / 2, side * Math.atan2(depth, full - front), () => {
        panel(k, 0, (base + sill) / 2, 0, sideWidth, sill - base, wall)
        panel(k, 0, (sill + head) / 2, 0, sideWidth, head - sill, 'glass:#526067')
        for (const y of [sill, head - 0.367, head - 0.033]) k.box(0, y, 0.015, sideWidth, 0.064, 0.037, trim)
        k.box(side * (sideWidth / 2 - 0.025), (sill + head) / 2, 0.021, 0.071, head - sill, 0.046, trim)
      })
    }
    k.box(0, head + 0.032, 0.175, 2.31, 0.11, 0.406, trim)
    k.box(0, head + 0.098, 0.185, 2.37, 0.063, 0.43, gutter)
    const low = (s: number): P3 => [s * 1.18, head + 0.13, 0.4]
    const high = (s: number): P3 => [s * 0.625, head + 0.735, -0.01]
    sheet(k, [low(-1), low(1), high(1), high(-1)], tiles)
    for (const s of [-1, 1]) {
      const outer: P3 = [s * 1.18, head + 0.13, -0.01]
      sheet(k, s > 0 ? [low(s), outer, high(s)] : [outer, low(s), high(s)], tiles)
      k.rod(...low(s), ...high(s), 0.035, cap, 6)
    }
    k.box(0, head + 0.731, 0.025, 1.32, 0.062, 0.095, 'metal:#978e83')
  })
}

export function brooksPair(k: Kit, site: Feature, hand: Hand, wall: string, h: number) {
  walls(k, site, h, (face, base, i) => {
    if (i === (hand > 0 ? 3 : 1)) return // blind party wall inside the joined volume
    const half = face.w / 2
    const openings: Opening[] = []
    const upper = h - 1.74
    if (i === 0) {
      const outer = hand * (half - 0.982),
        inner = -hand * (half - 1.849)
      const paint = hand > 0 ? 'enamel:#413f3e' : 'enamel:#86392e'
      openings.push(
        entry(outer, threshold(k, site, face, outer), paint),
        casement(outer, upper + 0.158, 0.47, 1.23, 1, 0, 'glass:#73818a'),
        casement(inner, upper, 1.25, 1.395, 2, hand, hand > 0 ? 'glass:#384851' : 'glass:#54616b')
      )
      bay(k, inner, base, wall, hand)
    } else if (i === 2) {
      // Garden elevations are inferred. The upper lights follow the
      // street rooms, with a smaller casement beside the back door.
      const door = -hand * 1.942
      openings.push(
        entry(door, threshold(k, site, face, door), trim, true),
        casement(-hand * 0.706, 1.072, 1.104, 1.149, 2, hand, 'glass:#4b5c64'),
        casement(hand * 1.324, 0.796, hand > 0 ? 1.92 : 1.82, 1.435, 3, -hand, 'glass:#394c5d'),
        casement(-hand * 1.299, upper + 0.148, 1.03, 1.243, 2, -hand, 'glass:#768588'),
        casement(hand * 1.207, upper, 1.54, 1.395, 2, hand, 'glass:#50616a')
      )
    } else if (hand > 0) {
      // Council report 11/1200/FUL, §8.59 records obscured side glazing.
      openings.push(
        casement(0.157, 1.367, 0.63, 0.81, 1, 1, '#9babad'),
        casement(-0.264, upper + 0.273, 0.768, 1.02, 1, 1, '#a1b1af')
      )
    }
    pierced(k, [-half, half], [base, h], wall, openings)
    k.box(0, h - 2.021, -0.016, face.w, 0.294, 0.065, band)
    if (i === 2 || (i === 0 && hand > 0)) {
      const pipe = i === 0 ? -half + 0.061 : -hand * (half - 0.193)
      k.cyl(pipe, (base + h) / 2 - 0.136, 0.082, 0.052, 0.052, h - base - 0.272, gutter, 7)
      k.rod(pipe, h - 0.3, 0.082, pipe, h - 0.035, 0.212, 0.054, gutter, 7)
      for (const y of [0.25, 2.53, 4.62]) k.cyl(pipe, y, 0.082, 0.064, 0.064, 0.061, gutter, 7)
    }
  })
  k.at(2703.1, 0, 439.45, Math.atan2(9.5, 6.1), () => hip(k, hand, h))
  return true
}
