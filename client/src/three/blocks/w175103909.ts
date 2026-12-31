import { terrain, type Kit } from '../kit'
import { curtains, glass, plane, quad, upright } from '../regional/clareHallParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Opening } from '../regional/homeBlockPlan'
import { toWorld } from '../regional/homePlan'
import { shrub } from '../regional/placeParts'
import { strip } from '../regional/wallFrame'
import { hole } from '../regional/wychfieldParts'
import { bistro, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Darwin College, photographed from the pavement beside the garage.
// https://www.darwin.cam.ac.uk/wp-content/uploads/2023/09/Accommodation-Handbook-23_24_0.pdf#page=17
// https://www.greatercambridgeplanning.org/media/gzmdolnk/south-newnham-street-appraisal-area-b.pdf#page=8
const oak = '#262329',
  plaster = 'render:#f5f3eb',
  white = '#f6f4ed',
  red = 'brick:#995947',
  tile = 'plain:#734737'

// Plaster and applied half-timber on the surveyed gable. The infill
// follows the four edges of the loft opening in the masonry.
function truss(k: Kit, o: Opening, l: number, r: number, eaves: number, ridge: number) {
  const { x, w, low, top } = o
  const a = x - w / 2,
    b = x + w / 2,
    mid = (l + r) / 2,
    slope = (ridge - eaves) / (mid - l)
  const roof = (u: number) => ridge - slope * Math.abs(u - mid)
  const base = 5.56
  upright(
    k,
    [
      [l, base],
      [a, base],
      [a, roof(a)],
      [l, eaves],
    ],
    plaster,
    0.012
  )
  upright(
    k,
    [
      [b, base],
      [r, base],
      [r, eaves],
      [b, roof(b)],
    ],
    plaster,
    0.012
  )
  quad(k, a, b, base, low, 0.012, plaster)
  upright(
    k,
    [
      [a, top],
      [b, top],
      [b, roof(b)],
      [mid, ridge],
      [a, roof(a)],
    ],
    plaster,
    0.012
  )
  for (const y of [base, low - 0.07]) k.box(mid, y, 0.055, r - l, 0.16, 0.09, oak)
  for (let i = 0; i <= 8; i++) {
    const u = l + 0.07 + ((r - l - 0.14) * i) / 8
    const y = u > a - 0.09 && u < b + 0.09 ? low - 0.07 : roof(u) - 0.07
    k.box(u, (base + y) / 2, 0.053, 0.118, y - base, 0.086, oak)
  }
  for (const u of [a - 0.045, b + 0.045]) k.box(u, (low + top) / 2, 0.04, 0.096, top - low, 0.09, white)
  const paneZ = 0.061 - o.deep
  for (const t of [0.33, 0.67]) {
    const y = low + (top - low) * t
    quad(k, a, b, y - 0.018, y + 0.018, paneZ, white)
  }
  for (let i = 0; i < o.lights; i++) {
    const u = a + ((i + 0.5) * w) / o.lights
    quad(k, u - 0.016, u + 0.016, low, top, paneZ, white)
  }
  k.box(x, top + 0.057, 0.064, w + 0.23, 0.12, 0.12, oak)
  k.box(mid, (top + ridge) / 2, 0.062, 0.125, ridge - top, 0.09, oak)
  for (const s of [-1, 1]) {
    const edge = mid + s * (mid - l)
    strip(k, [edge, eaves, 0.08], [mid, ridge, 0.08], 0.18, 0.14, oak)
    for (const t of [0.28, 0.66]) {
      const y = top + t * (ridge - top)
      strip(
        k,
        [mid, y - 0.18, 0.062],
        [mid + (s * (ridge - y)) / (slope + 0.68), y + ((ridge - y) * 0.68) / (slope + 0.68), 0.062],
        0.103,
        0.084,
        oak
      )
    }
    if (o.lights === 4)
      strip(k, [edge - s * 0.08, low - 0.23, 0.08], [edge - s * 0.91, base + 0.06, 0.08], 0.121, 0.095, oak)
  }
}

// The handbook records a shared kitchen downstairs. The aspect and
// furniture are estimates. This is seen through the closed casements.
function kitchen(k: Kit) {
  lining(k, 4.53, 2.86, 4.2, '#c5bba9', 'wood:#a98867')
  k.box(0, 0.44, -3.84, 4.3, 0.87, 0.61, '#ddd8cf')
  k.box(0, 0.9, -3.84, 4.4, 0.06, 0.65, 'wood:#a77652')
  for (const x of [-1.8, -0.48, 0.18, 0.84, 1.5]) {
    k.box(x, 0.48, -3.522, 0.635, 0.752, 0.036, '#e6e0d5')
    k.box(x, 0.757, -3.479, 0.176, 0.022, 0.052, oak)
  }
  const steel = 'metal:#9ea5ab'
  k.box(0.76, 0.941, -3.842, 0.81, 0.02, 0.461, steel)
  k.box(0.76, 0.951, -3.822, 0.722, 0.014, 0.362, '#575d5f')
  k.cyl(0.76, 1.088, -4.027, 0.023, 0.026, 0.299, steel, 7)
  k.box(0.76, 1.225, -3.934, 0.046, 0.045, 0.229, steel)
  k.cyl(-0.39, 1.078, -3.811, 0.091, 0.13, 0.29, '#7c4940', 8)
  k.cyl(-0.39, 1.234, -3.811, 0.08, 0.095, 0.032, oak, 8)
  for (const x of [-1.67, -1.04, 1.04, 1.67]) {
    k.box(x, 1.88, -3.95, 0.61, 0.75, 0.34, '#dfd9c9')
    k.box(x - 0.19, 1.64, -3.77, 0.13, 0.024, 0.03, oak)
  }
  for (const y of [1.35, 1.72]) {
    k.box(0, y, -4.01, 1.45, 0.047, 0.27, 'wood:#885e43')
    for (let i = 0; i < 5; i++)
      k.cyl(i * 0.19 - 0.41, y + 0.09, -3.97, 0.066, 0.058, 0.13, ['#966554', '#d1d7cb', '#558085'][i % 3], 8)
  }
  k.box(-1.14, 0.48, -3.51, 0.57, 0.69, 0.025, oak)
  k.box(-1.14, 0.72, -3.48, 0.47, 0.031, 0.056, 'metal:#b9af98')
  k.box(-1.14, 0.938, -3.79, 0.6, 0.018, 0.48, oak)
  k.at(-0.21, 0, -1.58, 0.25, () => bistro(k, 'wood:#a58161', '#456463'))
}

function casements(k: Kit, x: number, w: number, shared: boolean) {
  const h = hole(x, w, 0.66, 2.09)
  glass(k, h, -0.02, {
    frame: white,
    tint: 'plateGlass:#bac5c5',
    lights: shared ? 6 : 5,
    bars: [0.62],
    bar: 0.087,
  })
  for (let i = 0; i < (shared ? 6 : 5); i++) {
    const u = h.l + ((i + 0.5) * w) / (shared ? 6 : 5)
    k.box(u, 2.34, 0.022, 0.027, 0.8, 0.032, white)
  }
  k.box(x, 0.621, 0.036, w + 0.18, 0.093, 0.149, white)
  k.box(x, 0.29, 0.019, w + 0.33, 0.59, 0.045, red)
  curtains(k, h, shared ? 0.4 : 0.86, ['#dfdcd1', '#b5b4ab'])
  if (shared) k.at(x, 0.11, -0.13, 0, () => kitchen(k))
  else quad(k, h.l, h.r, h.y, h.Y, -0.28, '#353235')
}

function annexe(k: Kit) {
  // Single tiled skirt across the two sets of lower lights.
  plane(
    k,
    [
      [5.45, -0.97, 2.83],
      [15.13, -0.97, 2.83],
      [15.13, 0.01, 3.8],
      [5.45, 0.01, 3.8],
    ],
    tile
  )
  k.box(10.29, 2.803, 0.95, 9.72, 0.14, 0.15, oak)
  for (const x of [5.45, 15.13]) strip(k, [x, 2.83, 0.97], [x, 3.8, 0], 0.14, 0.11, oak)
  for (const x of [5.57, 14.89]) k.box(x, 1.38, 0.073, 0.087, 2.96, 0.094, oak)
  for (const y of [3.81, 5.13]) k.box(12.63, y, 0.046, 4.62, 0.098, 0.087, oak)
  for (const x of [10.4, 11.19, 13.84, 14.86]) k.box(x, 4.46, 0.05, 0.085, 1.39, 0.088, oak)
  for (const s of [-1, 1])
    strip(k, [12.62 + s * 1.25, 3.84, 0.05], [12.62 + s * 1.98, 5.1, 0.05], 0.075, 0.068, oak)
  // Timber turns round the flank above the annexe.
  k.at(10.36, 0, 0, Math.PI / 2, () => {
    for (let i = 0; i < 4; i++) k.box(i * 0.57, 5.86, 0.015, 0.13, 0.68, 0.084, oak)
    for (const y of [5.54, 6.18]) k.box(1.05, y, 0.02, 2.2, 0.154, 0.095, oak)
    quad(k, 0, 2.05, 5.56, 6.19, -0.01, plaster)
  })
  const u = 10.19,
    z = -2.41
  k.box(u, 7.97, z, 0.71, 4.97, 0.93, red)
  for (const y of [10.11, 10.39]) k.box(u, y, z, 0.86, 0.12, 1.07, red)
  for (const d of [-0.2, 0.2]) k.cyl(u, 10.63, z + d, 0.1, 0.13, 0.39, '#995132', 8)
}

function garage(k: Kit) {
  for (const x of [16.55, 19.75]) k.box(x, 1.14, 2.65, 0.123, 2.56, 0.106, white)
  k.box(18.15, 2.409, 2.66, 3.86, 0.142, 0.127, white)
  k.box(18.15, 3.49, 2.75, 0.054, 2.35, 0.054, 'metal:#aaa89f')
  for (let i = 0; i < 6; i++) k.box(18.15, 2.95 + i * 0.097, 2.8, 0.27, 0.022, 0.024, white)
}

export default {
  id: 'w175103909',
  name: '10 Barton Road, Darwin College',
  view: [-684.439, 805.751, -700.02, 793.2, 4.65],
  eaves: 5.91,
  roofRise: 4.49,
  mass(k, site) {
    if (site.points.length !== 10) return false
    const plan = blockPlans.get(site.id)!
    const [main, ...other] = plan.volumes
    const front = main.walls.find((w) => w.source.includes(9))!
    const openings = front.openings.map((o) => (!o.floor && o.letter === 'W' ? { ...o, w: 4.02 } : o))
    const walls = main.walls.map((w) => (w === front ? { ...w, openings } : w))
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...other] })
    const { x, z, dx, dz } = plan.frame,
      yaw = Math.atan2(-dz, dx)
    k.at(x, 0, z, yaw, () => {
      for (const o of openings) {
        if (o.floor === 2) {
          if (o.x < 5.55) truss(k, o, 1.1, 5.55, 6.12, 9.03)
          else truss(k, o, 5.55, 10.33, 6.24, 9.94)
        }
        if (!o.floor && o.letter === 'W') casements(k, o.x, o.w, true)
        if (!o.floor && o.letter === 'd') quad(k, o.x - 0.57, o.x + 0.57, 0, o.top, -0.18, '#302924')
      }
      casements(k, 12.635, 3.72, false)
      annexe(k)
      garage(k)
    })
    if (k.scope === 'district') {
      for (const [u, size] of [
        [5.89, 0.55],
        [6.59, 0.81],
        [7.19, 0.64],
        [9.65, 0.78],
        [10.37, 0.88],
        [13.66, 0.59],
      ]) {
        const [sx, sz] = toWorld(plan.frame, [u, -0.65])
        shrub(k, sx, sz, size, u > 8 ? '#667744' : '#5b6841')
      }
      terrain(k, () =>
        k.at(x, 0, z, yaw, () =>
          k.convexGround(
            [
              [15.71, 2.63],
              [20.54, 2.63],
              [20.54, 8.21],
              [16.17, 8.21],
            ],
            -0.026,
            'aggregate:#b9aa91'
          )
        )
      )
    }
    return true
  },
} satisfies BuildingDetail
