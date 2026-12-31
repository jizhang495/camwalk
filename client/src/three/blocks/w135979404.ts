import type { Kit } from '../kit'
import { boarding, boatDoor, lights, onPlan, slab, stud, yard } from '../regional/boathouseParts'
import { coat, on, roof, slope, type Point } from '../regional/defrevilleParts'
import type { BuildingDetail } from './types'

// No. 10 Water Street. The narrow gable and balcony face the Cam. The
// lower lean-to faces the old ferry landing, beside the Green Dragon.
// https://www.geograph.org.uk/photo/2800056
// https://www.geograph.org.uk/photo/6071595
// https://cambridgeppf.org/wp-content/uploads/2025/04/chestertonferrylaneconservationareaphotosurvey.pdf#page=29
const timber = '#383432'
const trim = '#e8e3d7'
const red = '#a43b48'
const cover = coat('mossyClay:#515141')
const eaves = 4.67
const ridge = 6.07
const end = 10.41
const width = 3.64
const back = 17.31
const side = 5.73
const low = -0.49
const mid = width / 2

function balcony(k: Kit) {
  slab(k, [1.17, 2.47], [-0.67, 0.01], 2.644, 0.106, '#51413a')
  for (const x of [1.24, 2.4]) {
    k.box(x, 2.487, 0.306, 0.119, 0.153, 0.72, timber)
    k.box(x, 3.094, 0.31, 0.084, 0.931, 0.072, red)
    k.box(x, 3.56, 0.315, 0.098, 0.082, 0.681, red)
    k.box(x, 2.735, 0.315, 0.078, 0.093, 0.681, red)
    for (let i = 0; i <= 3; i++) k.box(x, 3.155, 0.089 + i * 0.143, 0.059, 0.81, 0.087, red)
  }
  for (const y of [2.727, 3.554]) k.box(mid, y, 0.658, 1.293, 0.099, 0.102, red)
  for (let i = 0; i <= 8; i++) {
    const post = i === 0 || i === 8
    k.box(1.233 + i * 0.147, 3.132, 0.664, post ? 0.098 : 0.079, post ? 1.018 : 0.801, 0.085, red)
  }
}

function gable(k: Kit) {
  k.tri([0, eaves, 0], [width, eaves, 0], [mid, ridge, 0], timber)
  for (let i = 1; i < 8; i++) {
    const rise = i * 0.17
    k.box(mid, eaves + rise, 0.008, width * (1 - rise / (ridge - eaves)), 0.016, 0.019, '#211f1f')
  }
}

function river(k: Kit) {
  // Deep jambs take the shutter back behind the tarred boards.
  for (const x of [0.314, width - 0.314]) {
    boarding(k, x - 0.314, x + 0.314, low, eaves, 0, timber, 0.17)
    k.box(x, (eaves + low) / 2, -0.087, 0.628, eaves - low, 0.158, '#292422')
  }
  boarding(k, 0.628, width - 0.628, 1.736, 2.684, 0, timber, 0.17)
  k.box(mid, 2.21, -0.077, 2.384, 0.948, 0.146, '#241f1e')
  boatDoor(k, mid, low, 1.736, 2.384, '#487047', { look: 'roller', z: -0.113 })
  lights(k, mid, 2.684, eaves, 2.384, [8, 4], trim, {
    z: -0.081,
    bar: 0.027,
    edge: 0.078,
    glass: 'glass:#635d50',
  })
  for (let i = -2; i <= 2; i++) k.box(mid + i * 0.575, 3.676, -0.022, 0.069, 1.976, 0.098, trim)
  k.box(mid, 2.668, 0.016, 2.473, 0.077, 0.17, trim)
  k.box(mid, 4.692, -0.014, 2.496, 0.104, 0.213, trim)
  gable(k)
  balcony(k)
  for (const s of [-1, 1]) stud(k, [mid, 5.103], [mid + s * 0.514, 4.744], 0.052, trim)
  k.box(mid, ridge - 0.114, 0.151, 0.06, 0.79, 0.054, trim)
}

