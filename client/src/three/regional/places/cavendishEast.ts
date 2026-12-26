import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { panel } from '../../wallPanel'
import { flatRoof } from '../bandedWall'
import { block, corners, flat, guard, mass, silver, storey, tower, unit } from '../mottParts'
import type { Place } from '../placePainters'
import { cycleStand, glazed, sheet, threshold, walls, type P3 } from '../placeParts'
import { reveal } from '../westCambridgeLabs'

// Cavendish II before clearance. Physics moved in October 2025 and
// strip-out started in summer 2026. Keep the mapped masses alongside Mott
// without advertising the vacant labs as destinations.
// https://www.em.admin.cam.ac.uk/what-we-do/developing-our-estate/demolition-cavendish-ii
// https://rso.admin.cam.ac.uk/reporter/2025-26/weekly/6815/section5.shtml
// December 2026 OSM rings and EA 1 m regional heights (flight unknown).
// Approximate precast bays on the grid solved for the neighbouring Mott
// Building in w14473333, using its window, duct and roof plant parts.
// The pattern of dropped lights, roofs behind the parapets, service
// towers and all colours and doorway widths here are estimates.
const felt = 'matte:#78756e'
const dark = 'metal:#484f51'

/** Work east from the southern edge of a wing, V north into the roof. */
function onRoof(k: Kit, site: Feature, edge: number, paint: () => void) {
  const a = site.points[edge]
  k.at(a[0], 0, a[1], yawOf(a, site.points[(edge + 1) % site.points.length]), paint)
}

function original(k: Kit, site: Feature, bragg: boolean) {
  flatRoof(k, site.points, 8.08, felt)
  walls(k, site, 8.1, (face, base, i) => {
    const { w } = face
    const blind = w < 5.7
    const ground = (x: number) => threshold(k, site, face, x)
    // South of Rutherford and north of Bragg the Link touches the
    // second storey. Leave the concrete under each joint uninterrupted.
    const runs: Vec2[] = blind
      ? []
      : bragg && i === 11
        ? [[0.25, w - 5.3]]
        : !bragg && i === 3
          ? [
              [0.25, 22.2],
              [27.3, w - 0.25],
            ]
          : [[0.25, w - 0.25]]
    const bays = Math.floor((w - 0.5) / 7.5)
    const deep = Array.from({ length: bays }, (_, j) => j * 8 + (i % 2 === 0 ? 1 : 4))
    const doors: Vec2[] =
      bragg && i === 3 ? [[12, 2]] : bragg && i === 11 ? [[10, 2]] : !bragg && i === 2 ? [[21, 2]] : []
    storey(k, w, { y: base, top: 4.22, runs, deep, ground, doors, cope: [] })
    storey(k, w, { y: 4.22, top: 8.1, runs, deep, high: 1.08, tint: 'glass:#5c7075' })
    if (w < 9) return
    for (let x = 7.46; x < w - 1; x += 15) {
      k.box(x - w / 2, 4.1, 0.1, 0.14, 7.99, 0.16, 'metal:#75726b')
      k.box(x - w / 2, 4.16, 0.15, 0.21, 0.19, 0.18, silver)
    }
  })
}

