import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clump, strapGrass } from '../hauserParts'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { masonry } from '../yardParts'
import { at, cheek, edge, facing, lamps, mast, nameboard, yaw } from './plans/lucyLodge'

// Oldham Hall, seen across Lady Margaret Road. David Howard, 24 Oct 2021,
// https://www.geograph.org.uk/photo/6999923 and Stephen Craven, 25 Aug 2025,
// https://www.geograph.org.uk/photo/8138637. Omit the temporary boards.
const alloy = 'metal:#b0b2b2'
const white = 'enamel:#e5e7e4'
const cap = 'metal:#43474a'

function upright(k: Kit, [x, z]: Vec2, turn: number, paint: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, turn, paint))
}

function collegeSign(k: Kit) {
  upright(k, nameboard, facing, () => {
    for (const s of [-1, 1]) {
      k.cyl(0.69 * s, 1.15, -0.05, 0.047, 0.047, 2.53, alloy, 8)
      for (const y of [1.84, 2.44]) k.box(0.69 * s, y, -0.064, 0.145, 0.056, 0.122, cap)
    }
    k.box(0, 2.14, 0.026, 1.83, 0.76, 0.068, 'enamel:#526070')
    // Only the general outline and pale marks of the badge resolve.
    k.at(-0.673, 2.16, 0.063, 0, () => {
      k.box(0, 0, 0, 0.201, 0.201, 0.005, '#343052', 0, 0, Math.PI / 4)
      k.box(0, 0, 0.003, 0.18, 0.18, 0.004, '#343052')
      for (const s of [-1, 1]) {
        k.box(s * 0.089, 0, 0.008, 0.063, 0.024, 0.005, white)
        k.box(0, s * 0.088, 0.008, 0.024, 0.047, 0.005, white)
      }
    })
    const style = { border: false, font: 'Arial', weight: 500, height: 0.88, pixelsPerMetre: 385 }
    k.sign(0.157, 2.253, 0.065, 1.33, 0.223, 'Lucy Cavendish', 'transparent', '#fafafa', 0, style)
    k.sign(0.157, 2.033, 0.065, 0.823, 0.223, 'College', 'transparent', '#fafafa', 0, style)
  })
  upright(k, mast, 0, () => {
    k.cyl(0, 0.23, 0, 0.094, 0.101, 0.65, alloy)
    k.cyl(0, 4.72, 0, 0.039, 0.065, 8.45, white)
    k.cyl(0, 8.947, 0, 0.039, 0.052, 0.055, cap, 8)
  })
}

function lamp(k: Kit, p: Vec2, street: boolean) {
  upright(k, p, yaw - Math.PI / 2, () => {
    k.cyl(0, 0.41, 0, 0.077, 0.085, 0.98, cap, 8)
    k.cyl(0, 2.93, 0, 0.042, 0.062, 4.46, alloy, 8)
    k.cyl(0, 5.113, 0, 0.103, 0.052, 0.082, cap)
    k.cyl(0, 5.293, 0, 0.104, 0.083, 0.288, 'matte:#e0e1d8')
    k.cyl(0, 5.475, 0, 0.09, 0.275, 0.086, cap)
    k.cyl(0, 5.53, 0, 0.033, 0.082, 0.038, cap)
    if (!street) return
    // Small no-through-road plate facing approaching traffic.
    k.box(0, 2.315, 0.067, 0.324, 0.323, 0.03, white)
    k.box(0, 2.315, 0.085, 0.301, 0.3, 0.01, 'enamel:#224889')
    k.box(0, 2.278, 0.092, 0.062, 0.17, 0.008, white)
    k.box(0, 2.383, 0.092, 0.225, 0.086, 0.008, white)
    k.box(0, 2.383, 0.099, 0.198, 0.061, 0.008, 'enamel:#bc3635')
  })
}

