import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Rouse Ball Pavilion. The brick face looks towards Jesus Lock, the three
// timber bays across the lawn. The opposite return is estimated from the east.
// https://www.geograph.org.uk/photo/4800415
// https://www.greatercambridgeplanning.org/media/1508/historic-core-appraisal-2016-jesus-green.pdf
const timber = '#433832'
const white = '#eeeae0'
const clay = 'slate:#987c68'
const floor = 0.205
const eaves = 3.3
const peak = 6.48

// The pitch flattens at the skirt. A narrow dark break separates the cap
// from the four main pitches. Keep the tile courses parallel to each eave.
function roof(k: Kit, corners: Vec2[]) {
  const x = (corners[0][0] + corners[2][0]) / 2
  const z = (corners[0][1] + corners[2][1]) / 2
  const apex: P3 = [x, peak, z]
  const ring = (scale: number, y: number) =>
    corners.map(([u, v]): P3 => [x + (u - x) * scale, y, z + (v - z) * scale])
  const soffit = ring(1.19, 2.88)
  const lip = ring(1.19, 3.01)
  const bend = ring(0.92, 3.42)
  const neck = ring(0.2, 5.67)
  const cap = ring(0.23, 5.81)
  sheet(k, [...soffit].reverse(), '#7d6953')
  corners.forEach((_, i) => {
    const j = (i + 1) % 4
    const slope = (bottom: P3[], top: P3[], finish: string) =>
      sheet(k, [bottom[i], bottom[j], top[j], top[i]], finish)
    slope(soffit, lip, timber)
    slope(lip, bend, 'slate:#94816b')
    slope(bend, neck, clay)
    slope(neck, cap, '#322f28')
    sheet(k, [cap[i], cap[j], apex], 'slate:#896e59')
    k.rod(...lip[i], ...lip[j], 0.056, 'metal:#4d4e45', 6)
    k.rod(...lip[i], ...bend[i], 0.058, '#815d48', 6)
    k.rod(...bend[i], ...neck[i], 0.063, '#785343', 6)
    k.rod(...cap[i], ...apex, 0.055, '#70523f', 6)
  })
}

function post(k: Kit, x: number, end = 0) {
  k.box(x, 1.54, 0.092, 0.146, 2.7, 0.184, timber)
  k.box(x, 0.34, 0.094, 0.187, 0.274, 0.212, 'enamel:#433d38')
  k.box(x, 2.74, 0.095, 0.222, 0.18, 0.2, '#564940')
  for (const s of [-1, 1]) {
    if (s === end) continue
    k.box(x + s * 0.269, 2.55, 0.092, 0.094, 0.71, 0.119, timber, 0, 0, -s * 0.765)
  }
  k.box(x, 2.595, 0.362, 0.092, 0.704, 0.117, '#504537', 0.76)
}

function light(k: Kit, x: number, width: number, panes: number, glass: string) {
  k.box(x, 2.18, -0.144, width, 0.9, 0.056, glass)
  for (const s of [-1, 1]) {
    k.box(x + (s * (width - 0.059)) / 2, 2.18, -0.076, 0.059, 0.9, 0.108, white)
    k.box(x, 2.18 + s * 0.42, -0.072, width, 0.06, 0.105, white)
  }
  for (let n = 1; n < panes; n++) k.box(x + (n / panes - 0.5) * width, 2.18, -0.087, 0.037, 0.78, 0.062, white)
  k.box(x, 2.24, -0.081, width - 0.106, 0.039, 0.062, white)
  k.box(x, 1.72, 0.006, width + 0.07, 0.059, 0.166, 'stone:#e3ddd1')
}

function door(k: Kit, x: number, width: number, pair: boolean) {
  const h = pair ? 2.4 : 2.17
  const frame = pair ? white : '#514337'
  const paint = pair ? '#deded7' : '#655548'
  const boards = pair ? 12 : 6
  const mid = floor + h / 2
  k.box(x, mid, -0.153, width, h, 0.083, pair ? '#8e908e' : '#372f2b')
  const w = (width - 0.128) / boards
  for (let i = 0; i < boards; i++)
    k.box(x + (i + 0.5 - boards / 2) * w, mid - 0.038, -0.105, w - 0.009, h - 0.12, 0.05, paint)
  for (const s of [-1, 1]) {
    k.box(x + (s * (width - 0.07)) / 2, mid, -0.055, 0.07, h, 0.149, frame)
    if (pair) {
      k.box(x + s * 0.017, mid, -0.063, 0.034, h, 0.043, white)
      for (const y of [0.5, 2.18])
        k.box(x + s * (width / 2 - 0.174), y, -0.06, 0.27, 0.042, 0.047, 'metal:#827f76')
    }
  }
  k.box(x, floor + h - 0.044, -0.041, width, 0.088, 0.161, frame)
  const latch = x + (pair ? 0.092 : 0.32)
  k.box(latch, 1.24, -0.062, 0.065, 0.19, 0.048, 'metal:#8a8477')
  k.box(latch - 0.056, 1.28, -0.007, 0.156, 0.037, 0.082, 'metal:#bbb9ae')
  k.box(x, floor - 0.165, 0.119, width + 0.096, 0.36, 0.24, 'stone:#c0b6a4')
}

