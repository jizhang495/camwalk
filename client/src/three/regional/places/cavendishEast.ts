import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { panel } from '../../wallPanel'
import { flatRoof } from '../bandedWall'
import { block, corners, flat, guard, mass, silver, slab, storey, tower, unit, white } from '../mottParts'
import type { Place } from '../placePainters'
import { cycleStand, glazed, sheet, threshold, walls, type P3 } from '../placeParts'

// Cavendish II after Physics moved in October 2025, before strip-out.
// The Council notice of 28 May 2026 names six buildings. Bragg w14473479,
// Rutherford w14473637, Microelectronics w14473159 and Kapitza w14473193
// are here. Link w14473604 and Mott w14473333 have separate models.
// July 2026 records work inside Kapitza and Microelectronics. November
// reports cleaning in Mott and Rutherford, with Link strip-out planned.
// Check the six shells and paths together at the next map refresh.
// https://www.admin.cam.ac.uk/reporter/2025-26/weekly/6826/6826-public.pdf#page=2
// https://www.em.admin.cam.ac.uk/sites/default/files/Cavendish%20II%20Newsletter%20%28Jul%29.pdf#page=1
// https://www.em.admin.cam.ac.uk/sites/default/files/2026-12/Cavendish%20II%20Newsletter%20%28Nov%29.pdf#page=1
// https://www.em.admin.cam.ac.uk/what-we-do/developing-our-estate/demolition-cavendish-ii
// December 2026 OSM rings and EA 1 m regional heights (flight unknown).
// Approximate precast bays on the grid solved for the neighbouring Mott
// Building in w14473333, using its window, duct and roof plant parts.
// The pattern of dropped lights, roofs behind the parapets, service
// towers, colours and Bragg and Rutherford doorway widths are estimates.
const felt = 'matte:#78756e'
const dark = 'metal:#484f51'

