import { bulkhead, casing, elevations, hopper, lights, shutter, staffDoor } from './swannsMetalwork'
import type { BuildingDetail } from './types'

// Non-ferrous yard west of the railway, clear of the station approach.
// 11/0288/FUL p.23 and the photograph from Newmarket Road, 9 February 2021.
// https://democracy.cambridge.gov.uk/documents/s8391/11-0288-FUL%2015%20Swanns%20Rd.pdf#page=23
// https://commons.wikimedia.org/wiki/File:Barnwell,_scrapyard_by_the_railway_-_geograph.org.uk_-_6749841.jpg
// The yard shutter and service openings are estimates behind the crane and trees.
const eaves = 4.3,
  rise = 0.9
const sheet = '#407566',
  rib = 'metal:#5b8476',
  gutter = 'metal:#414c4d'
const roof = 'metal:#67716f'
type Point = [number, number, number]

export default {
  id: 'w171931875',
  name: 'Barnwell Junction recycling shed',
  view: [2339.707, -1170.375, 2350.051, -1163.868, 2.35],
  eaves,
  roofRise: rise,
  roof,
  wall: sheet,
  mass(k, site) {
    const p = site.points.map(([x, z]): Point => [x, eaves, z])
    const peak = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, eaves + rise, (a[2] + b[2]) / 2]
    const left = peak(p[3], p[0]),
      right = peak(p[1], p[2])
    k.tri(p[0], p[1], right, roof)
    k.tri(p[0], right, left, roof)
    k.tri(p[2], p[3], left, roof)
    k.tri(p[2], left, right, roof)
    k.rod(...left, ...right, 0.099, 'metal:#8a9188', 6)

    elevations(k, site, ({ edge, width: w, foot, grade }) => {
      const end = edge % 2 === 1
      casing(k, 0, foot, 0.574, w + 0.016, 'stone:#959791')
      casing(k, 0, 0.574, eaves, w + 0.022, sheet)
      if (end) {
        k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, eaves + rise, 0], sheet)
        for (const s of [-1, 1]) {
          k.box(
            (s * w) / 4,
            eaves + rise / 2,
            0,
            Math.hypot(w / 2, rise) + 0.164,
            0.156,
            0.242,
            gutter,
            0,
            0,
            -s * Math.atan2(rise, w / 2)
          )
        }
      } else {
        k.box(0, eaves - 0.033, 0.068, w + 0.18, 0.168, 0.25, gutter)
        hopper(k, w / 2 - 0.31, foot, eaves - 0.061)
      }

      // Folded seams stop beneath the sloping bargeboard.
      const n = end ? 12 : 21
      for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5)
        const h = end ? eaves + rise * (1 - (2 * Math.abs(x)) / w) - 0.038 : eaves - 0.112
        k.box(x, (h + 0.574) / 2, 0.013, 0.056, h - 0.574, 0.041, rib)
      }
      if (edge === 2) {
        shutter(k, -2.689, 4.344, grade(-2.689), 3.791, 'enamel:#738c82')
        staffDoor(k, 0.849, grade(0.849) + 0.049, 'enamel:#384d47')
        lights(k, 3.761, 1.295, 2.425, 2.387, 3, gutter, false)
        bulkhead(k, 0.795, 3.033)
      } else if (edge === 3) {
        // Small plaques and metal casings on the south gable. No readable
        // sign or evidence that the public enters on this side.
        k.box(-0.509, 2.261, 0.094, 1.341, 0.746, 0.107, '#dfded6')
        k.box(0.639, 2.251, 0.088, 0.773, 0.722, 0.091, '#d9d4bb')
        k.box(0.639, 2.477, 0.153, 0.653, 0.087, 0.072, '#a84d40')
        bulkhead(k, 0, 3.827)
      } else if (edge === 1) {
        k.box(0, 3.582, 0.059, 2.43, 0.741, 0.073, gutter)
        for (let i = 0; i < 5; i++) k.box(0, 3.303 + i * 0.137, 0.123, 2.317, 0.058, 0.09, rib, 0.26)
      } else {
        for (const x of [-3.61, 2.703]) lights(k, x, 3.008, 3.806, 3.078, 3, gutter, false)
      }
    })
    return true
  },
} satisfies BuildingDetail