// Each wall has real openings, with the glass and boarded leaves behind
// the reveals. Keep the walkway clear by bringing the braces to the wall.
export default {
  id: 'w158220597',
  name: 'Rouse Ball Pavilion',
  view: [241.181, -940.289, 245.582, -933.299, 2.54],
  eaves,
  roofRise: peak - eaves,
  roof: clay,
  wall: 'brick:#ae6449',
  mass(k, site) {
    roof(k, site.points)
    walls(k, site, eaves, ({ w }, base, side) => {
      const end = w / 2
      k.box(0, (base + floor) / 2, -0.084, w + 0.055, floor - base, 0.225, 'brick:#73574a')
      k.box(0, 2.806, 0.048, w, 0.152, 0.188, timber)
      const openings: [x: number, width: number, panes: number][] = []
      if (side === 2) {
        openings.push([0, 1.77, 0])
        for (const s of [-1, 1]) {
          for (const x of [1.62, 2.69, 3.76]) openings.push([s * x, 0.64, 2])
          k.cyl(s * 4.42, 2.39, 0.075, 0.128, 0.128, 0.17, white, 10, Math.PI / 2)
        }
        // The two notices by the large doors are too small to read.
        k.box(-1.128, 1.7, 0.035, 0.414, 0.672, 0.075, 'enamel:#bacbca')
        k.box(0.508, 1.82, -0.067, 0.231, 0.302, 0.043, 'enamel:#8a4740')
      } else if (side === 0) {
        openings.push([-3.75, 1.02, 0], [0.24, 1.06, 0])
        for (const s of [-1, 1]) {
          post(k, s * (end - 0.062), s)
          post(k, s * (w / 6))
        }
        for (const x of [-2.29, 2.76]) {
          k.cyl(x, 2.045, 0.044, 0.303, 0.303, 0.1, white, 16, Math.PI / 2)
          k.cyl(x, 2.045, 0.094, 0.248, 0.248, 0.031, 'glass:#a5b4b4', 16, Math.PI / 2)
        }
      } else {
        const s = side === 1 ? 1 : -1
        openings.push([s * 2.02, 1.02, 0], [s * 3.497, 1.15, 3])
        for (const x of [-2.31, -0.51, 1.34]) post(k, s * x)
        k.cyl(s * (end - 0.071), 1.38, 0.098, 0.052, 0.052, 3.02, 'metal:#534d48', 7)
      }
      const infill = (l: number, r: number, low: number, high: number) => {
        const join = side === 1 ? 1.34 : side === 3 ? -1.34 : end
        const bay = (a: number, b: number, brick: boolean) => {
          if (b - a < 0.001) return
          k.box(
            (a + b) / 2,
            (low + high) / 2,
            -0.109,
            b - a,
            high - low,
            0.218,
            brick ? 'brick:#af624c' : 'plaster:#e7cfab'
          )
        }
        bay(l, Math.min(r, join), side === 2 || side === 3)
        bay(Math.max(l, join), r, side === 1)
      }
      let start = -end
      for (const [x, width, panes] of openings.sort(([a], [b]) => a - b)) {
        const l = x - width / 2
        const r = x + width / 2
        infill(start, l, floor, 2.89)
        if (panes) {
          infill(l, r, floor, 1.73)
          light(k, x, width, panes, x > 2 && side === 2 ? 'glass:#849090' : 'glass:#536060')
        } else door(k, x, width, side === 2)
        infill(l, r, panes ? 2.63 : floor + (side === 2 ? 2.4 : 2.17), 2.89)
        start = r
      }
      infill(start, end, floor, 2.89)
    })
    return true
  },
} satisfies BuildingDetail