function bragg(k: Kit, site: Feature) {
  original(k, site, true)
  // The existing Mott corridor meets edge 16 from the south. Its deck
  // crosses the cycle path at 4.25 m. Nothing new stands on that path.
  onRoof(k, site, 1, () => {
    for (const u of [-67, -41, -20, 14, 39, 59]) {
      unit(k, [u, 12, u + 7, 17], 8.1, 1.4)
      unit(k, [u + 2, 22, u + 10, 27], 8.1, 1.05)
      mass(k, [u + 4.1, 16.9, u + 5.1, 22.1], 8.12, 8.92, silver)
    }
    for (const u of [-78, -8, 64])
      tower(k, {
        plot: [u, 8, u + 5.65, 14.9],
        foot: 8,
        top: 12.05,
        flues: [
          [u + 1, 9, 1.9],
          [u + 1, 10, 2.3],
        ],
        louvre: true,
      })
    guard(
      k,
      [
        [-11, 31],
        [8, 31],
        [8, 38.7],
        [30, 38.7],
      ],
      8.1
    )
  })
}
function rutherford(k: Kit, site: Feature) {
  original(k, site, false)
  onRoof(k, site, 3, () => {
    const plant: [number, number, number, number] = [13.2, 9, 58, 27.65]
    block(k, plant, 8.05, 9.4)
    flat(k, corners(plant), 9.4, felt)
    for (const u of [15, 26, 37, 48]) unit(k, [u, 14, u + 6.8, 22.7], 9.4, 1.12)
    for (const u of [3, 60])
      tower(k, {
        plot: [u, 20.2, u + 5.8, 28.5],
        foot: 8,
        top: 12.18,
        flues: [
          [u + 1, 21, 2.48],
          [u + 2, 21, 2.12],
        ],
      })
    guard(
      k,
      [
        [1.1, 18],
        [1.1, 34.5],
        [17.2, 34.5],
      ],
      8.1
    )
  })
}

// Later ranges. Align the south doors with the heads of the two mapped
// stairs w164368497 and w164368491. The entries and narrower path between
// them are also described by AccessAble (undated, read December 2026).
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-physics-kapitza-building
function eastRange(k: Kit, site: Feature, kapitza: boolean) {
  const top = kapitza ? 6.7 : 6.8
  flatRoof(k, site.points, top, felt)
  walls(k, site, top, (face, base, i) => {
    const { w } = face
    const finish = kapitza ? 'plaster:#bcb6ac' : 'brick:#9e795f'
    panel(k, 0, (top + base) / 2, 0, w, top - base, finish)
    for (const y of [3.32, top]) k.box(0, y, 0, w + 0.14, 0.23, 0.27, 'metal:#928e83')
    const n = Math.round(w / (kapitza ? 3.65 : 3.3))
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * w
      k.box(x - w / n / 2, 3.39, 0.02, 0.2, 6.62, 0.19, finish)
      for (const level of [0, 3.32]) {
        if (i === 3 && j === Math.floor(n * 0.57) && level === 0) {
          const foot = threshold(k, site, face, x)
          glazed(k, x, foot, 2.28, 2.51, { frame: dark, lights: 2, transom: 0.86, sill: '' })
          for (const s of [-1, 1]) k.box(x + s * 0.12, foot + 1.08, 0.14, 0.05, 0.6, 0.11, silver)
          k.box(x, foot + 2.78, 0.85, 3.82, 0.23, 1.84, dark)
        } else if (i === 1 && !kapitza && level === 0) {
          if (j % 3 === 0) for (let l = 0; l < 11; l++) panel(k, x, 1.3 + l * 0.11, 0.035, 2.45, 0.085, dark)
        } else {
          reveal(k, x, level + 1.86, 0.028, w / n - 0.46, 1.65, 0.12, dark, 'glass:#566b72')
          k.box(x, level + 1.86, 0.106, 0.065, 1.65, 0.13, silver)
        }
      }
    }
  })
  onRoof(k, site, 3, () => {
    if (kapitza) {
      unit(k, [4, 5, 34.8, 16.7], top, 3.1, 'metal:#9a9d98')
      for (let u = 5; u < 34.8; u += 1.4) k.box(u, 8.28, -4.92, 0.07, 3.06, 0.17, silver)
      guard(
        k,
        [
          [2, 3],
          [2, 18],
          [37.8, 18],
        ],
        top
      )
    } else for (const x of [3, 13, 23]) unit(k, [x, 9, x + 6.25, 23.25], top, 1.18)
  })
}

