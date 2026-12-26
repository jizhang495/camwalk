import type { Kit } from '../kit'
import { coat, sheet } from '../regional/homeFinish'
import { sheet as cladding, threshold, walls, type P3 } from '../regional/placeParts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 84 Castle Street. The Dutch gable is singled out in the 2012 conservation
// appraisal, p. 17. Facing the footway the pub is only 9.5 m wide. Its former
// shopfront continues round the splay to the recessed former yard frontage.
// https://www.sirisaacnewton-cambridge.co.uk/about-us/
// Site record gives the assumptions behind the estimated elevations.
const brick = 'brick:#b17a5e'
const cream = '#ece4cf'
const enamel = '#225d53'
const bottle = '#1a4038'
const glass = 'glass:#33484c'
const slate = coat('slate:#66646a')
const eaves = 4.2

function barWindow(k: Kit, x: number, w: number, bottom: number, top: number, lights: number) {
  const l = x - w / 2,
    r = x + w / 2
  k.box(x, (bottom + top) / 2, 0.064, w + 0.18, top - bottom + 0.16, 0.18, bottle)
  sheet(k, l, r, bottom, top, 0.162, cream)
  sheet(k, l + 0.06, r - 0.06, bottom + 0.064, top - 0.065, 0.174, glass)
  for (let i = 1; i < lights; i++) {
    const m = l + (i * w) / lights
    k.box(m, (bottom + top) / 2, 0.176, 0.063, top - bottom, 0.063, cream)
  }
  k.box(x, top - 0.39, 0.176, w, 0.063, 0.071, cream)
  k.box(x, bottom - 0.063, 0.107, w + 0.24, 0.12, 0.29, cream)
}

function dutchGable(k: Kit, half: number) {
  // Pairs of swept copings over the roof slopes, capped by a segmental
  // pediment. Keep the cheek of the gable solid above the roof slates.
  const profile = [
    [half, 4.2],
    [half, 4.69],
    [half - 0.68, 4.8],
    [3.51, 4.97],
    [3.17, 5.22],
    [2.93, 5.6],
    [2.77, 5.97],
    [2.53, 6.31],
    [2.17, 6.55],
    [1.72, 6.67],
    [1.72, 6.94],
    [1.08, 7.28],
    [0.53, 7.42],
    [0, 7.47],
  ]
  for (const s of [-1, 1]) {
    for (let j = 1; j < profile.length; j++) {
      const [a, y] = profile[j - 1],
        [b, h] = profile[j]
      if (a > b) {
        const cheek = (z: number): P3[] => [
          [s * a, 4.17, z],
          [s * b, 4.17, z],
          [s * b, h, z],
          [s * a, y, z],
        ]
        cladding(k, s > 0 ? cheek(0.015).reverse() : cheek(0.015), brick)
        cladding(k, s > 0 ? cheek(-0.19) : cheek(-0.19).reverse(), brick)
      }
      if (a === b) k.box(s * a, (y + h) / 2, -0.06, 0.21, h - y + 0.12, 0.34, cream)
      else strip(k, [s * a, y, -0.06], [s * b, h, -0.06], 0.145, 0.34, cream)
    }
    k.box(s * 3.94, 4.14, 0.055, 0.31, 1.24, 0.31, cream)
    k.box(s * 3.94, 4.83, 0.04, 0.45, 0.17, 0.42, cream)
    barWindow(k, s * 1.61, 1.32, 3.8, 5.47, 2)
  }
  k.box(0, 6.82, 0.063, 3.71, 0.19, 0.34, cream)
  k.rod(0, 5.92, 0.028, 0, 5.92, 0.163, 0.637, bottle, 24)
  k.rod(0, 5.92, 0.167, 0, 5.92, 0.19, 0.526, cream, 24)
  k.rod(0, 5.92, 0.208, -0.27, 6.06, 0.208, 0.035, bottle)
  k.rod(0, 5.92, 0.209, 0.08, 6.33, 0.209, 0.028, bottle)
}

