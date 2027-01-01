import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import { depth, front, side, width } from '../regional/places/plans/gentleGroom'
import { opening, panel, sheet, type Point } from './botolphMasonry'
import { salon } from './gentleGroomShop'
import { run } from './grantchesterCottages'
import { face } from './grantchesterSchool'
import type { BuildingDetail } from './types'

// Colin Bass, IMG_9937, after the flat-roofed branch closed.
// https://www.michellebullivant.com/cambridgeshirehistory/stulpfield-road-grantchester
const wall = 'stock:#e4b593:#b48062:0.35'
const mortar = 'stock:#f4c791:#bb9468:0.21'
const roof = 'plainClay:#765c50'
const white = '#f4f1e8'
const boarding = 'matte:#564239'
const eaves = 4.083
const ridge = 6.845

// Three gables, the first two linked by a low flat roof above the old
// lintel. Each little pitched roof dies into the main slope at the back.
function dormer(k: Kit, x: number, half: number, lights: number) {
  const foot = 4.288,
    high = 5.51,
    peak = 6.167
  const meet = (y: number) => ((y - eaves) * depth) / (2 * (ridge - eaves)) - 0.425
  k.at(x, 0, -0.425, 0, () => {
    panel(k, 0, (foot + high) / 2, 0, half * 2, high - foot, boarding)
    k.tri([-half, high, 0], [half, high, 0], [0, peak, 0], boarding)
    for (let i = 0; i < 12; i++) {
      const y = foot + i * 0.146
      const span = y < high ? half : (half * (peak - y)) / (peak - high)
      k.box(0, y, 0.008, span * 2, 0.022, 0.023, i % 2 ? '#271f1c' : '#352724')
    }
    const e = half + 0.104
    const a: Point = [0, peak, 0.151],
      b: Point = [0, peak, -meet(peak)]
    for (const sign of [-1, 1]) {
      const z = -meet(high),
        u = sign * half,
        v = sign * e
      const c: Point = [v, high, 0.151],
        d: Point = [v, high, z]
      if (sign > 0) sheet(k, a, c, d, b, roof)
      else sheet(k, b, d, c, a, roof)
      const r: Point = [u, foot, 0],
        s: Point = [u, high, 0],
        t: Point = [u, high, z]
      const uv: [number, number][] = [
        [0, foot],
        [0, high],
        [-z, high],
      ]
      if (sign < 0) k.tri(r, s, t, boarding, uv)
      else k.tri(r, t, s, boarding, [uv[0], uv[2], uv[1]])
      const tilt = Math.atan2(peak - high, e)
      k.box(
        v / 2,
        (peak + high) / 2 - 0.051,
        0.167,
        Math.hypot(e, peak - high) + 0.087,
        0.125,
        0.07,
        white,
        0,
        0,
        -sign * tilt
      )
      k.box(v, high - 0.067, (0.153 + z) / 2, 0.062, 0.137, 0.153 - z, white)
    }
    glazed(k, 0, 4.414, lights, 1.022, { frame: white, glass: 'glass:#778683', sill: white })
    // Slim planted bars on the paired casements. The opening top light
    // is on the right, hinged at the head.
    for (const s of [-1, 1]) {
      k.box(s * lights * 0.249, 4.924, 0.073, 0.022, 0.945, 0.018, white)
      for (const y of [4.776, 5.051, 5.273])
        k.box(s * lights * 0.246, y, 0.073, lights / 2 - 0.053, 0.019, 0.016, white)
    }
    k.box(lights * 0.246, 5.143, 0.086, lights / 2, 0.05, 0.057, white)
    k.box(lights * 0.246, 5.255, 0.109, lights / 2, 0.221, 0.035, 'glass:#576363', -0.31)
    k.box(lights * 0.246, 5.151, 0.155, lights / 2, 0.045, 0.05, white)
  })
}

