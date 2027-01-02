import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { roadStencil } from '../../roadStencil'
import { bench } from '../kiteFurniture'
import { dashes, zebra, zigzag } from '../laidPavement'
import { beacon, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { cycleStand } from '../stEdmundsCycles'
import {
  arms,
  at,
  avenue,
  beacons,
  benchAt,
  longSeat,
  posts,
  racks,
  readers,
  recycling,
  yaw,
} from './plans/arburyMeadows'

// Arbury Road at the Meadows. The 2023 Cambridge 2000 views show the
// zebra and the court in use. Pollard Thomas Edwards and CFCI show the
// brick paving, beds and twin raised lift gates. Positions from the
// published pictures and mapped nodes. See sites w1186889586, w1186889587.
const red = 'asphalt:#a76f68'
const chalk = 'marking:#e8e6dc'
const pavers = 'pavement:#c3bcb2'
const kerb = 'stone:#c4bbb0'
const grey = 'metal:#8b8b86'
const oak = 'weatheredOak:#c89863'

// Meet arburyWest's 2.6 m traffic lanes and 1.9 m red cycle tracks.
// Keep the cycle routes on both sides. West of the drive their mapped
// lines diverge with the two branches of the road.
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { half, d } = section
  if (f.id === 'w673505401') return // The crossing and its dropped kerbs are below.
  if (f.id === 'w1134841034' || f.id === 'w1134841035') {
    const east = (p: Vec2) => (p[0] - 123.2) * Math.cos(yaw) - (p[1] + 2992.4) * Math.sin(yaw)
    const a = east(f.points[i]),
      b = east(f.points[i + 1])
    if (Math.min(a, b) > 0) return
    const cut = a * b < 0 ? -a / (b - a) : 0
    strip(k, section, -0.95, 0.95, red, -0.006, a > 0 ? cut : 0, b > 0 ? cut : 1)
    return
  }
  if (f.id !== 'w339000247') {
    strip(k, section, -half, half, 'pavement:#aaa6a0', -0.011, 0, f.id === 'w1189014317' ? 1 - 4.51 / d : 1)
    return
  }
  strip(k, section, -6.45, 6.46, 'asphalt:#979391', -0.018)
  strip(k, section, -2.66, 2.66, 'asphalt:#878482', -0.008)
  for (const sign of [-1, 1]) {
    const inner = sign * 2.6,
      outer = sign * 4.5
    strip(k, section, inner, outer, red, -0.006)
    const start = sign > 0 ? 3.51 / d : 0
    for (const [t, u] of [
      [start, 24.73 / d],
      [30.21 / d, 1],
    ]) {
      strip(k, section, inner, inner + 0.11 * sign, kerb, -0.002, t, u)
      strip(k, section, outer, outer + 0.132 * sign, kerb, -0.001, t, u)
    }
    strip(k, section, inner, inner - 0.07 * sign, chalk, 0.002, start, 14.13 / d)
    const [x, , z] = section.point((sign > 0 ? 9.34 : 16.08) / d, sign * 3.55, 0)
    k.at(x, 0, z, yaw + (sign * Math.PI) / 2, () => roadStencil(k, true, 0.003))
  }
}

function quad(k: Kit, s: number, t: number, a: number, b: number, h: number, finish: string) {
  pave(k, [at(s, a), at(t, a), at(t, b), at(s, b)], h, finish)
}
function crossing(k: Kit) {
  quad(k, 24.72, 27.87, -4.65, 4.65, -0.0035, 'asphalt:#5f5b59')
  quad(k, 27.87, 30.23, -4.65, 4.65, -0.003, 'asphalt:#945a55')
  zebra(k, at(26.3, -4.42), at(26.3, 4.42), 2.969)
  for (const s of [27.98, 30.08]) dashes(k, [at(s, -4.44), at(s, 4.44)], 0.331, 0.31, 0.291)
  for (const side of [-1, 1]) {
    const s = side < 0 ? 24.29 : 30.54
    dashes(k, [at(s, 0), at(s, side * 4.48)], 0.48, 0.31, 0.169)
    for (const r of [0, 2.27, -2.27]) zigzag(k, [at(s, r), at(side < 0 ? 14.15 : 37.21, r)])
    quad(k, 24.82, 27.8, side * 4.72, side * 5.78, -0.005, 'pavement:#bb7b6a')
  }
  for (const p of beacons) beacon(k, p, yaw)
}