function sideRange(k: Kit) {
  const upper: Point = [width, 3.54, -0.95]
  const a: Point = [side + 0.162, 2.821, -0.39]
  const b: Point = [width, 2.821, -0.39]
  const c: Point = [side + 0.162, 2.821, -end]
  slope(k, [a, b, upper], cover)
  slope(k, [a, c, [width, 3.54, -end], upper], cover)
  k.box((width + side) / 2, 2.753, -0.4, 2.41, 0.139, 0.128, timber)
  k.box(side + 0.149, 2.761, -5.403, 0.106, 0.155, 10.03, '#222322')
  on(k, [width, 0.54], [side, 0.54], (w) => boarding(k, 0, w, low, 2.819, 0, timber))
  on(k, [side, 0.54], [side, back], (w) => {
    boarding(k, 0, w, low, 2.822, 0, '#3a3534', 0.171)
    boatDoor(k, 1.649, low, 2.526, 2.891, '#282828', { look: 'boards', z: 0.031 })
    for (const x of [0.123, 1.643, 3.187, 4.844]) k.box(x, 1.2, 0.092, 0.116, 3.223, 0.123, '#252423')
    for (const x of [4, 11.94]) lights(k, x, 1.33, 2.249, 0.74, [2, 3], trim, { z: 0.036 })
    k.box(8.194, 0.011, 0.012, 16.48, 0.819, 0.071, '#252321')
  })
  // The lower ridge continuing inland and its back wall are estimated
  // from the Environment Agency last returns on the edge of the plot.
  roof(k, {
    u: [0, side],
    v: [end - 0.49, back],
    along: 'v',
    ends: ['hip', 'hip'],
    cover,
    ridge: 4.075,
    eaves: 2.82,
    hip: 1.174,
    over: 0.133,
  })
  on(k, [side, back], [0, back], (w) => {
    boarding(k, 0, w, low, 2.82, 0, timber)
    lights(k, 1.71, 1.2, 2.24, 1.38, [4, 3], trim, { z: 0.034 })
    boatDoor(k, 4.116, low, 2.2, 1.115, '#302c29', { z: 0.04, leaves: 1 })
  })
}

export default {
  id: 'w135979404',
  name: 'Water Street Boathouse',
  view: [1955.94, -1478.86, 1920.25, -1489.29, 3.64],
  wall: timber,
  roof: cover.tint,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    onPlan(k, site, 0, 0, () => {
      river(k)
      on(k, [width, 0], [width, end], (w) => {
        boarding(k, 0, w, low, eaves, 0, timber, 0.17)
        lights(k, 1.795, 3.772, 4.47, 1.97, [6, 2], trim, { z: 0.03 })
        lights(k, 8.05, 3.777, 4.464, 0.58, [2, 2], trim, { z: 0.03 })
      })
      on(k, [width, end], [0, end], (w) => {
        boarding(k, 0, w, low, eaves, 0, timber)
        gable(k)
      })
      on(k, [0, end], [0, 0], (w) => {
        boarding(k, 0, w, low, eaves, 0, timber, 0.17)
        for (const x of [2.02, 7.93]) lights(k, x, 3.5, 4.41, 1.237, [4, 2], trim, { z: 0.039 })
      })
      on(k, [0, back], [0, end], (w) => boarding(k, 0, w, low, 2.821, 0, timber))
      roof(k, {
        u: [0, width],
        v: [0, end],
        along: 'v',
        ends: ['gable', 'gable'],
        cover,
        ridge,
        eaves,
        board: trim,
        over: 0.102,
        verge: 0.151,
      })
      sideRange(k)
      // The mapped bank stops short of the boat door. Carry a short
      // concrete slip to it and leave the old ferry approach open.
      yard(
        k,
        0,
        [
          [0, 0.03],
          [width, 0.03],
          [width, -3.47],
          [0, -3.75],
        ],
        'castConcrete:#857f70'
      )
    })
    return true
  },
} satisfies BuildingDetail
