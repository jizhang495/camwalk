import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { gravelUV, pave, pitched, sheet, shrub, stack, type P3 } from '../regional/placeParts'
import { glass, hole, pierced, quad, type Hole } from '../regional/wychfieldParts'

// Grantham, 6 Cavendish Avenue. Looking in from the avenue, the front
// bedroom stands over the bay, with the porch and stair set well back.
// Use the archive view for the unusual three-light window and the
// semicircle by the door, and the EA survey for the height of the hips.
const brick = 'brick:#a35c45'
const shade = 'brick:#864330'
const tile = 'slate:#5a5150'
const rough = 'render:#c9b893'
const white = '#ecebe1'
const lead = 'metal:#464342'
const panes = 'glass:#4c5b5c'
const eaves = 6.14

// The same half-round section caps both windows and the whole bay.
// Its very short barrel gives the fascia a visible edge above the glass.
function round(k: Kit, x: number, y: number, z: number, r: number, frame: number, deep: number, fill: string) {
  const steps = Math.ceil(10 + 6 * r)
  const point = (i: number, radius: number, dz: number): P3 => {
    const a = (Math.PI * i) / steps
    return [x + radius * Math.cos(a), y + radius * Math.sin(a), z + dz]
  }
  for (let i = 0; i < steps; i++) {
    const j = i + 1
    k.tri([x, y, z], point(i, r, 0), point(j, r, 0), fill)
    sheet(
      k,
      [point(i, r, 0.034), point(i, r + frame, 0.034), point(j, r + frame, 0.034), point(j, r, 0.034)],
      white
    )
    sheet(
      k,
      [
        point(i, r + frame, 0.034),
        point(i, r + frame, -deep),
        point(j, r + frame, -deep),
        point(j, r + frame, 0.034),
      ],
      deep > 0.3 ? lead : white
    )
    sheet(k, [point(i, r, 0.034), point(j, r, 0.034), point(j, r, 0), point(i, r, 0)], white)
  }
}

function casement(k: Kit, o: Hole, lights: number, bars: number[] = [0.74]) {
  glass(k, o, -0.117, { frame: white, tint: panes, lights, bars })
  k.box((o.l + o.r) / 2, o.y - 0.047, -0.025, o.r - o.l + 0.15, 0.094, 0.245, white)
}

function frontBay(k: Kit) {
  const lower = hole(2.16, 2.31, 0.65, 1.98)
  const middle = hole(2.16, 0.78, 3.78, 1.32)
  const sides = [hole(1.137, 0.78, 3.78, 1.07), hole(3.183, 0.78, 3.78, 1.07)]
  pierced(k, [0, 4.88], [-0.3, 2.76], [lower], brick)
  casement(k, lower, 3, [0.68, 0.85])
  for (const x of [1.39, 2.16, 2.93]) k.box(x, 2.31, -0.079, 0.031, 0.611, 0.04, white)
  pierced(k, [0, 4.88], [2.76, 5.2], [...sides, middle], rough)
  for (const opening of sides) casement(k, opening, 2, [0.54, 0.78])
  casement(k, middle, 2, [0.46, 0.66, 0.84])
  k.box(2.44, 2.81, 0.04, 5.01, 0.14, 0.21, white)
  k.box(2.44, 2.91, 0.059, 5.07, 0.058, 0.23, lead)
  round(k, 2.16, 5.14, 0.016, 1.33, 0.123, 1.87, rough)
  round(k, 2.16, 5.077, 0.045, 0.317, 0.074, 0.048, panes)
  for (const x of [0.712, 1.558, 1.742, 2.578, 2.762, 3.608]) k.box(x, 4.412, 0.023, 0.083, 1.334, 0.091, white)
  k.box(2.16, 5.218, 0.062, 0.039, 0.328, 0.042, white)
  for (const x of [0.871, 3.449]) k.box(x, 5.03, 0.035, 0.66, 0.089, 0.135, white)
  // Set the front gutter behind the curved parapet. Only the two
  // shoulders have a visible horizontal fascia.
  quad(k, 0, 4.88, 5.2, 5.254, 0, rough)
  sheet(
    k,
    [
      [0, 5.254, 0],
      [4.88, 5.254, 0],
      [4.88, 5.254, -0.41],
      [0, 5.254, -0.41],
    ],
    lead
  )
  for (const [l, r] of [
    [0, 0.72],
    [3.6, 4.88],
  ])
    k.box((l + r) / 2, 5.223, 0.018, r - l, 0.107, 0.105, white)
  k.at(2.44, 0, -2.421, 0, () =>
    pitched(k, {
      w: 2.44,
      d: 2.1,
      eaves: 5.368,
      ridge: 6.87,
      finish: tile,
      wall: brick,
      hips: [2.1, 2.1],
      over: 0.12,
    })
  )
}

