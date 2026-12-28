import { region } from '../../../geo/region'
import type { Kit } from '../../kit'
import { portalRoof, shutter } from '../cliftonWorkshops'
import { panel, ribs } from '../leisureFacades'
import type { Place } from '../placePainters'
import { glazed, pave, sheet, threshold, walls } from '../placeParts'

// Delivery office on the railway side of Clifton Road. The June 1988 report
// records the sorting machinery. Hurst describes the sorting hall, ground
// and first floor offices and reception counter in the refurbishment.
// https://capturingcambridge.org/coleridge/clifton-road/post-office-sorting-office-clifton-road-cambridge/
// https://www.thehurstgroup.co.uk/project/royal-mail-cambridge/
// OpenStreetMap reception and hall at b4224293, read 26 Dec 2026. EA local
// ranges 11.6–12.9 m and 9.4–13 m. Estimated roof direction of the main hall,
// upper siding, loading positions, counter windows, canopy and paving.
// Do not lead a walker up the private drive w4196860.
const brick = 'brick:#985944',
  metal = 'metal:#c2c1ba'
const counter = region.buildings.find((f) => f.id === 'w1267709121')!.points

// N Chadwick, 3 June 2016, https://www.geograph.org.uk/photo/5224062
// The railway side is light coated sheet almost to grade. Estimate the
// junction with the office windows, joint heights, sign and fire exit
// from the height of the hall. The loading yard is on the other side.
function railSide(k: Kit, w: number, base: number) {
  const l = -w / 2,
    r = w / 2
  sheet(
    k,
    [
      [l, base, 0],
      [r, base, 0],
      [r, 9.4, 0],
      [l, 9.4, 0],
    ],
    'ribbedMetal:#dcdbd5'
  )
  for (const y of [1.68, 4.96, 6.29]) panel(k, 0, y, 0.027, w, 0.046, '#90949a')
  k.box(0, 9.31, 0.043, w + 0.04, 0.19, 0.24, 'enamel:#e4e4db')
  const span = 3.35 - l
  for (let i = 0; i < 10; i++) {
    const x = l + ((i + 0.5) * span) / 10
    panel(k, x, 7.77, 0.06, span / 10 - 0.08, 1.31, 'glass:#48505a')
    panel(k, x, 4.74, 0.06, span / 10 - 0.66, 1.16, 'glass:#3f4246')
  }
  k.box(3.64, 4.62, 0.096, 0.21, 9.26, 0.24, 'metal:#41464a')
  panel(k, 4.09, 2.59, 0.051, 1.76, 4.87, 'metal:#3e4245')
  panel(k, 19.28, 1.15, 0.046, 1.57, 2.39, 'metal:#5b5955')
  panel(k, 19.28, 1.15, 0.07, 1.47, 2.3, 'enamel:#b82c26')
  panel(k, 19.81, 1.02, 0.098, 0.23, 0.047, 'metal:#cbccca')
  panel(k, 19.28, 2.41, 0.097, 1.81, 0.095, 'enamel:#d9dad5')
  k.sign(12.48, 5.48, 0.117, 3.81, 0.93, 'Royal Mail', '#c73426', '#ffe7a6')
}

