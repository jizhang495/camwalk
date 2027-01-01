import { quad } from '../regional/churchillGlass'
import { clump, foliage, leafyShrub } from '../plants'
import { felt, lid, lights, shell, within, type Wall } from '../regional/churchillCollegeParts'
import { face, panel } from '../regional/homeFinish'
import { cowan as grid } from '../regional/places/plans/cowanCourt'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Cowan Court, Churchill College, by 6a architects, 2016. The north
// and east window centres, shutter states and Sixties Room doors are
// estimated from Jim Barton, https://www.geograph.org.uk/photo/7818478,
// 6 July 2024. The slight bow and jettying are described by 6a.
// Environment Agency 1 m lidar, December 2019. The west and south
// elevations follow the same construction, with estimated openings.
const old = 'matte:#5f5750',
  gap = 'matte:#38332f',
  oak = 'matte:#bd8a50',
  lining = 'matte:#99714c',
  plinth = 'portland:#bdb7ab',
  pane = 'glass:#55656c',
  top = 9.85

/** Narrow lining boards under the walk and weathered boards between the lights. */
function boards(k: Kit, l: number, r: number, y: number, Y: number, z: number, newOak = false) {
  const n = Math.ceil((r - l) / (newOak ? 0.145 : 0.18))
  const finish = { tint: newOak ? 'weatheredOak:#b57b43' : 'weatheredOak:#817971', scale: 1.35, gain: 1 }
  quad(k, l, r, y, Y, z - 0.012, gap)
  for (let j = 0; j < n; j++) {
    const x = l + (j * (r - l)) / n,
      shade = 0.98 + 0.14 * Math.sin(j * 1.83)
    panel(
      k,
      x,
      x + (r - l) / n - (j % 4 ? 0 : 0.006),
      y,
      Y,
      z,
      finish,
      j * 0.13,
      shade,
      shade * (newOak ? 0.67 : 1.04)
    )
  }
}

// The long boards are reclaimed oak, in contrast to the dressed oak
// around each pane. Meet the next face at the projecting corners.
const floors = [0.41, 2.86, 5.72, top]
const terrace = [10.25, 13.45, 16.65, 19.85]
const depth = (w: number, x: number, i: number) => i * 0.095 - 0.18 * Math.max(0, (4 * x * (w - x)) / (w * w))

function cladding(k: Kit, { w, side }: Wall, i: number, foot: number) {
  const base = floors[i],
    head = floors[i + 1],
    end = i * 0.095
  const finish = {
    tint: 'weatheredOak:' + { n: '#aba7a2', e: '#504f50', s: '#726e69', w: '#89837e' }[side],
    gain: 1,
    scale: 1.69,
  }
  const d = (x: number) => depth(w, x, i)
  const seed = side.charCodeAt(0) + i * 11
  const holes = side === 'n' && i === 0 ? terrace : []
  let j = 0
  for (let run = 0; run <= holes.length; run++) {
    const stop = run < holes.length ? holes[run] - 1 : w + end
    for (let x = run ? holes[run - 1] + 1 : -end; x < stop; j++) {
      const r = Math.min(stop, x + 0.177 + 0.042 * Math.cos(j * 8.7 + seed))
      const u = x + Math.sin(j * 2.4 + seed)
      const bottom = 0.96 + 0.29 * Math.cos(17.5 * j + seed) + 0.17 * Math.sin(0.54 * j)
      const shade = bottom * (i === 2 ? 1.05 : 0.8)
      face(
        k,
        [
          [x, base, d(x)],
          [r, base, d(r)],
          [r, head, d(r)],
          [x, head, d(x)],
        ],
        finish,
        [
          [u, base],
          [u + r - x, base],
          [u + r - x, head],
          [u, head],
        ],
        [bottom, bottom, shade, shade]
      )
      if ((j + seed) % 4 === 1) quad(k, x, x + 0.008, base, head, d(x) + 0.005, gap)
      x = r
    }
  }
  // Metal drip edges and dark soffits under the two slight overhangs.
  for (let j = 0; j < 10; j++) {
    const a = (j * (w + 2 * end)) / 10 - end,
      b = ((j + 1) * (w + 2 * end)) / 10 - end
    const turn = -Math.atan2(d(b) - d(a), b - a)
    const x = (a + b) / 2,
      z = (d(a) + d(b)) / 2
    if (!i) {
      k.at(x, 0, z, turn, () => quad(k, a - x - 0.002, b - x + 0.002, foot, base + 0.005, 0, plinth))
    } else k.box(x, base, z - 0.053, b - a + 0.004, 0.034, 0.14, gap, 0, turn)
    if (i === 2) k.box(x, head, z - 0.103, b - a + 0.004, 0.032, 0.24, 'metal:#54565a', 0, turn)
  }
}

