import type { Kit } from '../kit'
import { alongRun, flatRoof, wallRun } from '../regional/bandedWall'
import { threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Battcock Centre. The courtyard looks into the stair, the southern offices
// towards the 36-inch dome. Cambridge 2000, 12 Aug 2013 and Geograph, 13 Mar 2015.
// https://www.cambridge2000.com/cambridge2000/html/2013/P81261339e.html
// https://www.geograph.org.uk/photo/4423607
const brick = 'brick:#ba7b67'
const frame = 'metal:#605d58'
const silver = 'metal:#c6c9c7'
const glass = ['glass:#4c575d', 'glass:#566264', 'glass:#454c4f', 'glass:#586064']
const eaves = 8,
  deck = 7.89

// Centre and clear width between the brick piers, upper lights, ground treatment.
type Bay = [number, number, number, ('entry' | 'stair' | 'exit')?]
const faces: Bay[][] = [
  [
    [-15.05, 4.65, 4],
    [-10.05, 4.61, 4],
    [-5.05, 4.63, 4],
    [0, 4.66, 4],
    [5.05, 4.66, 4],
    [10.05, 4.61, 4],
    [15.05, 4.63, 4],
  ],
  [
    [-3.22, 2.42, 2],
    [1.79, 2.42, 2, 'entry'],
  ],
  [],
  [[0.18, 4.34, 3]],
  [
    [-4.6, 1.45, 1],
    [4.47, 2.45, 2],
  ],
  [
    [-3.83, 1.39, 0],
    [-1.86, 1.6, 0, 'exit'],
    [2.26, 5.93, 4, 'stair'],
  ],
  [
    [-5.63, 2.6, 2],
    [-1.35, 5.14, 4],
    [4.14, 5.15, 4],
  ],
  [
    [-2.61, 2.65, 2],
    [1.53, 4.81, 4],
  ],
  [
    [-4.33, 2.42, 2],
    [0.17, 2.57, 2, 'entry'],
    [4.39, 2.42, 2],
  ],
  [
    [-4.35, 3.6, 3],
    [0, 4.32, 4],
    [4.35, 3.6, 3],
  ],
]

function office(k: Kit, x: number, w: number, lights: number, sill: number, top: number, tint: string) {
  const y = (sill + top) / 2
  panel(k, x, y, -0.136, w, top - sill, tint)
  k.box(x, top - 0.7, -0.096, w, 0.35, 0.08, 'metal:#b6b4ad')
  k.box(x, sill + 0.032, -0.03, w, 0.077, 0.265, frame)
  k.box(x, top - 0.033, -0.075, w, 0.066, 0.13, frame)
  for (let j = 0; j <= lights; j++)
    k.box(x + (j / lights - 0.5) * w, y, -0.065, 0.087, top - sill, 0.165, frame)
}

function doors(k: Kit, x: number, w: number, foot: number) {
  const top = foot + 2.28
  k.box(x, foot - 0.04, -0.015, w, 0.115, 0.39, 'stone:#c6c3ba')
  for (const y of [foot + 0.086, top]) k.box(x, y, -0.033, w, 0.13, 0.18, silver)
  for (const side of [-1, 1]) {
    k.box(x + (side * w) / 2, foot + 1.14, -0.012, 0.097, 2.28, 0.182, silver)
    k.box(x + side * 0.128, foot + 1.13, -0.061, 0.095, 0.6, 0.17, frame)
    k.box(x + side * 0.128, foot + 1.13, 0.062, 0.037, 0.49, 0.087, silver)
  }
  k.box(x, foot + 1.14, 0.006, 0.093, 2.28, 0.17, frame)
}

// The half landing and the two opposing flights are visible through the curtain wall.
function stair(k: Kit, x: number, w: number, foot: number) {
  k.at(x, foot, 0, 0, () => {
    const h = 7.37 - foot
    k.box(0, h / 2, -2.78, w, h, 0.14, 'plaster:#82796b')
    for (const side of [-1, 1]) k.box((side * w) / 2, h / 2, -1.51, 0.08, h, 2.5, 'plaster:#b7ae99')
    for (const y of [-0.08, 3.65, h + 0.08]) k.box(0, y, -1.56, w, 0.16, 2.55, '#c0bbaa')
    k.box(-2.53, 1.79, -1.49, 0.89, 0.155, 2.29, '#cec8ba')
    for (const side of [-1, 1]) {
      const y = 1.87 + 0.92 * side,
        z = -1.5 - side * 0.59
      k.box(-0.62, y, z, 3.55, 0.135, 1.12, '#d9d5c8', 0, 0, side * 0.547)
      for (const lift of [0.52, 0.93])
        k.box(-0.62, y + lift, z + 0.51, 3.55, 0.049, 0.052, silver, 0, 0, side * 0.547)
      for (const t of [-1, 0, 1])
        k.box(-0.62 + 1.51 * t, y + side * 0.92 * t + 0.46, z + 0.51, 0.048, 0.94, 0.048, silver)
    }
    panel(k, 0, h / 2, -0.135, w, h, 'plateGlass:#adc1c3')
    for (const u of [-w / 2, -1.49, 0, 1.47, w / 2]) k.box(u, h / 2, -0.068, 0.091, h, 0.166, silver)
    for (const y of [2.63, 3.67, h - 0.72]) k.box(0, y, -0.042, w, 0.116, 0.155, silver)
    doors(k, 1.62, 2.05, 0)
  })
}

// w271459208 runs to Kavli's edge 6. Fit between its existing sunshades.
function link(k: Kit) {
  const z = 3.24,
    length = 6.71
  panel(k, 0, 4.77, 0.025, 1.86, 2.06, 'glass:#39444b')
  k.box(0, 4.77, 0.062, 0.1, 2.06, 0.125, frame)
  k.box(0, 3.61, z, 2.32, 0.31, length, frame)
  k.box(0, 5.94, z, 2.45, 0.31, length, silver)
  for (const side of [-1, 1]) {
    k.box(side * 1.04, 4.77, z, 0.06, 2.05, length, 'plateGlass:#a0b5bc')
    k.box(side * 1.09, 5.38, z, 0.107, 0.082, length, frame)
    for (let i = 1; i < 6; i++) k.box(side * 1.08, 4.77, i * 1.08, 0.14, 2.04, 0.092, frame)
  }
}

function monitor(k: Kit, width: number) {
  k.box(0, 8.41, 0, width, 1.12, 2.67, 'metal:#888986')
  k.box(0, 9.51, 0, width - 0.13, 1.1, 2.55, 'glass:#4b5860')
  k.box(0, 10.09, 0, width + 0.38, 0.22, 3.04, silver)
  const n = Math.ceil(width / 1.7)
  for (let i = 0; i <= n; i++) k.box((width - 0.12) * (i / n - 0.5), 9.49, 0, 0.109, 1.12, 2.68, silver)
}

export default {
  id: 'w271459207',
  name: 'Battcock Centre for Experimental Astrophysics',
  partOf: 'w23439161',
  view: [-1607.5, -1088.54, -1605.65, -1074.34, 3.6],
  eaves,
  roofRise: 2.2,
  wall: brick,
  roof: 'metal:#888986',
  mass(k, site) {
    const p = site.points
    const run = wallRun([p[p.length - 1], ...p, p[0], p[1]])
    const lip = p.map((_, i) => alongRun(run, run.starts[i + 1], 0.52))
    flatRoof(k, lip, deck - 0.024, 'metal:#878580')
    lip.forEach(([x, z], i) => {
      const [u, v] = lip[(i + 1) % lip.length]
      k.rod(x, 7.8, z, u, 7.8, v, 0.2, silver, 10)
    })
    walls(k, site, eaves, (f, base, i) => {
      const half = f.w / 2
      const pier = (a: number, b: number, low: number, top: number, out = 0) =>
        k.box((a + b) / 2, (low + top) / 2, (out - 0.28) / 2, b - a, top - low, out + 0.28, brick)
      const shade = i === 0 || i === 9
      const relief = shade || i === 6 || i === 7
      let start = -half - 0.01
      for (const [j, [x, w, lights, type]] of faces[i].entries()) {
        const a = x - w / 2,
          b = x + w / 2
        pier(start, a, base, deck, relief ? 0.18 : 0)
        start = b
        const paint = glass[(i + j) % glass.length]
        if (type === 'stair') {
          const foot = threshold(k, site, f, x + 1.62) + 0.034
          pier(a, b, base, foot)
          stair(k, x, w, foot)
          pier(a, b, 7.37, deck)
          continue
        }
        if (type === 'entry' || type === 'exit') {
          const foot = threshold(k, site, f, x) + 0.04
          pier(a, b, base, foot)
          panel(k, x, (foot + 3.37) / 2, -0.14, w, 3.37 - foot, 'glass:#373d40')
          doors(k, x, w - 0.1, foot)
          if (type === 'entry') k.box(x, 3.41, 0.81, w + 1.25, 0.18, 1.84, silver)
        } else {
          pier(a, b, base, 0.96)
          office(k, x, w, lights || 1, 0.96, 3.37, paint)
        }
        pier(a, b, 3.37, lights ? 4.72 : deck)
        if (lights) {
          office(k, x, w, lights, 4.72, 7.37, glass[(i + j + 1) % glass.length])
          pier(a, b, 7.37, deck)
        }
      }
      pier(start, half + 0.01, base, deck, relief ? 0.18 : 0)
      if (shade)
        for (const y of [3.35, 7.35]) {
          for (let n = 0; n < 5; n++) k.box(0, y, 0.19 + n * 0.193, f.w - 0.29, 0.068, 0.17, silver, 0.23)
          for (const [x, w] of faces[i]) k.box(x - w / 2 - 0.14, y - 0.11, 0.54, 0.093, 0.14, 1.09, frame)
        }
      if (i === 0) k.at(-4.9, 0, -6.17, 0, () => monitor(k, 21.5))
      if (i === 4) {
        link(k)
        k.at(0, 0, -7.2, Math.PI / 2, () => monitor(k, 12))
      }
    })
    return true
  },
} satisfies BuildingDetail