// The MRRC statement of July 2025 describes the two storeys, sloped
// living roof, edge rail and central steel flue. No valid EA height here.
// Slope direction, glazing, flue height and west door are inferred.
// https://docs.planning.org.uk/20250724/179/SZG7XDDXHAN00/py7hg0voxope8kdu.pdf
function resonance(k: Kit, site: Feature) {
  const heights = [6.18, 6.18, 8.55, 8.55]
  const top = site.points.map(([x, z], i): P3 => [x, heights[i], z])
  sheet(k, top, 'grass:#74824b')
  walls(k, site, 7.35, (face, base, i) => {
    const { w } = face,
      h = heights[i],
      H = heights[(i + 1) % 4]
    sheet(
      k,
      [
        [-w / 2, base, 0],
        [w / 2, base, 0],
        [w / 2, H, 0],
        [-w / 2, h, 0],
      ],
      'brick:#ac805e'
    )
    const n = Math.round(w / 3.9)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * w
      if (i === 2 && j === 1)
        glazed(k, x, threshold(k, site, face, x), 2.21, 2.46, { frame: dark, transom: 0.86 })
      else if (i !== 0 || j % 2 === 0) glazed(k, x, 1.1, 2.05, 1.46, { frame: dark, transom: 0.66 })
      glazed(k, x, 4.21, w / n - 0.35, 1.39, { frame: dark, lights: 3 })
    }
    for (const y of [0, 0.53, 1.05]) k.rod(-w / 2, h + y, 0, w / 2, H + y, 0, y === 0 ? 0.16 : 0.037, silver, 6)
    const posts = Math.round(w / 2.3)
    for (let j = 0; j < posts; j++)
      k.box((j / posts - 0.5) * w, h + ((H - h) * j) / posts + 0.51, 0, 0.07, 1.1, 0.07, silver)
  })
  const [a, , c] = site.points,
    x = (a[0] + c[0]) / 2,
    z = (a[1] + c[1]) / 2
  k.cyl(x, 8.54, z, 0.2, 0.2, 2.82, silver, 12)
  for (const y of [7.6, 9.78]) k.cyl(x, y, z, 0.24, 0.24, 0.1, dark, 12)
}

// The four little footprints beside w164348406 follow the cycle track
// with increasing depth. Assume open cycle stores, after the pair by
// Mott. Their use, posts and low roofs have no separate survey.
function shelter(k: Kit, site: Feature) {
  const [a, b, c] = site.points
  const w = length(a, b),
    d = length(b, c)
  k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, b), () => {
    k.box(0, 2.36, 0, w, 0.12, d, 'metal:#9a9f9a', -0.045)
    for (const s of [-1, 1]) {
      k.box(0, 2.33 + s * d * 0.023, (s * d) / 2, w + 0.05, 0.18, 0.065, dark)
      for (const t of [-1, 1]) k.box(t * (w / 2 - 0.23), 1.09, s * (d / 2 - 0.2), 0.09, 2.57, 0.09, silver)
    }
    const n = Math.floor(w / 1.1)
    for (let j = 0; j < n; j++) cycleStand(k, ((j + 0.5) / n - 0.5) * w, 0, silver)
  })
}

export default {
  homes: {
    w14473479: bragg,
    w14473637: rutherford,
    w14473159: (k, site) => eastRange(k, site, false),
    w14473193: (k, site) => eastRange(k, site, true),
    w14473027: resonance,
    w164348277: shelter,
    w164348280: shelter,
    w164348303: shelter,
    w164348333: shelter,
    w370015569(k, site) {
      // Unlabelled service cabinet at the corner of the cycle path.
      flatRoof(k, site.points, 2.37, dark)
      walls(k, site, 2.37, ({ w }, base, i) => {
        panel(k, 0, (2.37 + base) / 2, 0, w, 2.37 - base, 'brick:#9b765d')
        k.box(0, 2.36, 0, w + 0.08, 0.16, 0.17, dark)
        if (i === 3)
          for (const x of [-0.72, 0.72]) {
            k.box(x, 1.13, 0.05, 1.36, 2.1, 0.11, 'metal:#536256')
            for (let j = 0; j < 10; j++) panel(k, x, 0.35 + j * 0.09, 0.12, 1.1, 0.055, dark)
          }
      })
    },
  },
} satisfies Place
