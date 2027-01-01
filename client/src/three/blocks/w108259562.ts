import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bay, brick, casements, frame, veranda } from '../regional/hundredHouses'
import { pitch, rect } from '../regional/magdaleneRiver'
import { glazed } from '../regional/placeParts'
import { origin, office, yaw } from '../regional/places/plans/hundredHouses'
import type { BuildingDetail } from './types'

// R H Partnership, 2004. The photograph fixes both gables, the dormer
// positions on the west slope, and the covered entrance. EA TL4555
// profiles put the ridge just above 11 m and the west gutter near 2.6 m.
// The back and the east windows are estimates. The reception stays shut.
// https://www.cambridge2000.com/cambridge2000/html/2008/P40225102e.html
// https://www.hhs.org.uk/about-us/contact-us/
const eaves = 5.921,
  ridge = 11.352,
  width = 10.171,
  depth = 22.923
const slate = 'slate:#575c63'
const metal = 'metal:#858487'
const timber = 'weatheredOak:#ad8656'
const centre = width / 2
const slope = (ridge - eaves) / centre
function end(k: Kit, back: boolean) {
  const ring: Vec2[] = [
    [-centre, -0.48],
    [centre, -0.48],
    [centre, eaves],
    [0, ridge],
    [-centre, eaves],
  ]
  k.at(centre, 0, back ? -depth : 0, back ? Math.PI : 0, () => {
    casements(
      k,
      ring,
      [
        ...(back
          ? [
              { x: -2.154, w: 2.21, sill: 0.847, h: 1.469 },
              { x: 2.172, w: 2.186, sill: 0.847, h: 1.469 },
            ]
          : []),
        { x: 0, sill: 3.812, w: 3.193, h: 1.579 },
        { x: 0, sill: 7.088, w: 1.577, h: 1.606 },
      ],
      brick,
      4
    )
    k.box(0, 9.978, 0.014, 0.408, 0.489, 0.076, 'stone:#e1daca')
    for (const s of [-1, 1]) {
      k.box(s * (centre - 0.387), eaves - 0.169, 0.014, 0.614, 0.277, 0.09, 'stone:#e8deca')
      k.box(
        (s * centre) / 2,
        (ridge + eaves) / 2,
        0.043,
        Math.hypot(centre, ridge - eaves) + 0.232,
        0.112,
        0.113,
        slate,
        0,
        0,
        -s * Math.atan(slope)
      )
    }
  })
}

function sides(k: Kit) {
  for (const s of [-1, 1])
    k.at(s === -1 ? 0 : width, 0, 0, (s * Math.PI) / 2, () => {
      const holes = [2.785, 20.601]
      if (s === 1) holes.push(6.851, 11.157, 15.673)
      const openings = holes.flatMap((v) =>
        [0.921, 3.871].map((sill) => ({ x: s * v, sill, w: 2.048, h: 1.38 }))
      )
      casements(k, rect(Math.min(0, s * depth), -0.44, Math.max(0, s * depth), eaves + 0.028), openings, brick)
      for (const v of [4.317, 19.517]) k.cyl(s * v, 2.812, 0.111, 0.043, 0.067, 5.979, frame, 7)
    })
}

// Flat zinc cheeks run back into the slate plane. Each box stops
// where its upper edge meets the roof, leaving the eaves continuous.
function dormer(k: Kit, u: number, v: number, w: number, top: number, pair = false) {
  const low = eaves + slope * u - 0.072,
    back = (top - eaves) / slope + 0.013
  const middle = (u + back) / 2
  k.box(middle, (low + top) / 2, -v, back - u, top - low, w, metal)
  k.box(middle, top, -v, back - u + 0.096, 0.109, w + 0.092, metal)
  k.at(u - 0.026, 0, -v, -Math.PI / 2, () => {
    const count = pair ? 2 : 1
    for (let i = 0; i < count; i++) {
      const x = ((i + (1 - count) / 2) * w) / count
      glazed(k, x, low + 0.195, w / count - 0.342, top - low - 0.376, {
        frame,
        lights: 3,
        glass: 'glass:#5c696a',
        sill: frame,
      })
    }
  })
}

function covering(k: Kit) {
  for (const [x, a, b] of [
    [width + 0.229, -0.144, depth + 0.165],
    [-0.176, -0.144, office.from],
    [-3.128, office.from, office.to],
    [-0.176, office.to, depth + 0.165],
  ]) {
    const y = ridge - slope * Math.abs(x - centre)
    pitch(
      k,
      [
        [x, y, -a],
        [x, y, -b],
        [centre, ridge, -b],
        [centre, ridge, -a],
      ],
      slate
    )
    k.box(x, y - 0.038, -(a + b) / 2, 0.128, 0.124, b - a, frame)
    if (x === -0.176) {
      for (let j = 0.216; j < b - a; j += 0.476)
        k.box(x + 0.092, y - 0.134, -(a + j), 0.293, 0.128, 0.06, timber)
    }
  }
  for (const v of [office.from, office.to])
    k.box(-1.614, eaves - 1.614 * slope, -v, 4.524, 0.172, 0.135, timber, 0, 0, Math.atan(slope))
  k.box(centre, ridge, -depth / 2, 0.137, 0.109, depth + 0.315, slate)
  dormer(k, 0.735, 2.842, 2.715, 8.624)
  dormer(k, 0.692, 18.753, 2.925, 8.556)
  dormer(k, -2.312, 10.568, 6.403, 5.718, true)
  for (const v of [8.825, 10.58]) {
    const x = 2.368,
      y = eaves + slope * x
    k.box(x, y + 0.055, -v, 1.391, 0.088, 0.979, frame, 0, 0, Math.atan(slope))
    k.box(x - 0.031, y + 0.104, -v, 1.248, 0.044, 0.849, 'glass:#4e545d', 0, 0, Math.atan(slope))
  }
  k.box(1.951, 9.15, -12.581, 1.223, 3.21, 1.097, metal)
  for (const x of [1.575, 2.358]) k.box(x, 10.87, -12.581, 0.083, 0.403, 0.797, frame)
  k.box(1.951, 11.065, -12.581, 1.418, 0.126, 1.289, frame)
}

export default {
  id: 'w108259562',
  name: 'Hundred Houses Society',
  view: [1502.255, -1589.672, 1508.056, -1609.854, 4.44],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      end(k, false)
      end(k, true)
      sides(k)
      bay(k)
      veranda(k)
      covering(k)
    })
    return true
  },
} satisfies BuildingDetail
