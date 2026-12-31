import type { Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import { later, type Kit } from '../kit'
import { octagon } from '../regional/chestertonOctagon'
import { chair } from '../regional/girtonReading'
import { coat, sheet } from '../regional/homeFinish'
import { sheet as facet } from '../regional/placeParts'
import { origin, yaw } from '../regional/places/plans/chestertonMethodist'
import { frameAt } from '../regional/solidSpans'
import type { BuildingDetail } from './types'

// Chesterton Methodist Church, w135919631. The 2016 view by N Chadwick
// https://www.geograph.org.uk/photo/4958059 gives the old octagon.
// The 2017 entrance and flat-roofed rooms are documented by the contractor
// https://3gcc.co.uk/project/chesterton-methodist-church/ and district.
// EA TL4560 gives the flat roofs and copper pyramid, offset a little
// from the mapped corners. Preserve the corner positions and closed doors.
const brick = coat('brick:#ad7751:#c0a180:0.52').tint
const chocolate = 'metal:#383939'
const white = '#efe8d9'
const glass = 'plateGlass:#a4b3b6'
const board = 'weatheredOak:#a37c55'

function window(k: Kit, x: number, w: number, low: number, high: number, trim: string) {
  const h = high - low
  sheet(k, x - w / 2, x + w / 2, low, high, -0.061, glass)
  for (let i = -1; i <= 1; i++) k.box(x + i * (w / 2 - 0.034), low + h / 2, -0.054, 0.072, h, 0.126, trim)
  for (const y of [low + 0.024, high - 0.571, high - 0.042]) k.box(x, y, -0.048, w, 0.066, 0.132, trim)
  k.box(x, low - 0.045, -0.096, w + 0.099, 0.097, 0.288, '#8d8173')
}

function entry(k: Kit) {
  const mid = -6.427
  k.at(mid, 0, -5.404, 0, () => {
    for (const s of [-1, 1]) {
      window(k, s * 1.469, 1.224, 0.121, 2.532, chocolate)
      k.box(s * 0.424, 1.302, -0.066, 0.055, 2.396, 0.133, chocolate)
      k.box(s * 0.115, 1.04, 0.093, 0.038, 0.581, 0.063, 'metal:#939592')
      for (const h of [0.764, 1.323]) k.box(s * 0.115, h, 0.037, 0.039, 0.036, 0.119, chocolate)
    }
    sheet(k, -0.852, 0.852, 0.072, 2.565, -0.047, glass)
    for (const x of [-0.836, 0, 0.836]) k.box(x, 1.311, -0.04, 0.064, 2.51, 0.122, chocolate)
    for (const y of [0.107, 2.404]) k.box(0, y, -0.046, 1.664, 0.108, 0.122, chocolate)
    k.box(0, 2.667, 0, 4.436, 0.245, 0.224, chocolate)
    k.box(0, 2.641, -2.147, 4.47, 0.148, 4.267, chocolate)
    k.box(0, 0.042, -2.147, 4.49, 0.116, 4.24, '#b8b1a0')
    k.box(0, 1.332, -4.146, 4.473, 2.644, 0.138, white)
    for (const s of [-1, 1]) {
      k.box(s * 0.484, 1.151, -4.012, 0.944, 2.19, 0.126, board)
      k.box(s * 0.484, 1.311, -3.943, 0.524, 1.276, 0.041, 'glass:#6b7578')
    }
  })
  k.box(-8.559, 1.655, -7.568, 0.164, 3.347, 6.952, brick)
  k.at(-4.131, 0, -4.682, -Math.PI / 2, () => window(k, 0, 1.537, 0.138, 2.886, white))
}

function smallHall(k: Kit) {
  // Pale blind boxes, three deep windows and pinboards inside the hires
  // room. https://www.chestertonmethodist.org.uk/smallhall.htm
  k.at(-12.627, 0, -4.188, 0, () => {
    k.box(0, 0.252, -0.105, 8.178, 0.866, 0.199, brick)
    k.box(0, 2.866, -0.105, 8.178, 0.265, 0.199, brick)
    for (const s of [-1, 0, 1]) {
      const x = s * 2.693
      window(k, x, 1.875, 0.697, 2.745, chocolate)
      k.box(x, 2.542, -0.155, 1.884, 0.338, 0.051, '#d8ceaa')
      k.box(x, 0.386, -0.202, 1.76, 0.399, 0.176, white)
    }
    for (const i of [-1.5, -0.5, 0.5, 1.5]) k.box(i * 2.693, 1.717, -0.103, 0.816, 2.055, 0.204, brick)
    for (const s of [-1, 1]) {
      k.cyl(s * 1.346, 2.228, 0.058, 0.124, 0.124, 0.113, '#e4dcb8', 10, Math.PI / 2)
      k.box(s * 3.988, 1.48, -3.478, 0.197, 3.24, 6.954, brick)
      k.box(s * 3.869, 1.48, -3.478, 0.045, 3.226, 6.937, white)
      k.box(s * 1.295, 1.491, -6.633, 2.041, 1.55, 0.091, '#76382d')
      for (const [x, y] of [
        [-0.576, 1.78],
        [0.414, 1.246],
        [0.457, 1.872],
        [-0.133, 1.44],
      ])
        k.box(s * 1.295 + x, y, -6.571, 0.341, 0.423, 0.044, '#e2d8bb')
    }
    k.box(0, 1.498, -6.741, 8.12, 3.037, 0.144, white)
    k.box(0, 0.058, -3.41, 8.126, 0.127, 6.727, '#79736a')
    k.box(0, 2.996, -3.36, 8.171, 0.161, 7.068, white)
    k.box(0, 3.218, -3.358, 8.258, 0.427, 7.097, chocolate)
    k.box(0, 3.451, -3.36, 8.287, 0.056, 7.116, '#706c68')
  })
}

// The smaller 7.5 m chapel and store rooms at the back. Roof geometry
// follows the 1 m profile, glazed door and chair positions are estimated.
// https://www.chestertonmethodist.org.uk/chapel.htm
function chapel(k: Kit) {
  k.box(-9.711, 1.331, -15.101, 6.287, 3.011, 9.897, brick)
  k.box(-9.711, 2.952, -15.101, 6.389, 0.266, 9.966, '#524e42')
  k.box(-6.122, 1.327, -14.85, 1.106, 3.005, 10.059, brick)
  k.at(-12.877, 0, -15.39, -Math.PI / 2, () => {
    for (const x of [-2.096, 0.106, 2.273]) {
      k.box(x, 1.631, 0, 1.346, 1.455, 0.044, white)
      k.box(x, 1.619, 0.047, 1.237, 1.314, 0.073, 'glass:#616961')
      k.box(x, 1.616, 0.096, 0.053, 1.352, 0.063, white)
    }
  })
  k.at(-1.208, 0, -20.47, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        facet(
          k,
          [
            [-4.556, 2.803, 4.556],
            [4.556, 2.803, 4.556],
            [0, 4.347, 0],
          ],
          'metal:#547366'
        )
        k.rod(4.556, 2.821, 4.556, 0, 4.367, 0, 0.036, 'metal:#416054', 6)
        k.box(0, 2.748, 4.449, 9.121, 0.173, 0.21, chocolate)
        if (i === 3) {
          k.box(0, 1.328, 4.297, 8.777, 3.002, 0.241, brick)
          return
        }
        k.at(0, 0, 4.397, 0, () => {
          k.box(0, 0.253, -0.09, 8.833, 0.843, 0.201, brick)
          k.box(0, 2.569, -0.09, 8.833, 0.278, 0.201, brick)
          k.box(0, 1.548, -0.09, 2.672, 1.802, 0.201, brick)
          for (const s of [-1, 1]) {
            k.box(s * 3.652, 1.548, -0.09, 1.544, 1.798, 0.201, brick)
            window(k, s * 2.103, 1.552, 0.674, 2.447, white)
          }
        })
      })
    k.box(0, 0.041, 0, 8.794, 0.118, 8.787, '#394052')
    k.box(0, 2.66, 0, 8.737, 0.138, 8.716, white)
    k.box(0, 0.849, -3.367, 2.013, 0.084, 0.677, board)
    for (const s of [-1, 1]) k.box(s * 0.91, 0.458, -3.36, 0.087, 0.782, 0.53, board)
    for (const x of [-2.228, 0, 2.228]) k.cyl(x, 2.125, 0, 0.167, 0.167, 0.348, '#ffeccd', 8)
    for (const x of [-1.851, -1.252, 1.252, 1.851])
      for (const z of [-0.684, 0.158, 1.051, 1.936])
        k.at(x, 0.101, z, Math.PI, () => chair(k, '#b59172', board))
  })
}