// The regional rings omit intermediate nodes from OpenStreetMap (checked
// 26 Dec 2026). Fit the door leaves to the nearest 0.94 m window grid.
// n5746996623 is shared with the Link. The level is unknown, so leave
// that short span blind under the bridge.
const braggDoors: Record<number, Vec2[]> = {
  2: [[24, 2]], // East, n5746996621
  3: [[11, 3]], // North, end of w217013320 at W011-D, n2263373201
  15: [[22, 3]], // West reception W011-A, n1760077197
  16: [
    [31, 3], // Under the Mott corridor, n5746996622
    [85, 3], // South, W011-C, n1760077256
  ],
}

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
    // Rutherford's west service door W012-A is n1760077524.
    const doors: Vec2[] = bragg ? (braggDoors[i] ?? []) : i === 2 ? [[19, 2]] : []
    const lower = deep.filter((j) => !doors.some(([start, count]) => j < start + count && j + 2 > start))
    storey(k, w, { y: base, top: 4.22, runs, deep: lower, ground, doors, cope: [] })
    storey(k, w, { y: 4.22, top: 8.1, runs, deep, high: 1.08, tint: 'glass:#5c7075' })
    if (w < 9) return
    for (let bay = 7.46; bay < w - 1; bay += 15) {
      // Move downpipes off the doors onto the preceding panel joint.
      const conflict = doors.some(
        ([start, count]) => bay > start * 0.9375 - 0.5 && bay < (start + count) * 0.9375 + 1
      )
      const x = conflict ? bay - 3.75 : bay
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

// The southeast view on p. 2 of the 24 March 2011 Winton brochure shows
// both wings stepping back over the south elevation. White paired frames
// have opaque lower panels. The wider bank over the entrance is clear.
// https://www.winton.phy.cam.ac.uk/sites/default/files/WintonBrochure.pdf#page=2
function labWindow(k: Kit, x: number, foot: number, w: number, lights = 2, solidBase = true) {
  glazed(k, x, foot, w, 2.29, { frame: white, lights, transom: 0.56, sill: '' })
  if (solidBase) panel(k, x, foot + 0.386, 0.04, w - 0.13, 0.67, 'metal:#ced1cf')
  k.box(x, foot + 0.74, 0.034, w, 0.052, 0.062, white)
}

function condenser(k: Kit, x: number, h: number) {
  k.box(x, h, 0.205, 0.85, 0.71, 0.38, 'metal:#c9c8bb')
  k.cyl(x - 0.105, h, 0.402, 0.259, 0.259, 0.028, dark, 10, Math.PI / 2)
}

// AccessAble (undated, read December 2026) records a covered pair of doors
// with a 1.72 m clear opening at Kapitza. Allow 6 cm for each side jamb.
// The shared terrain still approximates the ramp and seven-step approach.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-physics-kapitza-building
function lobby(k: Kit, x: number, foot: number, width: number) {
  panel(k, x, foot + 1.27, 0.004, 3.55, 2.54, 'matte:#524e47')
  glazed(k, x, foot, width, 2.47, { frame: white, transom: 0.84, sill: '' })
  for (const s of [-1, 1]) {
    k.box(x + s * 0.108, foot + 1.07, 0.093, 0.039, 0.57, 0.09, silver)
    k.box(x + s * 1.774, foot + 1.27, 0.06, 0.12, 2.54, 0.14, 'plaster:#988e81')
  }
  k.box(x, foot + 2.63, 0.25, 3.68, 0.19, 0.59, 'plaster:#a19688')
}

// The enclosure heights use the EA range. Step depths, side returns,
// back windows, precise finish and vent sizes are estimates.
function eastRange(k: Kit, site: Feature, kapitza: boolean) {
  const top = kapitza ? 6.7 : 6.8
  const ledge = 3.48
  const [se, ne, nw, sw] = site.points
  const retreat = (a: Vec2, b: Vec2): Vec2 => {
    const t = (kapitza ? 4.45 : 3.8) / length(a, b)
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  }
  const upper = [retreat(se, ne), ne, nw, retreat(sw, nw)]
  flatRoof(k, [se, upper[0], upper[3], sw], ledge - 0.01, felt)
  flatRoof(k, upper, top - 0.01, felt)
  walls(k, site, ledge, (face, base, i) => {
    const { w } = face
    slab(k, w, base, ledge)
    k.box(0, ledge - 0.015, 0, w, 0.083, 0.15, dark)
    if (i === 3 || (!kapitza && i === 2)) {
      // Local X from the centre of each face. W045-A (n1760077451)
      // and W016-B (n1760077458) meet steps w164368491 and w164368497.
      // The main Microelectronics entrance W016-A (n1760077473) is west.
      const entry = i === 2 ? -3.315 : kapitza ? 3.336 : 3.65
      lobby(k, entry, threshold(k, site, face, entry), kapitza ? 1.84 : 2.28)
      for (const side of [-1, 1]) {
        const span = w / 2 - side * entry - 1.8
        const n = Math.round(span / 3.55)
        for (let j = 0; j < n; j++) {
          const x = entry + side * (1.8 + ((j + 0.5) / n) * span)
          if (kapitza && side < 0 && j === 0) {
            k.sign(x, 2.08, 0.045, 1.46, 0.325, 'Kapitza', 'transparent', '#393633', 0, { border: false })
          } else labWindow(k, x, 0.25, 1.86)
        }
      }
    } else if (i === 0 && kapitza) {
      // Glazed east return with two narrow pairs and a continuous screen.
      for (const offset of [2.4, 6.24]) {
        const x = offset - w / 2
        glazed(k, x, 0.02, 1.75, 2.64, { frame: white, transom: 0.82, sill: '' })
        panel(k, x, 1.11, 0.042, 1.68, 0.18, white)
      }
      labWindow(k, 2.92, 0.24, 10.72, 9)
      for (const y of [1.01, 2.04]) condenser(k, w / 2 - 1.65, y)
    } else {
      const n = Math.round(w / 3.55)
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) / n - 0.5) * w
        if (i === 1 && !kapitza) {
          if (j % 3 === 0) for (let l = 0; l < 11; l++) panel(k, x, 1.3 + l * 0.11, 0.035, 2.45, 0.085, dark)
        } else labWindow(k, x, 0.25, 1.86)
      }
    }
  })
  walls(
    k,
    site,
    top,
    ({ w }, _base, i) => {
      slab(k, w, ledge, top)
      k.box(0, top, 0, w, 0.093, 0.16, dark)
      const n = Math.round(w / 3.55)
      const pitch = w / n
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5) * pitch - w / 2
        if (i === 3 && kapitza) {
          if (j === 5 || j === 7) continue
          if (j === 6) {
            labWindow(k, x + pitch / 2, ledge + 0.035, 2 * pitch - 0.44, 8, false)
            continue
          }
        }
        if (i === 0 && kapitza && j >= 3) continue
        labWindow(k, x, ledge + 0.035, 1.86)
      }
      if (i === 3 && kapitza) {
        condenser(k, 0, 4.02)
        condenser(k, 4.5 * pitch, 4.16)
      }
    },
    upper
  )
  onRoof(k, site, 3, () => {
    if (kapitza) {
      unit(k, [4.5, 6.4, 24.3, 16.7], top, 3.1, 'metal:#373a3b')
      for (const u of [18.2, 19.15, 21.1]) {
        k.cyl(u, 10.34, -8.3, 0.15, 0.15, 1.16, silver, 8)
        k.cyl(u, 10.89, -8.3, 0.18, 0.18, 0.09, dark, 8)
      }
      for (let u = 5; u < 24.3; u += 1.4) k.box(u, 8.28, -6.32, 0.07, 3.06, 0.17, 'metal:#525558')
      guard(
        k,
        [
          [2, 5.25],
          [2, 18],
          [37.8, 18],
        ],
        top
      )
    } else for (const x of [3, 13, 23]) unit(k, [x, 9, x + 6.25, 23.25], top, 1.18)
  })
}

// The separate Magnetic Resonance Research Centre w14473027 is outside
// the six-building scheme. Its July 2025 statement §§2–3 places its east
// side in the earth bank. Keep the lower east wall blind. The sloping green
// roof, guard and existing flue precede the proposed extension. No EA fit.
// W044-A, n1760077351, marks the west front door in OpenStreetMap.
// Slope direction, bank height, glazing and flue height are inferred.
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
      if (i === 2 && j === 3) {
        const entry = -3.73
        const foot = threshold(k, site, face, entry)
        glazed(k, entry, foot, 2.21, 2.46, { frame: dark, transom: 0.86, sill: '' })
        for (const side of [-1, 1]) {
          const offset = entry + side * 1.68
          glazed(k, offset, foot + 0.44, 1, 2.02, { frame: dark, lights: 1, transom: 0.83 })
        }
      } else if (i !== 0 && !(i === 2 && j === 4)) {
        glazed(k, x, 1.1, 2.05, 1.46, { frame: dark, transom: 0.66 })
      }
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
