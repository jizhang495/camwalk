import type { Vec2 } from '../../geo'
import { sheet, type P3 } from '../regional/placeParts'
import type { Kit } from '../kit'
import { arch, fronted, ribbon, segment, spandrel, wall } from '../regional/regentShopParts'
import {
  band,
  body,
  front,
  gault,
  glass,
  ink,
  paint,
  slate,
  spread,
  stacks,
  stone,
  volume,
} from '../regional/regentTerraceParts'
import { mix, opening, panel, sheet as quad, type Opening } from './botolphMasonry'
import { foldedPane } from './collegeGlazing'
import { radialStock } from './radialStock'
import type { BuildingDetail } from './types'

// N Chadwick, 24 December 2021, https://www.geograph.org.uk/photo/7199990.
// Use the joinery and masonry, without the former college's lettering.
const centre = 7.07,
  base = 0.95
const straw = 'stock:#fffbc9:#827766:0.83',
  iron = 'painted:#1b315a',
  blue = 'painted:#172f56',
  brass = 'metal:#ba9657'
const both = [-1, 1]
const headerFace = 0.014

// The lower two floors have deeper, two-course heads and a projecting
// stone key. Above the first-floor windows it meets the stringcourse.
function headers(k: Kit, inner: Vec2[], outer: Vec2[], keyTop?: number) {
  const buff = 'stock:#f8eacb:#766346:0.78'
  const front = headerFace
  if (keyTop === undefined) {
    radialStock(k, inner, outer, buff, { front, back: 0, rim: 0 })
    return
  }
  const middle = inner.map((p, i) => mix(p, outer[i], 0.5))
  radialStock(k, inner, middle, buff, { front, back: 0 })
  radialStock(k, middle, outer, buff, { front, back: front, rim: 0 })

  const i = (inner.length - 1) / 2
  const [x, foot] = mix(inner[Math.floor(i)], inner[Math.ceil(i)], 0.5)
  const face: P3[] = [
    [x - 0.082, foot - 0.008, 0.072],
    [x + 0.082, foot - 0.008, 0.072],
    [x + 0.142, keyTop, 0.072],
    [x - 0.142, keyTop, 0.072],
  ]
  const key = 'honedStone:#d7c39e'
  sheet(k, face, key)
  for (let j = 0; j < face.length; j++) {
    const a = face[j],
      b = face[(j + 1) % face.length]
    quad(k, b, a, [a[0], a[1], 0], [b[0], b[1], 0], key, 0.94, 0.65)
  }
}

// Cellar, privacy glass, tall two-over-two sashes and the smaller top floor.
function windowBay(k: Kit, o: Opening, storey: number) {
  const { x, w, sill, head, depth } = o
  const z = -depth,
    h = head - sill,
    mid = sill + h / 2
  const stile = storey ? 0.072 : 0.051
  const inner = w - 2 * stile
  for (const s of both) {
    k.box(x + s * ((w - stile) / 2), mid, z + 0.032, stile, h, 0.064, paint)
    k.box(x, mid + s * (h / 2 - 0.022), z + 0.027, inner, 0.044, 0.055, paint)
  }
  if (!storey) {
    panel(k, x, mid, z, inner, h - 0.088, 'glass:#bbc0c0', 0.86, 0.45)
    k.box(x, mid, z + 0.021, 0.03, h - 0.088, 0.04, paint)
    return
  }
  const pale = storey === 1 || (storey === 3 && x !== centre)
  const blind = storey === 2 && x === centre
  for (const s of both) {
    const y = mid + s * (h / 4 - 0.022),
      face = z + (s > 0 ? 0.022 : 0)
    const height = h / 2 - 0.044
    if (blind) foldedPane(k, x - inner / 2, y, face, inner, height, 'glass:#d9d3cd')
    else {
      const tint = pale ? 'glass:#d5d5d1' : storey === 3 || s > 0 ? 'glass:#a1a6ab' : 'glass:#373a42'
      panel(k, x, y, face, inner, height, tint, 0.99, pale ? 0.72 : 0.52)
    }
    if (storey > 1) k.box(x, y, face + 0.012, 0.028, height, 0.026, paint)
  }
  k.box(x, mid, z + 0.041, inner, 0.058, 0.064, paint)
  k.box(x, sill - 0.042, 0.018, w + 0.17, 0.1, 0.263, paint)
  for (const s of both) {
    const end = x + s * (w / 2 - 0.026)
    k.box(end, sill - 0.195, 0.059, 0.19, 0.218, 0.135, stone)
    k.box(end, sill - 0.16, 0.074, 0.219, 0.058, 0.151, stone)
  }
  const rise = 0.153,
    course = storey === 3 ? 0.25 : 0.445
  const curve = arch(x, head - rise, w, rise, segment, 13)
  const outer = arch(x, head - rise + course * 0.74, w + 1.5 * course, rise + course * 0.26, segment, 13)
  spandrel(k, curve, head, 0, straw)
  const keyTop = storey === 1 ? head + course + 0.06 : storey === 2 ? 7.91 - 0.157 / 2 : undefined
  headers(k, curve, outer, keyTop)
  ribbon(k, curve, 0.034, (z + 0.046) / 2, depth - 0.038, paint)
}