const model: BuildingDetail = {
  id: 'w135919631',
  name: 'Chesterton Methodist Church',
  view: [1896.09, -1854.34, 1919.12, -1854.85, 3.73],
  wall: brick,
  eaves: 3.597,
  roofRise: 4.083,
  roof: 'metal:#89c3ad',
  mass(k, site) {
    if (site.points.length !== 23) return false
    const inv = frameAt([0, 0], -yaw)
    const local = ([x, z]: Vec2) => inv(x - origin[0], z - origin[1])
    const ring = site.points.slice(3, 11).map(local)
    if (k.scope === 'district') {
      const base = foundationLevel(site)
      roofProfiles.set(site, (x, z) => {
        const [u, v] = local([x, z])
        if (u < -4.09) return base + (v > -11 ? 3.337 : 3.029)
        const r =
          v < -15.643 ? Math.max(Math.abs(u + 1.208), Math.abs(v + 20.47)) : Math.hypot(u - 3.11, v + 7.08)
        return base + (v < -15.643 ? 4.35 - 0.345 * r : 7.68 - 0.552 * r)
      })
    }
    const here = (paint: () => void) => k.at(origin[0], 0, origin[1], yaw, paint)
    here(() => octagon(k, ring))
    later(k, () =>
      here(() => {
        smallHall(k)
        entry(k)
      })
    )
    later(k, () => here(() => chapel(k)))
    return true
  },
}
export default model