function upper(k: Kit) {
  k.at(width / 2, 0, -depth / 2, 0, () =>
    pitched(k, {
      w: width / 2,
      d: depth / 2,
      eaves,
      ridge,
      finish: roof,
      wall: mortar,
      trim: white,
      over: 0.151,
      verge: 0.113,
    })
  )
  // The blank aprons by the two gables are one continuous run of dark
  // weatherboarding. A small white outlet drains onto the tiles.
  k.box(2.646, 4.878, -0.942, 1.474, 1.158, 1.079, boarding)
  k.box(2.646, 5.459, -1.179, 1.409, 0.092, 1.661, 'metal:#49403a')
  k.box(2.646, 5.49, -0.332, 1.398, 0.097, 0.093, white)
  for (let i = 0; i < 8; i++) k.box(2.654, 4.436 + 0.146 * i, -0.398, 1.242, 0.022, 0.017, '#2b2420')
  k.cyl(2.627, 4.931, -0.29, 0.036, 0.036, 1.115, white, 7)
  k.rod(2.627, 4.416, -0.29, 2.576, 4.167, -0.014, 0.038, white, 7)
  dormer(k, 1.416, 0.684, 1.068)
  dormer(k, 3.926, 0.711, 1.125)
  dormer(k, 7.076, 1.285, 1.217)
  k.box(width / 2, 3.982, 0.234, width + 0.231, 0.061, 0.113, white)
  k.cyl(7.594, 1.915, 0.079, 0.044, 0.044, 4.043, white, 8)
  k.rod(7.594, 3.705, 0.079, 7.594, 3.963, 0.232, 0.044, white, 8)
  for (const y of [0.432, 2.12, 3.458]) k.box(7.594, y, 0.065, 0.129, 0.042, 0.152, '#d3cbbb')
}

function original(k: Kit) {
  face(k, width, eaves, [opening(2.44, 4.593, 0.127, 2.82, 0.132)], wall)
  // The darker brickwork above the sealed letter slot marks the old parapet.
  panel(k, width / 2, 3.527, 0.003, width, 1.075, mortar)
  panel(k, 6.985, 2.882, 0.004, 4.152, 0.441, 'stock:#c39279:#a3714b:0.2')
  for (let i = 0; i < 8; i++)
    panel(
      k,
      5.737 + (i % 2) * 0.049,
      0.767 + i * 0.119,
      0.007,
      i === 7 ? 0.377 : 0.511,
      0.124,
      'stock:#ffe3b9:#c58569:0.13'
    )
  salon(k)
  k.cyl(8.273, 2.702, 0.107, 0.164, 0.177, 0.14, '#393b40', 5, Math.PI / 2)
  k.cyl(8.273, 2.712, 0.184, 0.128, 0.132, 0.041, 'enamel:#233859', 5, Math.PI / 2)
  k.box(8.273, 2.614, 0.209, 0.137, 0.026, 0.022, '#bbb7a8')
  k.at(width, 0, 0, Math.PI / 2, () => {
    face(k, depth, eaves, [], wall)
    panel(k, depth / 2, 3.527, 0.003, depth, 1.075, mortar)
    k.box(3.498, 1.186, 0.031, 1.094, 2.206, 0.071, '#8f785b')
    k.box(3.498, 1.166, 0.074, 0.973, 2.127, 0.038, 'enamel:#e7e6dc')
    k.box(3.195, 1.117, 0.116, 0.117, 0.044, 0.046, 'metal:#454039')
    glazed(k, 4.763, 2.998, 1.064, 1.239, { lights: 1, glass: 'glass:#798a87', sill: '#703f34' })
    k.cyl(0.687, 1.754, 0.047, 0.024, 0.024, 3.536, 'metal:#936a51', 6)
  })
  k.at(width, 0, -depth, Math.PI, () => {
    face(k, width, eaves, [], wall)
    for (const x of [2.26, 6.689]) glazed(k, x, 1.281, 1.38, 1.035)
  })
  k.at(0, 0, -depth, -Math.PI / 2, () => face(k, depth, eaves, [], wall))
  const w = -side.left,
    d = side.from - side.to
  k.box(-w / 2, side.h / 2 - 0.243, (side.from + side.to) / 2, w, side.h + 0.486, d, wall)
  k.box(-w / 2, side.h, (side.from + side.to) / 2, w + 0.084, 0.114, d + 0.132, 'metal:#605749')
}
export default {
  id: 'w179424809',
  name: 'Gentle Groom, Grantchester',
  aliases: ['Gentle Groom'],
  tenantUnverified: true,
  view: [-1861.94, 2578.24, -1847.33, 2572.47, 2.19],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    run(k, front(0, 0), front(width, 0), () => {
      const grade = k.scope === 'district' ? k.ground(width / 2, 0.22) - foundationLevel(b) : 0
      k.at(0, grade, 0, 0, () => {
        original(k)
        upper(k)
      })
    })
    return true
  },
} satisfies BuildingDetail
