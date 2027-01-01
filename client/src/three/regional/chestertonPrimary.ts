import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, pitched, sheet, walls } from './placeParts'
import { frameAt } from './solidSpans'
import { deck, wall } from './trumpingtonRowParts'
import { like } from './unionRoadParts'

// Chesterton Primary and the attached nursery, formerly Shirley Infants.
// The newspaper photograph on page 7 shows the hall, hipped tiles, high
// glazing and covered walk. Later extensions follow the TL4560 surface.
// https://capturingcambridge.org/wp-content/uploads/2022/10/Shirley-School-2-Land-acquisition-and-build-.pdf#page=7
// https://www.chestnut-nursery.com/nurseries/chesterton/
const brick = like('brick:#a36147')
const wing = like('brick:#9c614d')
const tiles = like('plain:#67534a')
const slate = like('slate:#645e55')
const timber = '#e6e0cd'
const iron = 'metal:#474747'
const glass = ['glass:#53616a', 'glass:#43515a', 'glass:#646760', 'glass:#56605c']
const low = 2.82

// Axes of the long classroom wing. The last-return and terrain grids
// place the perimeter about 2 m along and 1.5 m across from the mapped
// outline. Register the roof survey here, leaving the footprint in place.
const local = frameAt([1899.5, -2025.4], 0.752322)

function roofs(k: Kit) {
  // Eave centres at the two ends, depth, eaves and ridge heights, hip runs.
  function range(
    x0: number,
    z0: number,
    x1: number,
    z1: number,
    depth: number,
    eaves: number,
    ridge: number,
    left: number,
    right: number,
    finish = tiles
  ) {
    const [a, b] = local(x0, z0),
      [c, d] = local(x1, z1)
    const w = Math.hypot(c - a, d - b) * 0.5
    k.at((a + c) * 0.5, 0, (b + d) * 0.5, Math.atan2(b - d, c - a), () => {
      k.box(0, (low + eaves) / 2, 0, 2 * w, eaves - low + 0.025, depth, brick)
      pitched(k, {
        w,
        d: depth / 2,
        eaves,
        ridge,
        wall: brick,
        finish,
        hips: [left, right],
        over: 0.28,
        trim: timber,
      })
      // A band of upper lights beneath the high eaves. Keep the smaller
      // wings quiet against the originally taller classroom and hall.
      if (eaves >= 4) {
        const n = Math.max(2, Math.round((2 * w) / 3.6))
        const width = (w * 2 - 0.85) / n
        for (const side of [-1, 1])
          k.at(0, 0, (side * depth) / 2, side === 1 ? 0 : Math.PI, () => {
            for (let i = 0; i < n; i++) {
              const x = width * (i - (n - 1) / 2)
              glazed(k, x, low + 0.18, width * 0.7, Math.min(eaves - low - 0.57, 1.53), {
                frame: timber,
                lights: 3,
                glass: glass[i % 4],
                transom: eaves > 4.7 ? 0.71 : 0,
                sill: '',
              })
            }
          })
        if (eaves > 5.4)
          k.at(w, 0, 0, Math.PI / 2, () => {
            for (const x of [-3.6, -1.8, 0, 1.8, 3.6])
              glazed(k, x, 3.07, 1.31, 1.97, { frame: timber, glass: glass[1], transom: 0.6 })
          })
      }
    })
  }
  // North classrooms, lower return and the west courtyard.
  range(-3.19, -2.44, -3.14, 8.7, 6.08, 3.2, 5.58, 1.94, 1.92)
  range(-0.98, 5.29, 31.43, 5.61, 7.58, 4.04, 6.65, 2.8, 2.28)
  range(28.76, 5.68, 41.14, 5.75, 8.79, 3.11, 5.35, 2.26, 3.2)
  range(-8.95, 14.66, 0.81, 14.79, 6.47, 3.08, 5.7, 2.89, 2.82)
  range(1.01, 20.18, 18.77, 20.52, 6.12, 2.98, 4.12, 2.93, 2.84, slate)
  // Two tall, gabled bars. The outer one turns with the playing field.
  range(-15, 27.43, 10.38, 27.68, 9.02, 4.97, 8.14, 0, 0, slate)
  range(-17.06, 36.56, 5.22, 48.28, 8.39, 4.09, 7.2, 0, 0, slate)
  // The cross hall rises above the connecting walk on the diagonal.
  range(41.54, 12.39, 50.89, 3.57, 8.24, 4.52, 7.63, 2.05, 3.61)
  range(46.46, 7.99, 58.03, -3.09, 11.12, 5.61, 9.52, 4.83, 4.74)
  range(47.56, 11.11, 47.05, 39.07, 6.95, 3.03, 5.34, 2.45, 2.95)
  range(49.7, 22.36, 71.37, 22.76, 8.54, 3.48, 6.72, 3.65, 3.31)
  range(40.46, 40.13, 61.48, 40.36, 8.77, 3.22, 5.97, 3.89, 3.59)
  range(67.25, 32.8, 77.95, 32.66, 7.46, 3.31, 5.98, 2.95, 0)
}