export default {
  homes: {
    w143731093(k, site) {
      // The two source polygons overlap. Indent the shell at the shared
      // corner, leaving the original rings in the map and in collision.
      const ring = [
        ...site.points.slice(0, 5),
        counter[0],
        counter[3],
        counter[2],
        counter[1],
        ...site.points.slice(6),
      ]
      portalRoof(k, ring, 2, 9.4, 13)
      walls(
        k,
        site,
        9.4,
        (face, base, i) => {
          if (i >= 5 && i <= 7) return
          const { w } = face,
            l = -w / 2,
            r = w / 2
          if (face.a === site.points[10]) return railSide(k, w, base)
          sheet(
            k,
            [
              [l, base, 0],
              [r, base, 0],
              [r, 3.65, 0],
              [l, 3.65, 0],
            ],
            brick
          )
          ribs(k, 0, 6.525, 0, w, 5.75, Math.ceil(w / 0.22), '#babdbb', true)
          k.box(0, 9.33, 0.03, w + 0.04, 0.16, 0.21, metal)
          if (i === 2) {
            // Tall dock doors under a projecting fascia on the yard side.
            for (const s of [8, 15, 22, 29, 36, 43, 57, 64, 71, 78, 85]) {
              const x = l + s
              shutter(k, x, threshold(k, site, face, x), 4.8, 4.84, '#737f88')
            }
            for (const [x, span] of [
              [-23.2, 42],
              [22.2, 35],
            ]) {
              k.box(x, 5.59, 1.31, span, 0.2, 2.72, metal)
              panel(k, x, 5.55, 2.68, span, 0.32, '#ac3231')
              for (let j = 0; j < 5; j++)
                ribs(k, x + (span * (j - 2)) / 5, 7.65, 0.06, 2.14, 0.96, 12, '#666d71')
            }
          } else if ([1, 4, 8, 9, 10, 11].includes(i)) {
            const count = Math.max(1, Math.round(w / 3.65))
            for (let j = 0; j < count; j++) {
              const x = l + (w * (j + 0.5)) / count
              // Repeating office strips need only the outward faces of
              // the aluminium rails. Keep deep sills on the public wing.
              const span = Math.min(2.82, w / count - 0.54)
              for (const y of [1.93, 5.13]) {
                panel(k, x, y, 0.035, span, 1.58, 'glass:#5c7178')
                for (const u of [-3, -1, 1, 3]) panel(k, x + (u * span) / 6, y, 0.066, 0.075, 1.58, '#56595a')
                for (const v of [-0.79, 0.79]) panel(k, x, y + v, 0.069, span + 0.07, 0.086, metal)
              }
            }
          } else if (w > 8) {
            for (let j = 0; j < Math.floor(w / 6); j++) {
              const x = l + 3 + j * 6
              ribs(k, x, 2.44, 0.035, 2.24, 1.18, 13, '#767d7c')
            }
          }
        },
        ring
      )
    },
    w1267709121(k, site) {
      portalRoof(k, site.points, 1, 11.6, 12.9)
      walls(k, site, 11.6, (face, base, i) => {
        const { w } = face,
          l = -w / 2,
          r = w / 2
        sheet(
          k,
          [
            [l, base, 0],
            [r, base, 0],
            [r, 11.6, 0],
            [l, 11.6, 0],
          ],
          brick
        )
        k.box(0, 11.52, 0, w + 0.04, 0.19, 0.23, metal)
        if (i !== 0) return
        const y = threshold(k, site, face, 0)
        for (const x of [-3.45, 3.45])
          glazed(k, x, y + 0.81, 2.86, 1.68, { lights: 3, frame: '#e2e1d8', transom: 0.75 })
        for (const v of [4.52, 8.05])
          for (const x of [-3.45, 0, 3.45]) glazed(k, x, v, 2.76, 1.82, { lights: 3, frame: '#dfdbd4' })
        panel(k, 0, y + 1.24, 0.04, 2.74, 2.48, 'glass:#506578')
        for (const x of [-1.35, 0, 1.35]) k.box(x, y + 1.24, 0.08, 0.09, 2.48, 0.11, metal)
        for (const x of [-0.18, 0.18]) k.box(x, y + 1.14, 0.18, 0.035, 0.63, 0.075, metal)
        for (const v of [0.07, 2.4]) k.box(0, y + v, 0.07, 2.78, 0.14, 0.13, metal)
        k.box(0, y + 3.06, 0.88, 7.36, 0.5, 1.84, '#b22e2e')
        k.sign(0, y + 3.05, 1.807, 5.82, 0.4, 'Customer Service Point', '#b22e2e', '#fff8e9')
      })
    },
  },
  *paint(k) {
    pave(
      k,
      [
        [1365, 1268.6],
        [1374.7, 1247.3],
        [1391.3, 1254.5],
        [1396.9, 1241.7],
        [1401.4, 1246.2],
        [1399.9, 1261.5],
        [1392.2, 1278.7],
        [1388, 1278.7],
      ],
      -0.03,
      'asphalt:#989794'
    )
    yield
    pave(
      k,
      [
        [1348.9, 1367.6],
        [1388, 1278.7],
        [1392.2, 1278.7],
        [1386, 1299.6],
        [1388.2, 1338.4],
        [1372.4, 1371.1],
      ],
      -0.03,
      'asphalt:#92918b'
    )
    yield
    pave(
      k,
      [
        [1396.8, 1242.3],
        [1368.5, 1230.2],
        [1369.3, 1228.6],
        [1397.9, 1241.1],
      ],
      -0.031,
      'asphalt:#abaa9f'
    )
  },
} satisfies Place