export default {
  id: 'w127812957',
  name: 'Sir Isaac Newton',
  view: [-371.9, -1032.9, -365.3, -1039, 3.12],
  wall: brick,
  roof: 'slate:#66646a',
  eaves,
  roofRise: 2.7,
  mass(k, site) {
    if (site.points.length !== 10) return false
    const p = site.points
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f
      k.box(0, (base + eaves) / 2, -0.14, w + 0.018, eaves - base, 0.28, brick)
      if (i === 4)
        cladding(
          k,
          [
            [-w / 2, eaves, 0],
            [w / 2, eaves, 0],
            [0, 6.9, 0],
          ],
          brick
        )
      if (i > 2 && i < 9) {
        if (i !== 3 && i !== 4 && w > 4) {
          const n = Math.floor(w / 2.9)
          for (let j = 0; j < n; j++) barWindow(k, w * ((j + 0.5) / n - 0.5), 1.32, 1.12, 2.42, 2)
        }
        k.box(0, 4.19, 0, w + 0.06, 0.17, 0.28, bottle)
        return
      }
      k.box(0, (base + 3.42) / 2, 0.012, w + 0.025, 3.42 - base, 0.094, enamel)
      k.box(0, 3.43, 0.064, w + 0.13, 0.14, 0.34, bottle)
      k.box(0, 2.76, 0.071, w + 0.08, 0.103, 0.29, bottle)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.173), 1.37, 0.096, 0.223, 2.72, 0.18, bottle)
      if (i === 2) {
        dutchGable(k, w / 2)
        k.sign(0, 3.091, 0.117, 7.9, 0.52, 'SIR ISAAC NEWTON', bottle, '#f3dfac', 0, {
          font: 'Georgia',
          weight: 700,
          tracking: 0.16,
        })
        const foot = threshold(k, site, f, 0) + 0.057
        k.box(0, foot - 0.072, 0.146, 1.93, 0.144, 0.36, 'stone:#cbbfae')
        for (const s of [-1, 1]) {
          barWindow(k, s * 2.71, 3.08, 0.89, 2.46, 4)
          k.box(s * 0.434, (2.53 + foot) / 2, 0.117, 0.849, 2.53 - foot, 0.145, bottle)
          k.box(s * 0.434, 1.789, 0.197, 0.657, 1.09, 0.05, glass)
          k.box(s * 0.434, 0.682, 0.196, 0.66, 0.686, 0.039, enamel)
          k.box(s * 0.125, 1.145, 0.232, 0.038, 0.21, 0.058, 'metal:#cda96d')
          k.box(s * 0.968, 1.32, 0.141, 0.137, 2.67, 0.223, cream)
        }
      } else {
        const n = i === 0 ? 2 : 1
        for (let j = 0; j < n; j++)
          barWindow(k, w * ((j + 0.5) / n - 0.5), w / n - 0.83, 0.94, 2.43, n === 2 ? 3 : 2)
      }
    })
    // The low return to the west has a separate roof and a clipped corner.
    const low = (j: number): [number, number, number] => [p[j][0], eaves, p[j][1]]
    const peak = (i: number, j: number): [number, number, number] => [
      (p[i][0] + p[j][0]) / 2,
      6.9,
      (p[i][1] + p[j][1]) / 2,
    ]
    const a = peak(2, 3),
      b = peak(4, 5)
    cover(k, [low(5), low(2), a, b], slate)
    cover(k, [low(3), low(4), b, a], slate)
    strip(k, a, b, 0.24, 0.17, bottle)
    const hub: [number, number, number] = [-365.9, 5.11, -1051.7]
    const edges = [5, 6, 7, 8, 9, 0, 1, 2]
    edges.forEach((j, t) => cover(k, [low(j), low(edges[(t + 1) % edges.length]), hub], coat('zinc:#616365')))
    return true
  },
} satisfies BuildingDetail
