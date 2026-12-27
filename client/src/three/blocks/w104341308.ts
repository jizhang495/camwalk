import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat, slope, wall, type Light, type Point } from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// East Road Social Club, formerly Cambridge Working Men's Club.
// Geograph 3982406, 4372852, 4919647, 5505712, 5708916 and 7036216.
// An angled pair of hipped ranges with a glazed hall at their junction.
const eaves = 6.1,
  black = 'enamel:#24252a',
  red = 'enamel:#ae3934',
  band = 'paintedStock:#52494a',
  blue = 'enamel:#244564',
  tiles = coat('plain:#5d5753'),
  brick = coat('gault:#d6a573'),
  look = { brick, red: brick, stone: 'stone:#bd9366' }

// The first-floor opening under the eaves repeats the two-light casement.
// Above the red top lights is a thin band of smaller fixed panes.
type Casement = { x: number; low: number; top: number; w: number; lights: number }
function casement(k: Kit, { x, low, top, w, lights }: Casement) {
  const small = top - low < 1
  const transom = small ? low : top - 0.83
  const left = x - w / 2,
    right = x + w / 2
  sheet(k, left, right, low, top, -0.1, black)
  sheet(k, left + 0.05, right - 0.05, top - 0.17, top - 0.04, -0.091, 'glass:#81857f')
  for (let i = 0; i < lights; i++) {
    const mid = left + ((i + 0.5) * w) / lights,
      radius = w / (2 * lights) - 0.034
    sheet(k, mid - radius, mid + radius, transom + 0.04, top - 0.22, -0.083, red)
    sheet(
      k,
      mid - radius + 0.045,
      mid + radius - 0.045,
      transom + 0.08,
      top - 0.27,
      -0.071,
      i % 2 ? 'glass:#54616a' : 'glass:#454c51'
    )
    if (!small) {
      sheet(
        k,
        mid - radius,
        mid + radius,
        low + 0.045,
        transom - 0.026,
        -0.073,
        i % 2 ? 'glass:#3f484c' : 'glass:#384455'
      )
      if (low < 2 && (i === 0 || i === lights - 1)) {
        const s = i === 0 ? -1 : 1
        k.box(
          mid + s * (radius - 0.09),
          (transom + low) / 2,
          -0.065,
          0.16,
          transom - low - 0.09,
          0.01,
          '#c3bdad'
        )
      }
    }
    if (i !== 0) k.box(mid - radius - 0.034, (low + top) / 2, -0.063, 0.048, top - low, 0.055, black)
  }
  k.box(x, low - 0.062, 0.018, w + 0.2, 0.124, 0.21, 'stone:#caae8c')
}

function hall(k: Kit, base: number, door: boolean) {
  const w = door ? 4.1 : 3.25
  k.box(0, (base + eaves) / 2, 0.036, w, eaves - base, 0.137, black)
  k.box(0, 4.8, 0.109, w - 0.09, 2.39, 0.039, 'glass:#4b565f')
  k.box(0, 3.15, 0.119, w - 0.09, 0.9, 0.046, '#ece8d9')
  k.box(0, (2.7 + base) / 2, 0.108, w - 0.09, 2.7 - base, 0.045, 'glass:#303b40')
  for (let j = 0; j <= 10; j++) {
    const x = (j / 10 - 0.5) * (w - 0.065)
    const full = j % 2 === 0 || j === 1 || j === 9
    const foot = door && j >= 2 && j <= 8 ? 2.36 : base
    k.box(x, full ? (foot + 6) / 2 : 3.15, 0.16, 0.052, full ? 6 - foot : 0.92, 0.065, black)
  }
  for (const y of [1.2, 2.7, 3.15, 3.6, 4.45, 5.3, 5.8]) {
    if (door && y === 1.2) continue
    k.box(0, y, 0.151, w, 0.063, 0.064, black)
  }
  for (const side of [-1, 1]) k.box(side * 0.2 * w, 5.55, 0.149, w * 0.2, 0.043, 0.044, red)
  if (door) {
    for (const s of [-1, 1]) {
      k.box(s * 0.58, base + 1.115, 0.146, 1.15, 2.23, 0.06, blue)
      k.box(s * 0.58, base + 1.155, 0.184, 1.01, 1.99, 0.027, 'glass:#49545c')
      k.box(s * 0.115, base + 1.06, 0.217, 0.054, 0.54, 0.046, 'metal:#b6b5ad')
      k.cyl(s * 1.23, (2.5 + base) / 2, 0.163, 0.078, 0.078, 2.5 - base, blue, 10)
    }
    k.box(0, base - 0.018, 0.08, 2.63, 0.1, 0.326, 'stone:#928477')
    k.box(0, 2.395, 0.173, 2.8, 0.545, 0.085, blue)
    k.sign(0, 2.395, 0.222, 2.68, 0.327, 'EAST ROAD SOCIAL CLUB', 'transparent', '#fbfaf3', 0, {
      font: 'Arial,sans-serif',
      weight: 700,
    })
  }
  // Moss-grey tiles, pale soffit and a fan of dark ribs under the fly roof.
  k.box(0, 5.995, 0.895, w + 0.87, 0.14, 1.89, black)
  k.box(0, 5.91, 0.895, w + 0.73, 0.045, 1.77, '#e1d6c5')
  const half = w / 2 + 0.43
  for (let i = -2; i <= 2; i++) k.rod(0, 5.884, 0.2, (i * half) / 2, 5.884, 1.79, 0.032, black, 5)
  const rim: Point[] = [
    [-half, 6.06, -0.22],
    [-half, 6.06, 1.82],
    [half, 6.06, 1.82],
    [half, 6.06, -0.22],
  ]
  for (let i = 0; i < 3; i++) slope(k, [rim[i], rim[i + 1], [0, 7.02, -0.22]], tiles)
  k.tri(rim[3], rim[0], [0, 7.02, -0.22], black)
}