function entrance(k: Kit, door: Opening) {
  const spring = door.head - door.w / 2
  const arc = (r: number) =>
    Array.from({ length: 32 }, (_, i): Vec2 => {
      const t = (i * Math.PI) / 31
      return [centre - r * Math.cos(t), spring + r * Math.sin(t)]
    })
  const fan = arc(door.w / 2)
  spandrel(k, fan, door.head, 0, straw)
  panel(k, centre, spring + 0.34, -door.depth, door.w, 0.68, 'glass:#24262a')
  // Recessed courses above the fanlight. Keep the step between them
  // and the projecting outer lip in front of the keyed header course.
  const inner = arc(0.745),
    middle = arc(0.846),
    rim = arc(1.028)
  ribbon(k, fan, 0.065, -0.105, 0.31, 'portland:#b7986e')
  radialStock(k, inner, middle, 'stock:#ddcebb:#64533e:0.39', { front: 0.072, back: 0.05 })
  radialStock(k, middle, rim, 'stock:#fff1d6:#7b6548:0.46', { front: 0.1225, back: 0.072, rim: headerFace })
  headers(k, rim, arc(1.38), 4.76 - 0.246 / 2)
  k.box(centre, spring, -0.17, door.w, 0.07, 0.13, paint)
  k.sign(centre, spring + 0.35, -door.depth + 0.015, 0.29, 0.17, '89', '#1a1b1d', '#e2c587', 0, {
    font: 'Georgia,serif',
    height: 0.85,
    border: false,
  })

  for (const s of both) {
    const pier = centre + s * 0.913
    k.box(pier, (spring + base) / 2, 0.045, 0.466, spring - base, 0.12, stone)
    k.box(pier, spring - 0.05, 0.058, 0.524, 0.12, 0.152, stone)
    k.box(pier, 2.82, 0.17, 0.108, 0.226, 0.195, ink)
    k.ball(pier, 2.87, 0.278, 0.118, 0.118, 0.118, 'enamel:#efede9')

    const x = centre + 0.336 * s
    k.box(x, (spring + base) / 2, -0.225, 0.663, spring - base, 0.07, blue)
    for (const [y, h] of [
      [1.47, 0.57],
      [2.35, 0.72],
      [3.0, 0.31],
    ]) {
      panel(k, x, y, -0.184, 0.47, h, 'painted:#0e213b')
      k.box(x, y, -0.171, 0.408, h - 0.063, 0.03, blue)
    }
    k.box(centre + 0.063 * s, 2.155, -0.16, 0.026, 0.46, 0.072, brass)
  }
  k.box(centre - 0.336, 1.81, -0.161, 0.32, 0.087, 0.08, brass)
  panel(k, centre - 0.336, 1.81, -0.118, 0.244, 0.037, ink)
  // Keep the plaques anonymous. The dated lettering belonged to an earlier occupier.
  for (const [u, y, w, h] of [
    [-1.56, 2.58, 0.89, 0.66],
    [1.6, 2.71, 0.57, 0.41],
    [1.31, 2.09, 0.35, 0.29],
  ]) {
    k.box(centre + u, y, 0.04, w, h, 0.093, y < 2.2 ? brass : 'painted:#202039')
    for (const s of both) k.box(centre + u, y + s * (h / 2 - 0.028), 0.092, w - 0.058, 0.01, 0.012, brass)
  }
}

function area(k: Kit, w: number, foot: number) {
  const step = 'portland:#938066'
  for (let i = 0; i < 6; i++) {
    const h = ((i + 1) * base) / 6
    k.box(centre, (foot + h) / 2, 1.56 - i * 0.26, 1.8, h - foot, 0.26, step)
    k.box(centre, h - 0.023, 1.702 - i * 0.26, 1.8, 0.046, 0.029, 'portland:#ad997d')
  }
  k.box(centre, (foot + base) / 2, -0.065, 1.8, base - foot, 0.39, step)
  // The returns follow the stair pitch. Their front posts meet the area rails.
  for (const s of both) {
    const x = centre + s * 0.96
    k.box(x, 0.19, 1.625, 0.148, 0.46, 0.17, step)
    k.rod(x, 1.455, 1.65, x, 2.23, 0.09, 0.036, iron, 6)
    for (let i = 0; i <= 8; i++) {
      const h = 1.455 + (0.775 * i) / 8
      k.box(x, h / 2, 1.65 - i * 0.195, 0.04, h, 0.04, iron)
    }
  }
  for (const [l, r] of [
    [0.1, centre - 0.96],
    [centre + 0.96, w],
  ]) {
    for (const y of [0.071, 1.205, 1.306])
      k.box((l + r) / 2, y, 1.65, r - l, y < 1 ? 0.111 : 0.035, 0.054, iron)
    const n = Math.round((r - l) / 0.17)
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n
      if (Math.abs(x - centre) < 1) continue
      k.box(x, 0.672, 1.65, 0.029, 1.3, 0.029, iron)
      k.cyl(x, 1.377, 1.65, 0, 0.041, 0.132, iron, 4)
    }
  }
}