// Soft planting stops short of the second path behind the bed.
function* garden(k: Kit) {
  quad(k, 4.18, 30.05, 7.73, 12.81, -0.01, pavers)
  pave(
    k,
    [at(4.66, 8.36), at(6.46, 7.94), at(28.39, 7.94), at(28.65, 10.17), at(6.89, 10.3), at(4.53, 11.28)],
    -0.004,
    'soil:#5d4835'
  )
  for (let j = 0; j < 4; j++) {
    terrain(k, () => {
      for (let i = 0; i < 11; i++) {
        const n = 11 * j + i
        const p = at(5.02 + 0.53 * n, 8.39 + 0.31 * ((n * 13) % 5))
        shrub(k, ...p, 0.47 + (n % 4) * 0.039, ['#728144', '#617044', '#7e784a', '#677749', '#87964b'][n % 5])
      }
    })
    yield
  }
  for (const p of avenue) {
    stand(k, p, yaw, () => {
      for (const x of [-0.31, 0.31]) k.cyl(x, 0.688, 0, 0.032, 0.037, 1.418, oak, 6)
      k.box(0, 1.356, 0.024, 0.681, 0.068, 0.041, '#584c39')
    })
  }
  yield
  // Low planting on either side of the recycling pad and under the
  // Dykes Bower Court windows. The bins stay by n11040550843.
  for (const offset of [17.79, 24.91]) {
    quad(k, -8.57, -6.27, offset, offset + 2.17, -0.004, 'soil:#614c36')
    for (let i = 0; i < 6; i++)
      shrub(k, ...at(-8.06 + 0.69 * (i % 3), offset + 0.49 + 0.944 * (i % 2)), 0.456, '#738449')
  }
  for (const s of [-16.22, -16.91, -17.83, -18.92, -19.64, -20.07])
    shrub(k, ...at(s, 15.06 - 0.322 * (s + 15)), 0.813, '#425f35')
}

// The widened shared surface is visible from the park, the crossing and
// both entrances. Keep it flush across the two one-way parking lanes.
function court(k: Kit) {
  pave(
    k,
    [
      at(-14.84, 15.44),
      at(-9.11, 15.12),
      at(-8.43, 8.04),
      at(4.91, 7.23),
      at(6.36, 12.55),
      at(5.17, 43.67),
      at(-4.46, 43.44),
      at(-6.37, 34.18),
      at(-10.57, 31.91),
    ],
    -0.017,
    pavers
  )
  pave(
    k,
    [at(-16.34, 16.85), at(-10.19, 34.72), at(-6.78, 34.32), at(-7.23, 15.23)],
    -0.016,
    'pavement:#bcb6af'
  )
  quad(k, -2.51, -1.29, 17.28, 26.11, -0.004, 'stone:#c1bab0')
  quad(k, -8.57, -6.27, 20.22, 24.78, -0.004, 'pavement:#cfc6b2')
  quad(k, 29.26, 34.39, 7.71, 23.23, -0.017, pavers)
  quad(k, 3.02, 5.84, 28.94, 30.61, -0.004, 'pavement:#bbb3ac')
  for (const p of posts)
    stand(k, p, yaw, () => {
      k.box(0, 0.465, 0, 0.173, 0.98, 0.173, oak)
      k.box(0, 0.926, 0, 0.178, 0.028, 0.178, '#8a704d')
      k.box(0, 0.965, 0, 0.171, 0.04, 0.171, oak)
    })
  for (const p of recycling)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.53, 0, 0.282, 0.282, 1.093, grey, 14)
      k.cyl(0, 1.082, 0, 0.327, 0.327, 0.042, grey, 14)
      k.cyl(0, 1.108, 0, 0.198, 0.211, 0.014, '#2a3132', 14)
      k.box(0, 0.919, 0.282, 0.172, 0.088, 0.013, '#efc24b')
    })
  for (const [i, p] of arms.entries())
    stand(k, p, yaw, () => {
      k.box(0, 0.455, 0, 0.358, 0.929, 0.482, '#dbd6cd')
      k.cyl(0, 0.967, 0, 0.172, 0.172, 0.609, grey, 10, Math.PI / 2)
      k.box(i ? -0.066 : 0.066, 2.228, 0, 0.05, 2.648, 0.068, '#ffcd35')
    })
  for (const p of readers)
    stand(k, p, yaw, () => {
      k.box(0, 0.569, 0, 0.282, 1.171, 0.271, grey)
      for (const side of [-1, 1]) k.box(side * 0.142, 0.918, 0, 0.017, 0.395, 0.236, '#212225')
    })
  bench(k, benchAt, yaw, 1.8)
  stand(k, longSeat, yaw, () => {
    for (const x of [-1.89, 0, 1.89]) k.box(x, 0.212, 0, 0.091, 0.451, 0.414, '#3b3734')
    for (let j = 0; j < 5; j++) k.box(0, 0.458, j * 0.103 - 0.206, 4.63, 0.066, 0.091, 'weatheredOak:#916949')
  })
}

export default {
  ribbon,
  *paint(k) {
    crossing(k)
    yield
    court(k)
    yield
    for (const { p, turn } of racks) {
      stand(k, p, turn, () => {
        for (let i = 0; i < 3; i++) k.at(0, 0, (i - 1) * 0.963, 0, () => cycleStand(k, i + 3, i === 1 ? 1 : 0))
      })
      yield
    }
    yield* garden(k)
  },
} satisfies Place