// One shutter folds out from its hinge, leaving the dark lining visible.
// The vents, bronze fittings and glazing bars remain legible at 4×.
function window(k: Kit, floor: number, index: number, open: number, north: boolean) {
  const h = 1.83,
    wood = north ? 'matte:#d59a5e' : 'matte:#b87435'
  const glass = [
    ['#485647', '#475444', '#39433b'],
    ['#66817e', '#53716a', '#596761'],
    ['#8da8af', '#78939c', '#6d7e8d'],
  ][floor][index % 3]
  quad(k, -1.135, 1.135, 0, h, 0.015, gap)
  panel(k, -0.602, 0.602, 0.033, h - 0.035, 0.052, { tint: 'glass:' + glass, gain: 1, scale: 1 }, 0, 0.78, 1.15)
  k.box(0, h - 0.015, 0.06, 2.29, 0.042, 0.15, wood)
  k.box(0, -0.018, 0.088, 2.31, 0.047, 0.221, 'matte:#604331')
  for (const s of [-1, 1]) {
    quad(k, s * 0.623 - 0.028, s * 0.623 + 0.028, 0, h - 0.034, 0.073, wood)
    k.at(s * 1.114, 0, 0.069, s === open ? s * 1.16 : 0, () => {
      k.box(-s * 0.23, h / 2, 0, 0.46, h - 0.049, 0.044, wood)
      if ((index + floor) % 2 === 1 && s === 1)
        for (let j = 0; j < 5; j++)
          quad(k, -0.307, -0.154, h - 0.2 - j * 0.042, h - 0.184 - j * 0.042, 0.024, gap)
    })
  }
}

// Facing the garden, four sets of glazed leaves alongside the entrance.
function gardenDoors(k: Kit) {
  const wood = 'matte:#d39c62'
  k.box(0, 0.501, 0.014, 2.08, 0.219, 0.11, wood)
  k.box(0, 2.772, 0.014, 2.08, 0.177, 0.11, wood)
  for (const x of [-0.974, -0.324, 0.324, 0.974]) k.box(x, 1.65, 0.033, 0.133, 2.11, 0.076, wood)
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.648
    quad(k, x - 0.272, x + 0.272, 0.6, 2.69, 0.036, 'plateGlass:#96ad8a')
    for (const y of [0.78, 1.61, 2.58]) k.box(x - 0.314, y, 0.076, 0.026, 0.092, 0.03, 'metal:#624e3a')
  }
  k.box(-0.33, 1.35, 0.099, 0.19, 0.029, 0.047, 'metal:#a09579')
}