// Sliding classroom lights and barred transoms vary between the original
// wings and the additions. The entrances are closed from the outside.
function pair(k: Kit, x: number) {
  k.box(x, 1.19, 0.031, 1.79, 2.42, 0.082, 'enamel:#33444e')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.41, 1.06, 0.081, 0.77, 2.01, 0.041, 'enamel:#436274')
    k.box(x + s * 0.41, 1.29, 0.105, 0.62, 1.34, 0.016, 'glass:#374d57')
    k.box(x + s * 0.41, 1.04, 0.12, 0.7, 0.061, 0.035, timber)
    k.box(x + s * 0.084, 0.98, 0.141, 0.027, 0.39, 0.043, 'metal:#a39d8b')
    k.box(x + s * 0.41, 2.22, 0.084, 0.74, 0.245, 0.024, 'glass:#52616a')
  }
}

function shade(k: Kit, w: number, n: number) {
  const r = w * 0.5
  sheet(
    k,
    [
      [-r, 2.55, 1.18],
      [r, 2.55, 1.18],
      [r, 2.83, 0],
      [-r, 2.83, 0],
    ],
    slate
  )
  k.box(0, 2.51, 1.16, w, 0.154, 0.105, timber)
  k.box(0, 2.55, 1.25, w, 0.07, 0.092, iron)
  for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * (w - 0.17)
    k.box(x, 2.61, 0.59, 0.058, 0.067, 1.22, timber, 0.232)
    k.rod(x, 2.03, 0.012, x, 2.5, 0.8, 0.044, iron, 5)
  }
}

export function primarySchool(k: Kit, site: Feature) {
  // The same enclosed perimeter underlies the taller wings and short,
  // flat-roofed links. No change to the mapped ground or school access.
  deck(k, site.points, low, 'matte:#666463')
  walls(k, site, low, ({ w }, base, i) => {
    const r = w * 0.5
    const hall = i >= 39 && i <= 41
    const late = i < 12 || (i >= 23 && i <= 37)
    wall(k, [-r, r], [base, low], late ? wing : brick)
    k.box(0, 0.12, 0.019, w, 0.24, 0.05, 'brick:#693c32')
    k.box(0, low - 0.044, 0.038, w, 0.109, 0.11, 'metal:#4c4843')
    // Narrow facets near the rotunda have one tall light each.
    if (i >= 15 && i <= 19) {
      glazed(k, 0, 0.47, w - 0.34, 1.92, { lights: 2, frame: '#f3efe7', glass: glass[i % 4], transom: 0.77 })
      return
    }
    if (w < 3.45) return
    const sheltered = i === 12 || i === 14
    const n = Math.max(1, Math.round((w - 0.8) / (hall ? 2.05 : late ? 2.75 : 3.19)))
    const spacing = (w - 0.84) / n
    const doors = i === 12 || i === 23 || i === 25 || i === 44 ? 1 : i === 14 || i === 32 ? 0 : -1
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * spacing
      if (j === doors) {
        pair(k, x)
        continue
      }
      const tall = hall ? 1.77 : late ? 1.45 : 1.67
      const width = Math.min(spacing * 0.75, hall ? 1.25 : late ? 1.63 : 2.45)
      glazed(k, x, 2.39 - tall, width, tall, {
        frame: late ? '#f1efec' : timber,
        lights: width < 1.86 ? 2 : 3,
        glass: glass[(i * 3 + j) % 4],
        transom: late ? 0.68 : 0.73,
        sill: 'stone:#c7beaa',
      })
      if (j % 4 === 2 && !sheltered) k.box(x, 2.55, 0.026, 0.28, 0.096, 0.052, 'brick:#685243')
    }
    if (sheltered) shade(k, w - 0.2, n)
    if (w > 5.2)
      for (const x of [-r + 0.19, ...(w > 14 ? [r - 0.19] : [])]) {
        k.cyl(x, (base + low) / 2, 0.098, 0.049, 0.056, low - base, iron, 7)
        for (const h of [0.37, 2.21]) k.box(x, h, 0.084, 0.14, 0.057, 0.11, iron)
      }
  })
  roofs(k)
}
