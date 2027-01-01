import type { Kit } from '../kit'
import { casework, chair, readingLights, table, upright } from '../regional/girtonReading'
import { burnt, ranges } from '../regional/girtonWaterhouse'
import { pitched, sheet } from '../regional/placeParts'
import { hole, level, pierced, quad, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Michael Waterhouse's paired ranges. The College plans show eight piers'
// intervals, even where the later IT link conceals the lower wall.
// https://www.girton.cam.ac.uk/sites/default/files/2025-09/FloorPlanUpperLibrarySep2025.pdf
const brick = 'brick:#ddb9ad:#b69785:0.72'
const trim = 'honedStone:#c39e83'
const oak = 'matte:#bf9368'
const floor = 2.37

function libraryWall(k: Kit, w: number, base: number, n: number) {
  const end = n === 1
  const pitch = (w - 0.83) / n
  const openings: Hole[] = []
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    const light = hole(x, end ? 2.52 : 2.02, 3.05, end ? 5 : 3.14, 0.23)
    openings.push(light)
    readingLights(k, light, 3, trim)
    k.box(x, light.y - 0.07, 0, light.r - light.l + 0.33, 0.14, 0.56, trim)
    k.box(x, light.Y + 0.06, 0, light.r - light.l + 0.28, 0.12, 0.51, trim)
    // Stone jambs wrap back into the reveals under the transom.
    for (const s of [-1, 1]) {
      const edge = x + s * ((light.r - light.l) / 2 - 0.006)
      quad(k, Math.min(edge, edge + s * 0.096), Math.max(edge, edge + s * 0.096), light.y, light.Y, 0.21, trim)
      k.at(edge, 0, 0, Math.PI / 2, () => quad(k, -0.21, 0.23, light.y, light.Y, 0, trim))
    }
    if (end) {
      // Shallow arched label and slit under the apex of the garden gable.
      for (const s of [-1, 1]) k.box(s * 0.72, 8.29, 0.13, 1.51, 0.136, 0.26, trim, 0, 0, -0.16 * s)
      k.box(0, 10.76, 0.14, 0.19, 1.07, 0.13, 'matte:#392c29')
    }
    // The middle bay connects the two buildings at ground level.
    if (n === 8 && i === 5) continue
    const low = hole(x, end ? 1.34 : 1.7, 0.63, 1.31, 0.22)
    openings.push(low)
    quad(k, low.l, low.r, low.y, low.Y, -0.22, 'glass:#4d5f66')
    quad(k, x - 0.05, x + 0.05, low.y, low.Y, -0.14, trim)
    k.box(x, 0.55, 0, low.r - low.l + 0.26, 0.13, 0.51, trim)
  }
  pierced(k, [-w / 2, w / 2], [base, 8.2], openings, brick)
  if (end) return
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * pitch
    k.box(x, (7.68 + base) / 2, 0.39, 0.82, 7.68 - base, 0.87, brick)
    k.box(x, 7.68, 0.43, 0.89, 0.13, 0.92, trim)
    k.box(x, 8.02, 0.42, 0.82, 0.53, 0.84, brick)
    for (const z of [0, 0.84]) k.tri([x - 0.41, 8.28, z], [x + 0.41, 8.28, z], [x, 8.72, z], trim)
    for (const s of [-1, 1])
      sheet(
        k,
        [
          [x, 8.72, 0],
          [x, 8.72, 0.84],
          [x + s * 0.41, 8.28, 0.84],
          [x + s * 0.41, 8.28, 0],
        ],
        trim
      )
  }
}

// Looking down the aisle from the door towards the garden window, as in
// the masthead at https://www.girton.cam.ac.uk/about-girton/library-archive/library
// The transverse shelving breaks for the long central tables. No public entry.
function readingRoom(k: Kit, bay: number) {
  const walnut = 'matte:#74513a'
  k.box(0, floor, 0, 25.48, 0.029, 2.17, 'matte:#b3a58e')
  k.box(-4.63, 4.64, -4.78, 14.62, 4.56, 0.17, 'matte:#efe5d1')
  for (let j = -3; j <= 3; j++) {
    const x = j * bay
    for (const s of [-1, 1]) {
      k.box(x, 7.12, s * 2.28, 0.24, 0.235, 5.01, walnut, s * 0.409)
      if (j && (s === 1 || j >= -1))
        k.at(x + 0.005, floor, s * 2.79, -Math.PI / 2, () => casework(k, 3.41, j + 5, oak, j >= 2))
      if (s === -1 && j < -1) continue
      k.at(x + bay * 0.5, floor, s * 2.74, 0, () => {
        table(k, 1.1, 1.59, oak, walnut)
        sheet(
          k,
          [
            [-0.08, 0.744, 0.135],
            [0.19, 0.744, 0.101],
            [0.23, 0.744, 0.428],
            [-0.04, 0.744, 0.462],
          ],
          '#ede1c3'
        )
        for (const t of [-1, 1]) k.at(t * 0.81, 0, -0.14, (-t * Math.PI) / 2, () => chair(k, '#884839', walnut))
        upright(k, 0, 0.91, -0.38, 0.041, 0.34, 'metal:#b38446')
        k.box(0, 1.11, -0.38, 0.26, 0.11, 0.14, 'metal:#b99653')
      })
    }
  }
  for (const j of [-2, 0, 2]) {
    upright(k, j * bay, 6.74, 0, 0.046, 2.9, walnut)
    k.cyl(j * bay, 5.23, 0, 0.19, 0.37, 0.23, 'enamel:#ffebbe', 9)
    k.cyl(j * bay, 5.12, 0, 0.38, 0.38, 0.045, 'metal:#af8039', 9)
  }
  k.box(6.11, floor + 0.59, 0, 1.64, 1.18, 0.79, oak)
  for (const s of [-1, 1]) k.box(6.11, floor + 1.27, s * 0.21, 1.77, 0.07, 0.52, walnut, s * 0.37)
}

// The 1931–32 library has an upper reading room and an east return into
// New Wing. Keep its tall lights above the adjacent 2005 archive roof.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
export default {
  id: 'w155223753',
  name: 'Girton College Library',
  partOf: 'w155223719',
  view: [-2217, -2621, -2237, -2639, 6.1],
  eaves: 8.2,
  roofRise: 4.8,
  mass(k, site) {
    level(k, site.points, 0.11, 'matte:#71513c')
    level(k, site.points, floor, 'matte:#a4754e')
    return ranges(k, site, {
      eaves: 8.2,
      ridge: 13,
      hall: true,
      later: true,
      floors: 2,
      bays: { 1: 1, 3: 2 },
      roofs: [[1, 14.44, 4, 0, 0, 4.1]],
      side(k, { w }, base, i) {
        if (i !== 0 && i !== 5 && i !== 6 && i !== 7) return false
        libraryWall(k, w, base, i === 6 ? 8 : i === 0 ? 3 : 1)
        if (i === 6)
          k.at(0, 0, -5.115, 0, () => {
            pitched(k, {
              w: w / 2,
              d: 5.115,
              eaves: 8.2,
              ridge: 13,
              finish: 'plainClay:#775144',
              wall: brick,
              over: 0.76,
              verge: 0.1,
              trim: burnt,
            })
            readingRoom(k, (w - 0.83) / 8)
          })
        return true
      },
    })
  },
} satisfies BuildingDetail