// Churchill College Venues' plan gives a 12.4 × 5.1 m room with a
// 2.6 m ceiling. Its classroom layout seats 24. The screen, refreshment
// station and furniture are indicative. All four sets of doors stay shut.
function sixtiesRoom(k: Kit) {
  const wall = 'matte:#ada799',
    desk = 'matte:#9d7c56',
    seat = 'matte:#465054',
    frame = 'metal:#4d4b44'
  k.box(0, -0.035, -2.55, 12.4, 0.07, 5.13, 'matte:#655f55')
  k.box(0, 2.63, -2.55, 12.4, 0.06, 5.13, wall)
  quad(k, -6.2, 6.2, 0, 2.61, -5.1, wall)
  lights(k, -1.92, 1.92, 0.88, 2.28, { z: -5.05, frame: lining, glass: 'glass:#495457' })
  for (const s of [-1, 1]) {
    k.box(s * 6.235, 1.3, -2.55, 0.07, 2.6, 5.13, wall)
    k.box(s * 4.7, 1.08, -5.075, 1.02, 2.16, 0.06, lining)
    k.box(s * 4.27, 1.01, -5.024, 0.122, 0.022, 0.045, frame)
  }
  // 98-inch display at the far end and drinks counter near the entrance.
  k.box(6.147, 1.58, -2.55, 0.085, 1.29, 2.24, frame)
  k.box(6.098, 1.58, -2.55, 0.016, 1.22, 2.17, 'glass:#242d32')
  k.box(-5.88, 0.43, -2.62, 0.62, 0.86, 3.74, desk)
  k.box(-5.86, 0.886, -2.62, 0.7, 0.052, 3.78, wall)
  k.box(-5.89, 1.14, -3.69, 0.41, 0.45, 0.36, frame)
  k.cyl(-5.89, 1.512, -3.69, 0.125, 0.125, 0.31, 'glass:#a5bac3', 10)
  for (let i = 0; i < 6; i++) {
    const x = -3.72 + i * 1.5
    for (const z of [-1.35, -3.75]) {
      k.box(x, 0.74, z, 0.61, 0.044, 1.57, desk)
      for (const s of [-1, 1]) {
        k.box(x, 0.36, z + s * 0.68, 0.46, 0.72, 0.038, frame)
        const v = z + s * 0.4
        k.box(x - 0.53, 0.46, v, 0.443, 0.055, 0.44, seat)
        k.box(x - 0.752, 0.664, v, 0.048, 0.45, 0.44, seat, 0, 0, 0.067)
        for (const j of [-1, 1]) k.box(x - 0.53, 0.22, v + j * 0.177, 0.328, 0.44, 0.026, frame)
      }
    }
    for (const z of i % 2 ? [-1.35, -3.75] : [-2.55]) k.box(x, 2.575, z, 0.39, 0.045, 0.39, 'enamel:#d4cfc0')
  }
}

function entrance(k: Kit) {
  k.box(0, 1.48, 0.02, 1.62, 2.66, 0.076, gap)
  for (let i = 0; i < 11; i++)
    panel(
      k,
      -0.758 + i * 0.138,
      -0.623 + i * 0.138,
      0.17,
      2.775,
      0.064,
      { tint: 'weatheredOak:#a37352', scale: 1.7, gain: 1 },
      i,
      0.97,
      0.34
    )
  k.box(0.08, 0.091, 0.102, 1.82, 0.173, 0.56, 'castConcrete:#92877b')
  for (const s of [-1, 1]) k.box(s * 0.791, 1.48, 0.122, 0.072, 2.66, 0.23, lining)
  k.box(0, 2.756, 0.129, 1.57, 0.083, 0.218, lining)
  k.sign(0, 3.18, 0.117, 1.74, 0.188, 'COWAN COURT', 'transparent', '#e6e3dc', 0, {
    border: false,
    font: 'Arial,sans-serif',
    height: 0.86,
    tracking: 0.12,
    raised: true,
    weight: 600,
    pixelsPerMetre: 480,
  })
}

// North and east spiral independently. Coordinates measured from the
// corner common to both, with the other two rows continued by analogy.
const northWindows = [
  [3.26, 23.63, 26.92, 30.45, 34.08],
  [2.58, 6.79, 10.26, 13.75, 17.38, 21.05, 24.72, 28.91, 33.64],
  [1.78, 7.17, 10.69, 14.31, 17.97, 21.58, 25.27, 29.47, 33.92],
]
const eastWindows = [
  [3.69, 6.74, 9.68, 13.27, 16.83, 20.53, 24.2, 27.87, 31.54, 35.14],
  [2.89, 6.54, 9.48, 13.13, 16.8, 20.47, 24.14, 27.81, 31.48, 35.08],
  [1.93, 6.55, 9.39, 13.02, 16.69, 20.36, 24.03, 27.7, 31.37, 34.97],
]

function outside(k: Kit, wall: Wall, base: number) {
  const { w, side } = wall
  const north = side === 'n'
  for (let i = 0; i < 3; i++) {
    cladding(k, wall, i, base)
    // Fit the joinery to the tangent of the curved cladding.
    const fit = (x: number, y: number, draw: () => void) =>
      k.at(x, y, depth(w, x, i), Math.atan((0.72 * (w - 2 * x)) / (w * w)), draw)
    if (north && !i) {
      fit(6.72, 0, () => entrance(k))
      for (const d of terrace) fit(d, 0, () => gardenDoors(k))
      k.at(15.05, 0.407, -0.147, 0, () => sixtiesRoom(k))
    }
    const centres = north ? northWindows[i] : eastWindows[i]
    centres.forEach((d, j) => {
      const open =
        north && ((i === 2 && j === 1) || (i === 1 && j === 2))
          ? 1
          : (side === 'e' && i > 0 && j === 1) || (north && i === 2 && j === 2)
            ? -1
            : 0
      fit(north ? d : w - d, 0.965 + i * 2.86, () => window(k, i, j, open, north))
    })
  }
}

