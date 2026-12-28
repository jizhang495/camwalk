import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, pitched, sheet, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Haig Court from High Street, John Salmon, 25 August 2009.
// https://commons.wikimedia.org/wiki/File:Haig_Court,_Chesterton_-_geograph.org.uk_-_1458220.jpg
// EA 2022 heights. Ridge positions, bay spacing and concealed returns are estimates.
const h = 7.4
const ridge = 10.1
const stock = 'stock:#fffaef:#c2ad8d:0.72'
const cream = 'render:#e7ddcc'
const tiles = 'concreteTile:#765748'
const wood = '#39312e'

function roof(k: Kit, site: Feature) {
  const e = site.points.map(([x, z]): P3 => [x, h, z])
  // The ridges turn twice around the courtyard. Run the tile courses along
  // each eave. Finish the two street slopes at the short east cross ridge.
  const a: P3 = [1434.6, ridge, -1529.2]
  const b: P3 = [1443.4, ridge, -1539.35]
  const c: P3 = [1467.8, ridge, -1513.7]
  const d: P3 = [1450.3, ridge, -1495.55]
  const peak: P3 = [1477.65, ridge, -1514.6]
  const spine = [a, b, c, d, d, c, c, b, a]
  for (let i = 0; i < e.length; i++) {
    const j = (i + 1) % e.length
    if (i !== 5) sheet(k, [e[i], e[j], spine[j], spine[i]], tiles)
  }
  sheet(k, [peak, c, e[5]], tiles)
  sheet(k, [c, peak, e[6]], tiles)
}

function entrance(k: Kit, w: number) {
  k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, ridge, 0], stock)
  const y = 8.78
  k.cyl(0, y, 0.05, 0.385, 0.385, 0.11, wood, 20, Math.PI / 2)
  k.cyl(0, y, 0.11, 0.325, 0.325, 0.04, '#eee9d9', 20, Math.PI / 2)
  for (let n = 0; n < 12; n++) {
    const t = (n * Math.PI) / 6
    k.box(0.266 * Math.sin(t), y + 0.266 * Math.cos(t), 0.14, 0.023, 0.064, 0.02, wood, 0, 0, -t)
  }
  k.rod(0, y, 0.155, -0.15, y + 0.085, 0.155, 0.019, wood)
  k.rod(0, y, 0.155, 0.2, y + 0.12, 0.155, 0.014, wood)
  glazed(k, 0, 5.94, 1.83, 1.25, { lights: 3, lintel: 'stone:#dacdb6' })
  glazed(k, -0.72, 0.02, 1.88, 2.18, { frame: wood, glass: 'glass:#242329', transom: 0.84, sill: '' })
  glazed(k, 1.7, 0.85, 0.54, 1.25, { lights: 1 })
  for (const x of [-0.82, -0.62]) k.box(x, 1, 0.085, 0.028, 0.38, 0.05, 'metal:#b49b69')

  // The open timber truss projects over the door. Keep the apron clear.
  k.box(0, 2.6, 1.81, 5.94, 0.19, 0.19, wood)
  k.box(0, 3.75, 1.81, 0.16, 2.32, 0.16, wood)
  const rake = Math.hypot(w / 2, ridge - h)
  const slope = Math.atan2(ridge - h, w / 2)
  for (const s of [-1, 1]) {
    const angle = -s * Math.atan2(2.42, 3)
    k.box((s * w) / 4, (h + ridge) / 2, 0.045, rake, 0.14, 0.11, wood, 0, 0, -s * slope)
    k.box(s * 1.5, 3.75, 1, Math.hypot(3, 2.42), 0.17, 2.05, wood, 0, 0, angle)
    const a: P3 = [s * 3.09, 2.6, 0]
    const b: P3 = [s * 3.09, 2.6, 2]
    const c: P3 = [0, 5.1, 2]
    const d: P3 = [0, 5.1, 0]
    sheet(k, s > 0 ? [b, a, d, c] : [a, b, c, d], tiles)
    k.box(s * 0.69, 3.19, 1.81, 1.79, 0.12, 0.125, wood, 0, 0, s * 0.71)
    k.box(s * 2.68, 2.59, 0.89, 0.15, 0.17, 1.8, wood)
    k.box(s * 2.68, 2.28, 0.65, 0.13, 0.14, 1.44, wood, -0.44)
  }
}