function entrance(k: Kit) {
  const door = hole(6.39, 1.28, 0.173, 2.23, 0.21)
  const upper = [hole(6.34, 1.66, 4.05, 1.67), hole(9.53, 1.62, 4.05, 1.67)]
  pierced(k, [4.88, 12.28], [-0.32, eaves], [door, ...upper], brick)
  for (const window of upper) casement(k, window, 3, [0.61, 0.79])
  // White-painted door recessed inside its red brick surround.
  quad(k, door.l, door.r, door.y, door.Y, -0.201, shade)
  quad(k, 5.946, 6.834, 0.18, 2.282, -0.193, white)
  glass(k, hole(6.39, 0.668, 1.39, 0.757), -0.168, { tint: panes, frame: white, lights: 3, bars: [0.41] })
  for (const x of [6.208, 6.572]) k.box(x, 0.852, -0.182, 0.291, 0.81, 0.022, '#d6d2c6')
  k.box(6.745, 1.198, -0.129, 0.061, 0.083, 0.113, '#8d733e')
  k.box(6.42, 0.032, 0.43, 3.58, 0.256, 1.365, 'stone:#a18e80')
  for (const x of [5.19, 8.088]) {
    k.cyl(x, 1.523, 0.967, 0.121, 0.143, 2.863, white, 12)
    for (const y of [0.217, 2.773]) k.box(x, y, 0.967, 0.334, 0.179, 0.34, white)
  }
  k.box(6.609, 2.915, 0.656, 3.656, 0.176, 1.368, rough)
  k.box(6.609, 3.026, 0.656, 3.712, 0.064, 1.437, lead)

  round(k, 9.72, 1.421, 0.029, 0.945, 0.08, 0.048, panes)
  k.box(9.72, 1.41, 0.041, 2.16, 0.083, 0.16, white)
  for (let i = -3; i <= 3; i++) {
    const u = i * 0.239
    const h = Math.sqrt(0.945 ** 2 - u ** 2)
    k.box(9.72 + u, 1.421 + h / 2, 0.057, 0.037, h, 0.04, white)
  }
  k.box(9.72, 1.968, 0.067, 1.566, 0.043, 0.04, white)
}

function returns(k: Kit) {
  const face = (w: number, positions: number[], sz: number) => {
    const openings = positions.flatMap((x) => [hole(x, sz, 0.87, 1.65), hole(x, sz, 4.14, 1.48)])
    pierced(k, [0, w], [-0.34, eaves], openings, brick)
    for (const opening of openings) casement(k, opening, 2)
  }
  // Fill the two sides of the bay and the shoulder below the main hip.
  for (const [x, z, turn] of [
    [0, -3.53, -1],
    [4.88, 0, 1],
  ]) {
    k.at(x, 0, z, (turn * Math.PI) / 2, () => {
      quad(k, 0, 3.53, -0.32, 2.85, 0, brick)
      quad(k, 0, 3.53, 2.85, 5.24, 0, rough)
      k.box(1.765, 2.813, 0.03, 3.55, 0.135, 0.186, white)
    })
  }
  quad(k, 0, 4.88, 4.82, eaves, -3.53, brick)
  k.at(0, 0, -13.76, -Math.PI / 2, () => face(10.23, [2.01, 7.46], 1.204))
  k.at(12.28, 0, -3.53, Math.PI / 2, () => face(10.23, [3.717, 7.465], 1.356))
  k.at(12.28, 0, -13.76, Math.PI, () => face(12.28, [1.76, 5.21], 1.88))
  // Lower return at the back, stepped in from the side lane.
  const end = 5.51
  k.at(end, 0, -16.51, Math.PI, () => {
    const lights = [hole(1.39, 1.76, 0.837, 1.55), hole(4.12, 1.7, 0.837, 1.55)]
    pierced(k, [0, end], [-0.32, 3.24], lights, brick)
    for (const opening of lights) casement(k, opening, 2)
  })
  for (const [x, z, turn] of [
    [0, -16.51, -1],
    [end, -13.76, 1],
  ])
    k.at(x, 0, z, (turn * Math.PI) / 2, () => quad(k, 0, 2.75, -0.32, 3.24, 0, brick))
  k.at(end / 2, 0, -15.135, Math.PI / 2, () =>
    pitched(k, { w: 1.375, d: end / 2, eaves: 3.24, ridge: 4.65, finish: tile, wall: brick, over: 0.137 })
  )
}

function house(k: Kit) {
  frontBay(k)
  k.at(0, 0, -3.53, 0, () => entrance(k))
  returns(k)
  k.at(6.14, 0, -8.645, 0, () =>
    pitched(k, { w: 6.14, d: 5.115, eaves, ridge: 8.785, finish: tile, wall: brick, hips: [4.41, 4.39] })
  )
  stack(k, 1.59, -3.02, 5.39, 7.81, shade)
  stack(k, 7.54, -5.04, 6.34, 8.9, shade)
  for (const x of [4.948, 12.18]) k.box(x, 3.04, -3.428, 0.095, 6.044, 0.121, lead)
}

export default {
  id: 'w172294600',
  name: 'Grantham, 6 Cavendish Avenue',
  view: [1598.227, 2141.122, 1602.1, 2162.8, 3.42],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: 8.785 - eaves,
  mass(k, site) {
    if (site.points.length !== 8) return false
    const [x, z] = site.points[4]
    const [X, Z] = site.points[5]
    k.at(x, 0, z, Math.atan2(z - Z, X - x), () => {
      house(k)
      if (k.scope !== 'district') return
      pave(
        k,
        [
          [-0.52, 0.03],
          [4.91, 0.03],
          [4.91, -3.53],
          [12.88, -3.53],
          [12.84, 9.467],
          [7.64, 9.461],
          [0.27, 3.64],
        ],
        0.027,
        'looseGravel:#baac98',
        gravelUV
      )
      shrub(k, 4.581, 0.41, 0.821, '#42642e')
    })
    return true
  },
} satisfies BuildingDetail