function* apron(k: Kit) {
  // Meet the 3.6 m drive and the near edge of w151911614. The paths
  // crossing the drive and climbing to edge 16 retain their own paving.
  pave(
    k,
    [
      at(-0.98, 1.89),
      at(0, 1.8),
      at(13.33, 1.8),
      at(12.88, 3.72),
      edge[6],
      edge[5],
      edge[4],
      edge[3],
      at(-1.33, 4.38),
    ],
    -0.016,
    'asphalt:#b1a091'
  )
  pave(
    k,
    [
      ...edge,
      at(10.49, 6.65),
      at(5.67, 7.23),
      at(3.42, 8.68),
      at(1.61, 10.57),
      at(-0.12, 13.44),
      at(-0.17, 16.68),
    ],
    -0.01,
    'aggregate:#806b59'
  )
  yield* alongParts(k, edge, 1.24, (w, i) => {
    k.box(0, 0.007, 0, w, 0.222, 0.148, 'castConcrete:#807568')
    k.box(0, 0.132, 0, w - 0.008, 0.045, 0.155, i % 3 ? 'stone:#94877a' : 'stone:#a69888')
  })
  const base = masonry('brick:#8a6050:#958679:0.83')
  const face = masonry('brick:#a0765e:#c1ad95:0.86')
  yield* alongParts(k, cheek, 2.5, (w) => {
    k.box(0, 0.041, 0, w, 0.325, 0.288, base)
    k.box(0, 0.756, 0, w, 1.11, 0.265, face)
    k.box(0, 1.354, 0, 0.088, w, 0.293, base, 0, 0, Math.PI / 2)
  })
}

// Dark leaves frame the reception. Keep the grasses under the sign low
// and the grey, spreading plants just behind the stone edge of the drive.
function* planting(k: Kit) {
  function shrub(u: number, d: number, width: number, high: number, tint: string, cards = 29) {
    const [x, z] = at(u, d)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0.046, z], width, high, foliage(tint), { cards, seed: u + d, sides: 5 })
    )
  }
  shrub(-0.94, 14.68, 1.85, 1.56, '#627743', 55)
  shrub(-0.56, 12.86, 1.69, 1.82, '#496737', 60)
  shrub(0.06, 11.67, 1.98, 2.12, '#516f42', 70)
  shrub(0.92, 10.97, 1.38, 1.15, '#728f41', 43)
  yield

  const random = rng(8138637)
  const grass = { ...strapGrass, tints: ['#645c3a', '#8b844d', '#b2a469'], width: 0.57, count: 6 }
  for (let i = 0; i < 14; i++) {
    const p = at(-0.62 + 0.068 * i + random(0.47), 10.65 - 0.316 * i)
    clump(k, p, { ...grass, height: 0.32 + random(0.3) }, random, k.ground(...p) + 0.073)
  }
  const blades = {
    ...strapGrass,
    tints: ['#636938', '#978e53', '#c1b879'],
    width: 1.38,
    blade: 0.054,
    count: 12,
  }
  clump(k, at(0.47, 5.29), { ...blades, height: 1.28 }, random)
  clump(k, at(0.12, 5.72), { ...blades, height: 0.91 }, random)
  yield

  for (let i = 0; i < 13; i++) {
    const u = 0.51 + 0.781 * i
    shrub(u, 4.29 + random(0.4), 0.99 + random(0.27), 0.43 + random(0.34), i % 3 ? '#809564' : '#92998b')
  }
  yield
  for (let i = 0; i < 8; i++) {
    const h = [0.48, 0.67, 0.94, 1.76, 0.85, 0.93, 0.81, 0.62][i]
    shrub(1.78 + i * 1.11, 5.64 + random(0.65), 1.55, h, i === 3 ? '#668441' : '#547247', i === 3 ? 66 : 35)
  }
}

export default {
  *paint(k) {
    yield* apron(k)
    collegeSign(k)
    for (const [i, p] of lamps.entries()) lamp(k, p, i === 0)
    yield
    yield* planting(k)
  },
} satisfies Place