// Count the bays outwards from the clock along High Street and Union Lane.
function wing(k: Kit, w: number, side: number) {
  const n = Math.round(w / 3.25)
  const step = w / n
  for (let i = 0; i < n; i++) {
    const x = side * ((i + 0.5) * step - w / 2)
    const first = i % 4 === 1 && i + 1 < n
    const panel = first || i % 4 === 2
    const gable = panel && i - (i % 4) + 4 < n
    if (!gable) k.box(x, h - 0.065, 0.08, step, 0.14, 0.16, wood)
    if (first) {
      const mid = x + (side * step) / 2
      k.box(mid, 4.95, 0.035, step * 1.95, 4.9, 0.09, cream)
      k.box(mid - side * step, 3.68, 0.09, 0.09, 7.36, 0.105, 'metal:#403a37')
      if (gable) {
        const size = { w: side < 0 ? 3.55 : 4.15, d: step * 0.975, eaves: h, ridge: 9.58 }
        k.at(mid, 0, 0.08 - size.w, Math.PI / 2, () =>
          pitched(k, { ...size, wall: cream, finish: tiles, over: 0.08, verge: 0.12, trim: wood })
        )
      }
    }
    for (let floor = 0; floor < 3; floor++) {
      const small = floor === 2 && i % 4 === 0
      const glass = (floor + i) % 3 ? 'glass:#535b60' : 'glass:#798184'
      k.at(x, floor * 2.5, floor > 0 && panel ? 0.08 : 0, 0, () =>
        glazed(k, 0, 0.84, small ? 0.76 : 1.53, 1.18, { lights: small ? 1 : 2, glass })
      )
    }
    if (i % 4 < 2) {
      // Keep the narrow fascia plain and lay full-size tiles along the eave.
      const half = (step - 0.12) / 2
      const angle = 0.54
      const c = Math.cos(angle)
      const s = Math.sin(angle)
      k.box(x, 2.61, 0.53, half * 2, 0.115, 1.3, wood, angle)
      const top = (u: number, v: number): P3 => [x + u, 2.61 + 0.064 * c - v * s, 0.53 + 0.064 * s + v * c]
      sheet(k, [top(-half, 0.65), top(half, 0.65), top(half, -0.65), top(-half, -0.65)], tiles)
    }
  }
}

export default {
  id: 'w131306529',
  name: 'Haig Court',
  // The historic photo looks from outside the walkable boundary.
  // Use the High Street approach for the public arrival.
  view: [1491, -1501.8, 1474, -1513, 4.3],
  eaves: h,
  roofRise: ridge - h,
  wall: stock,
  roof: tiles,
  mass(k, site) {
    roof(k, site)
    walls(k, site, h, ({ w }, base, i) => {
      k.box(0, (base + h) / 2, -0.1, w + 0.02, h - base, 0.2, stock)
      if (i === 5) return entrance(k, w)
      if (i === 4 || i === 6) return wing(k, w, i === 4 ? -1 : 1)
      k.box(0, h - 0.065, 0.06, w, 0.14, 0.16, wood)
      const n = Math.max(1, Math.round(w / 3.8))
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        for (const y of [1.43, 3.93, 6.43]) {
          k.box(x, y, 0.015, 1.42, 1.18, 0.045, '#eeeae1')
          k.box(x, y, 0.04, 1.3, 1.06, 0.03, 'glass:#515b62')
          k.box(x, y, 0.062, 0.065, 1.08, 0.03, '#eeeae1')
        }
      }
    })
    return true
  },
} satisfies BuildingDetail
