import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

const wall = 'gault:#b1a17b'
const paint = '#e5dece'
const trim = '#484246'
const roof = 'slate:#575c63'
const eaves = 8.391
const ridge = 10.592

// The high sash windows sit just below the broad eaves. The clipped
// hedge obscures most of the ground floor on the approach from Cambridge.
// https://www.geograph.org.uk/photo/6323408
function windowBay(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.009, w + 0.11, h + 0.13, 0.061, '#514b40')
  sashWindow(k, x, y, 0.037, w, h, 3, paint)
  k.box(x, y - h / 2 - 0.076, 0.066, w + 0.243, 0.131, 0.227, 'stone:#b8a685')
  k.box(x, y + h / 2 + 0.129, 0.033, w + 0.184, 0.189, 0.111, 'gault:#bca77d')
}

function chimney(k: Kit, x: number, z: number, y: number) {
  k.box(x, (eaves + y - 0.454) / 2, z, 1.144, y - eaves + 0.454, 0.629, wall)
  for (const [h, w, d] of [
    [0.397, 1.293, 0.761],
    [0.256, 1.418, 0.844],
    [0.087, 1.376, 0.796],
  ])
    k.box(x, y - h, z, w, 0.159, d, wall)
  k.box(x, y + 0.028, z, 1.474, 0.084, 0.857, 'stone:#978a76')
  for (const s of [-1, 1]) {
    k.cyl(x + s * 0.294, y + 0.279, z, 0.12, 0.132, 0.434, 'brick:#674335', 9)
    k.cyl(x + s * 0.294, y + 0.489, z, 0.146, 0.146, 0.074, 'brick:#78503a', 9)
    k.cyl(x + s * 0.294, y + 0.527, z, 0.098, 0.098, 0.008, '#393128', 9)
  }
}

// The southern end turns away from the road in a broad, shallow bow.
// Its casements are mostly screened from the lane.
function southernBay(k: Kit, depth: number, projection: number) {
  const mid = depth / 2
  const arc = (theta: number): [number, number] => [mid + mid * Math.sin(theta), projection * Math.cos(theta)]
  for (let i = 0; i < 7; i++) {
    const [a, z] = arc((i / 7 - 0.5) * Math.PI)
    const [b, v] = arc(((i + 1) / 7 - 0.5) * Math.PI)
    const w = Math.hypot(b - a, z - v)
    k.at((a + b) / 2, 0, (v + z) / 2, Math.atan2(z - v, b - a), () => {
      k.box(0, (eaves - 0.608) / 2, -0.071, w + 0.04, eaves + 0.608, 0.155, wall)
      k.box(0, eaves - 0.186, -0.026, w + 0.164, 0.159, 0.297, trim)
      if (i % 2 === 1) for (const y of [2.094, 5.177]) windowBay(k, 0, y, Math.min(w - 0.231, 1.207), 1.777)
    })
    k.tri([a, eaves, z], [b, eaves, v], [mid, eaves + 0.41, -0.028], roof)
  }
}

function roofLight(k: Kit, x: number, z: number, y: number, angle: number) {
  k.at(x, y, z, Math.PI / 2, () => {
    k.box(0, 0.037, 0, 0.997, 0.087, 1.273, 'metal:#575c60', angle)
    k.box(0, 0.093, 0, 0.851, 0.068, 1.138, 'glass:#7293ac', angle)
  })
}

function principal(k: Kit, w: number) {
  // The short hipped end faces the bend, with one square rooflight on
  // either side of the chimney. The front sashes share fine stone sills.
  const d = 9.609
  const halfHip = 4.608
  const start = 0.618
  const span = w - start
  k.box((w + start) / 2, (eaves - 0.81) / 2, -d / 2, span, eaves + 0.81, d, wall)
  k.at((w + start) / 2, 0, -d / 2, 0, () =>
    pitched(k, {
      w: span / 2,
      d: d / 2,
      hips: [halfHip, halfHip],
      eaves,
      ridge,
      over: 0.247,
      verge: 0.257,
      wall,
      finish: roof,
      trim,
    })
  )
  for (const y of [eaves - 0.228, eaves - 0.102]) {
    k.box((w + start) / 2, y, -d / 2, span + 0.146, 0.123, d + 0.136, y < eaves - 0.13 ? 'gault:#ad9164' : trim)
  }
  for (const x of [2.311, 5.686, 9.161, 12.686]) {
    windowBay(k, x, eaves - 1.676, 1.177, 1.971)
    windowBay(k, x, 2.107, 1.199, 2.071)
  }
  for (const x of [start + 0.083, w - 0.083])
    k.cyl(x, (eaves - 0.389) / 2, 0.127, 0.057, 0.057, eaves + 0.261, trim, 8)
  k.at(w, 0, 0, Math.PI / 2, () => {
    for (const x of [2.478, 7.216]) {
      windowBay(k, x, 2.161, 1.178, 2.128)
      windowBay(k, x, eaves - 1.655, 1.185, 1.957)
    }
  })
  for (const x of [start + 0.58, w - 0.473])
    k.at(x, 0, -d / 2, Math.PI / 2, () => chimney(k, 0, 0, eaves + 2.849))
  for (const z of [-2.697, -6.91])
    roofLight(k, w - 1.934, z, eaves + ((ridge - eaves) * 1.934) / halfHip, Math.atan2(ridge - eaves, halfHip))
  k.at(start, 0, -d, -Math.PI / 2, () => southernBay(k, d, 0.637))
  k.at(w, 0, -d, Math.PI, () => {
    for (const x of [2.198, 12.754])
      for (const y of [2.008, eaves - 1.696]) plainSash(k, x, y, 0.014, 1.089, 1.784)
  })
}

function serviceWing(k: Kit) {
  const centre = 6.548
  const finish = 'gault:#b59e70'
  k.box(centre, 2.197, -15.422, 6.204, 5.824, 11.761, finish)
  k.at(centre, 0, -15.422, Math.PI / 2, () =>
    pitched(k, {
      w: 5.881,
      d: 3.102,
      hips: [2.794, 0],
      eaves: 5.107,
      ridge: 6.879,
      over: 0.166,
      verge: 0.127,
      wall: finish,
      trim,
      finish: roof,
    })
  )
  for (const s of [-1, 1]) {
    k.at(centre + s * 3.102, 0, -15.422, (s * Math.PI) / 2, () => {
      for (const x of [-3.838, -0.115, 3.941]) {
        plainSash(k, x, 3.746, 0.038, 1.009, 1.343)
        if (x > 0 && s > 0) entrance(k, x, 0.088, '#3a4746')
        else plainSash(k, x, 1.461, 0.018, 1.048, 1.422)
      }
    })
  }
  k.at(centre, 0, -21.3, Math.PI, () => {
    for (const x of [-1.511, 1.522]) for (const y of [1.511, 3.726]) plainSash(k, x, y, 0.019, 1.013, 1.406)
  })
}

export default {
  id: 'w179316422',
  name: 'North End House, Grantchester',
  view: [-1562.255, 2188.824, -1587.91, 2217.451, 5.616],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1589.947, 2219.673) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], (w) => {
        principal(k, w)
        serviceWing(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
