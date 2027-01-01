import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { glazed, pitched, sheet as slope } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01. From the east, the low wing joins the hall.
// The upper floor starts 13 m along the walk and sits behind
// a lean-to on the café side. EA composite TL4555.
// https://www.perse.co.uk/our-school/facilities/
const brick = coat('gault:#c8ae85')
const frame = 'metal:#dfdfd6'
const lead = 'metal:#67696a'
const slate = 'slate:#838182'
const low = 2.67
const eaves = 6.233
const ridge = 7.843

function light(k: Kit, x: number, up = false) {
  glazed(k, x, up ? 3.964 : 0.823, 2.143, up ? 1.742 : 1.476, {
    frame,
    glass: up ? 'glass:#658ba3' : 'streetWindow:#728087',
    lights: 3,
    transom: 0.708,
    sill: 'castConcrete:#c4beaf',
  })
}

function entry(k: Kit, x: number) {
  k.box(x, 1.179, 0.016, 1.912, 2.413, 0.111, lead)
  for (const d of [-1, 1]) {
    const u = x + d * 0.454
    sheet(k, u - 0.406, u + 0.406, 0.193, 2.241, 0.08, 'glass:#49626a')
    k.box(x + d * 0.129, 1.12, 0.118, 0.039, 0.627, 0.099, frame)
  }
}

function elevations(k: Kit, p: Vec2[]) {
  for (const [i, a] of p.entries()) {
    onFacet(k, a, p[(i + 1) % p.length], (w) => {
      if (i === 6 || i === 8 || i === 0) return
      const h = i === 4 || i === 5 || i === 7 ? low : eaves
      panel(k, 0, w, -0.497, h, 0, brick)
      if (i === 2 || i === 3 || i === 5) {
        const n = i === 3 ? 3 : 4
        for (let j = 0; j < n; j++) {
          const x = (w * (j + 0.5)) / n
          if (i === 2 && j === n - 1) entry(k, w - 1.148)
          else light(k, x)
          if (i !== 5) light(k, x, true)
        }
        k.cyl(0.24, h / 2, 0.075, 0.049, 0.049, h + 0.157, lead, 6)
      }
      if (i !== 7) return
      // Keep the spur w1513929122 at the link to the garden.
      entry(k, 24.29)
      for (const x of [1.67, 4.93, 8.23, 11.456, 14.701, 17.08]) light(k, x)
      for (let j = 0; j < 6; j++) light(k, 27.143 + j * 3.542)
      for (const x of [6.37, 21.62, 35.23]) k.cyl(x, low / 2, 0.082, 0.052, 0.052, low + 0.132, lead, 7)
    })
  }
}

function returns(k: Kit) {
  const roof = { eaves: low, finish: slate, trim: lead, wall: brick.tint, over: 0.36, verge: 0.16 }
  k.at(6.592, 0, -4.14, 0, () => pitched(k, { ...roof, w: 6.592, d: 4.14, ridge: 4.532 }))
  k.at(30.34, 0, -6.172, 0, () => pitched(k, { ...roof, w: 17.17, d: 3.662, eaves, ridge }))
  // The ridge ends above the stepped garden elevation. The two
  // adjoining classrooms hide the western gable.
  k.at(13.174, 0, -6.172, -Math.PI / 2, () => panel(k, -3.662, 3.662, 2.55, eaves, 0, brick))
  k.at(13.17, 0, -2.51, 0, () => {
    panel(k, 0, 34.296, low - 0.08, eaves, 0, brick)
    for (let j = 0; j < 10; j++) light(k, (j + 0.5) * 3.427, true)
  })
  slope(
    k,
    [
      [13.09, 2.568, 0.31],
      [47.43, 2.568, 0.31],
      [47.43, 3.529, -2.58],
      [13.09, 3.529, -2.58],
    ],
    slate
  )
  k.box(30.26, 2.554, 0.318, 34.34, 0.124, 0.137, lead)
}

export default {
  id: 'w1513761946',
  partOf: 'w648181527',
  name: 'Offices',
  view: [1424.921, 2547.188, 1432.51, 2542.45, 3.42],
  wall: brick.tint,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    elevations(k, b.points)
    onFacet(k, b.points[7], b.points[8], () => returns(k))
    return true
  },
} satisfies BuildingDetail