/** Upper floors stand over an open walk lined with oak. */
function inside(k: Kit, { w }: Wall) {
  const deep = 1.7,
    head = 2.95
  boards(k, -deep, w + deep, -0.1, head, -deep, true)
  for (const x of [2.6, 6.4, 10.2, 14, 17.4]) {
    boards(k, x - 0.46, x + 0.46, 0.14, 2.39, 0.022 - deep, true)
    for (const s of [-1, 1]) k.box(x + s * 0.48, 1.26, 0.09 - deep, 0.064, 2.29, 0.18, lining)
    k.box(x + 0.36, 1.17, 0.05 - deep, 0.04, 0.16, 0.05, 'metal:#a9a7a0')
    k.cyl(x, 2.928, -0.83, 0.094, 0.094, 0.031, 'enamel:#d4e5e7', 8)
  }
  const pipe = 'metal:#9c9a91'
  k.cyl(w / 2, 5.08, 0.156, 0.081, 0.081, 9.4, pipe, 8)
  k.rod(w / 2, 0.38, 0.156, w / 2, 0.19, 0.33, 0.08, pipe, 8)
  for (const y of [head, 6.35]) {
    boards(k, 0, w, y, y + 1.2, 0)
    quad(k, 0, w, y + 1.2, y + 3.4, 0, pane)
    const n = 15
    for (let i = 0; i <= n; i++) k.box((i * w) / n, y + 2.3, 0.03, i % 3 ? 0.07 : 0.3, 2.2, 0.09, oak)
    for (const v of [1.2, 3.36]) k.box(w / 2, y + v, 0.04, w, 0.09, 0.11, oak)
  }
}

const model: BuildingDetail = {
  id: 'r6656412',
  name: 'Cowan Court, Churchill College',
  view: [-1131, -944, -1146, -933, 4.5],
  wall: old,
  roof: felt,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 5) return false
    const [w, a, b, c, d] = [37.25, 9.1, 28.5, -28.65, -9.2]
    shell(
      k,
      site,
      grid,
      [
        { at: [0, -w, w, c], top },
        { at: [0, c, a, d], top },
        { at: [b, c, w, d], top },
        { at: [0, d, w, 0], top },
      ],
      (wall, base) => (wall.w > 30 ? outside(k, wall, base) : inside(k, wall))
    )
    within(k, grid, () => {
      lid(k, [a, c, b, d], 0.109, 'soil:#4d4037')
      // A narrow raised walk surrounds mulch and sparse underplanting.
      for (const x of [a, b]) k.box(x, 0.102, (c + d) / 2, 0.061, 0.093, d - c, plinth)
      for (const z of [c, d]) k.box((a + b) / 2, 0.102, z, b - a, 0.093, 0.061, plinth)
      if (k.scope === 'district') {
        for (const [x, z] of [
          [17.8, -22.5],
          [19.8, -16.8],
          [22.7, -20],
          [12, -24.8],
        ]) {
          leafyShrub(k, [x, 0.108, z], 1.45, 1.34, foliage('#68773d'), { seed: x, cards: 70 })
          for (let j = 0; j < 9; j++)
            clump(
              k,
              [x + 1.1 * Math.sin(j * 2.4), 0.11, z + 0.67 * Math.cos(j * 2.4)],
              0.24 + 0.1 * Math.sin(j),
              0.69,
              '#819a53',
              { seed: j, cards: 5 }
            )
        }
      }
      // Soffit and paving of the walk
      for (const [y, finish, under] of [
        [2.95, lining, true],
        [0.147, 'flags:#a6a196', false],
      ] as const)
        for (const at of [
          [a - 1.7, c - 1.7, b + 1.7, c],
          [a - 1.7, d, b + 1.7, d + 1.7],
          [a - 1.7, c, a, d],
          [b, c, b + 1.7, d],
        ] as [number, number, number, number][])
          lid(k, at, y, finish, under)
    })
    return true
  },
}
export default model