// Devonshire House, 89 Regent Street, a large townhouse of about 1880 behind area railings.
// Outline: OpenStreetMap. The college at this address: Ofsted report of 22 July 2025,
// https://reports.ofsted.gov.uk/provider/1/2689127
// Heights: Environment Agency 1 m lidar, 11 December 2019.
// Front: cambridge2000.com PA042662, October 2000, Geograph 3764526, 2013, and 6690309,
// 1 September 2020. Name and date: Historic Core Appraisal, Regent Street, 2016.
// Estimated: the sides, the lower wings behind and the depth of the area.
const block: BuildingDetail = {
  id: 'w137151173',
  name: 'Cardiff Sixth Form College, Cambridge',
  aliases: ['Devonshire House'],
  view: [629.6, 446.4, 636, 439.9, 5],
  eaves: 11,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 9) return false
    fronted(k, site, 8, (r, foot) => {
      const eaves = 11,
        w = r[0][0],
        xs = [1.6, 4.1, centre, 10, 12.5],
        sides = xs.filter((x) => x !== centre)
      const windows = [
        sides.map((x) => opening(x, 1.12, 0.034, 0.84)),
        sides.map((x) => opening(x, 1.13, 1.38, 3.74)),
        xs.map((x) => opening(x, 1.12, 5.32, 7.36)),
        xs.map((x) => opening(x, 1.08, 8.53, 10.44)),
      ]
      const door = opening(centre, 1.36, base, 3.92, 0.26)
      wall(k, r[8], r[0], [foot, eaves], straw, {
        holes: [...windows.flat(), door],
        lining: 'portland:#b8aa8d',
      })
      for (const [i, row] of windows.entries()) for (const o of row) windowBay(k, o, i)
      for (const y of [4.76, 7.91]) band(k, w, y, y < 5 ? 0.246 : 0.157, 0.083, stone)
      for (const x of [2.59, 5.13, 8.98, 11.2]) {
        for (const y of x < centre ? [1.69, 5.4] : [5.4]) {
          k.box(x, y, 0.037, 0.373, 0.373, 0.08, paint)
          panel(k, x, y, 0.082, 0.31, 0.31, ink)
        }
      }
      // Painted soffit between the exposed tails below the gutter.
      k.box(w / 2, eaves + 0.044, 0.32, w + 0.7, 0.102, 0.67, paint)
      k.box(w / 2, eaves + 0.034, 0.66, w + 0.86, 0.104, 0.068, ink)
      for (let i = 0; i <= 25; i++) k.box((i * w) / 25, eaves - 0.087, 0.301, 0.092, 0.166, 0.602, ink)
      entrance(k, door)
      area(k, w, foot)
      // Main house under a hipped slate roof
      const back: [Vec2, Vec2] = [
        [13.51, -8.05],
        [-0.04, -8.6],
      ]
      wall(k, r[0], back[0], [foot, eaves], gault)
      front(k, back[0], back[1], [foot, eaves], gault, {
        floors: [{ at: spread(4, 0, 13.4), w: 1, sill: 8.2, head: 9.9, look: 1, flat: true }],
      })
      wall(k, back[1], r[8], [foot, eaves], gault)
      const out: P3[] = [
          [-0.5, eaves + 0.1, 0.65],
          [w + 0.5, eaves + 0.1, 0.65],
          [14, eaves + 0.1, -8.6],
          [-0.5, eaves + 0.1, -9.1],
        ],
        a: P3 = [4.4, 12.6, -4.1],
        b: P3 = [9.6, 12.6, -4]
      sheet(k, [out[0], out[1], b, a], slate)
      sheet(k, [out[2], out[3], a, b], slate)
      sheet(k, [out[1], out[2], b], slate)
      sheet(k, [out[3], out[0], a], slate)
      stacks(k, gault, [
        [0.8, 4.2, 11, 14, 4],
        [13.2, 4.2, 11, 14, 4],
      ])
      // Lower wings
      const mid: [Vec2, Vec2] = [
        [11.8, -14],
        [2.2, -14],
      ]
      volume(k, {
        ring: [back[1], back[0], mid[0], mid[1], r[6], r[7]],
        low: foot,
        top: 7.3,
        finish: gault,
        skip: [0],
        cap: stone,
        trim: (i, l) => {
          if (i === 2) for (const x of [2, 5, 8]) panel(k, x, 5.3, 0.012, Math.min(1, l), 1.6, glass)
        },
      })
      body(k, {
        plan: [mid[1], mid[0], r[2], r[3]],
        foot,
        roof: [
          [0, 4.6],
          [1, 4.4],
        ],
        side: gault,
        left: foot,
        right: foot,
        rear: [{ at: [2, 4.4], w: 1.1, sill: 1, head: 2.4 }],
      })
    })
    return true
  },
}
export default block