function roof(k: Kit, { points: p }: Feature) {
  // Eaves meet at the returns by the car park and the glazed entrance.
  // A short valley runs back from the west re-entrant to the main ridge.
  const ridge: Point[] = [
    [1247.1, 8.2, -324.8],
    [1257.9, 8.2, -326.55],
    [1261.9, 8.2, -327.35],
    [1251.7, 8.2, -309.75],
  ]
  const to = [0, 1, 3, 3, 3, 3, 3, 1, 2, 2, 1, 0, 0]
  const at = (i: number): Point => [p[i][0], eaves, p[i][1]]
  p.forEach((_, i) => {
    const j = (i + 1) % p.length,
      a = ridge[to[i]],
      b = ridge[to[j]]
    slope(k, [at(i), at(j), a], tiles)
    if (a !== b) slope(k, [at(j), b, a], tiles)
  })
  for (const i of [0, 2, 3]) k.rod(...ridge[1], ...ridge[i], 0.082, '#5a534c', 6)
}

export default {
  id: 'w104341308',
  name: 'East Road Social Club',
  aliases: ["Cambridge Working Men's Club"],
  view: [1271.776, -312.373, 1262.65, -318.333, 3.2],
  eaves,
  roofRise: 2.1,
  mass(k, site) {
    roof(k, site)
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f
      const windows: Casement[] = []
      const light = (x: number, lights: number, upper: boolean, small = false) => {
        const top = upper ? 5.91 : 2.34
        windows.push({ x, top, low: top - (small ? 0.74 : 1.57), lights, w: lights * 0.76 })
      }
      const pair = (x: number, small = false) => {
        for (const upper of [false, true]) light(x, small ? 1 : 2, upper, small)
      }
      if (i === 4) {
        light(3.65, 4, false)
        light(2.32, 2, true)
        light(5.89, 2, true)
        pair(8.92, true)
        pair(10.1, true)
      } else if (i === 6) {
        pair(1.41)
        pair(w - 1.73)
      } else if (i === 3) {
        light(2.04, 2, true)
        light(8.78, 2, true)
      } else if (i === 8) {
        pair(9.1)
        pair(10.48, true)
      } else if (i === 9) {
        for (const x of [2.5, 6.7, 14.9, 18.35]) light(x, 2, true)
        light(4.6, 4, false)
        light(17.3, 2, false)
      } else if (i === 12) {
        light(4.38, 2, true)
        light(6.95, 2, true)
        light(9.2, 1, false, true)
      } else if (i === 2) pair(2.4)
      const lights: Light[] = windows.map((win) => ({ ...win, head: 'none', panes: 'open' }))
      wall(k, [-w / 2, 0], [w / 2, 0], eaves, look, {
        base,
        lights,
        more: () => {
          for (const win of windows) casement(k, win)
          for (const y of [2.48, 3.55]) k.box(w / 2, y, 0.006, w + 0.02, 0.221, 0.039, band)
          k.box(w / 2, (base + 0.12) / 2, 0.01, w + 0.025, 0.12 - base, 0.047, band)
          k.box(w / 2, 5.996, 0.207, w + 0.22, 0.126, 0.548, '#ded2bc')
          k.box(w / 2, 6.088, 0.203, w + 0.215, 0.062, 0.555, '#574e45')
          k.box(w / 2, 6.04, 0.486, w + 0.29, 0.146, 0.12, black)
          if (w > 6) k.box(w - 0.31, (base + 6) / 2, 0.076, 0.082, 6 - base, 0.094, black)
          if (i === 6 || i === 8 || i === 3) {
            const x = i === 6 ? 5.87 : i === 8 ? 3.54 : w / 2
            k.at(x, 0, 0, 0, () => hall(k, threshold(k, site, f, x - w / 2), i === 6))
          }
          if (i === 9 || i === 12) {
            const x = i === 9 ? 10.4 : 1.89,
              step = threshold(k, site, f, x - w / 2)
            k.box(x, step + 1.105, 0.052, 1.99, 2.25, 0.119, black)
            for (const s of [-1, 1]) {
              k.box(x + s * 0.451, step + 1.05, 0.124, 0.88, 2.1, 0.054, 'enamel:#545454')
              k.box(x + s * 0.451, step + 1.1, 0.161, 0.73, 0.064, 0.039, 'metal:#a09e97')
            }
            k.box(x, step - 0.02, 0.07, 2.08, 0.128, 0.29, 'stone:#b5a796')
          }
        },
      })
    })
    return true
  },
} satisfies BuildingDetail
