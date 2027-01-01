import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { light, pipe } from '../orchardFacades'
import { at, mix } from '../orchardSweetpeaBends'
import { chalk, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, screen, yaw } from './plans/orchardRingLawn'

const stock = coat('gault:#d6b47b')
const coral = coat('render:#bb7058')
const white = 'enamel:#eae8d9'
const steel = 'metal:#787772'
const roof = 'plain:#72604a'
const bands = [1.381, 4.138, 6.943]
const returnAt = 10.473,
  low = 5.673,
  high = 8.241,
  north = 5.944

// The western hip rises a floor above the pair of lawn casements.
// The northern extension has its own lower flat roof.
function roofs(k: Kit, p: Vec2[]) {
  const a = mix(p[8], p[0], returnAt / 18.997)
  const b = mix(p[6], p[2], 0.725)
  const hip = at(mix(mix(p[8], p[7]), mix(a, b), 0.39), 11.091)
  const top = at(mix(a, b), 11.091)
  const west = at(p[8], high),
    left = at(a, high),
    right = at(b, high),
    end = at(p[7], high)
  sheet(k, [west, left, top, hip], roof)
  sheet(k, [end, west, hip], roof)
  sheet(k, [right, end, hip, top], roof)
  sheet(k, [left, right, top], chalk.tint)
  k.rod(...hip, ...top, 0.087, roof, 6)
  for (const x of [west, end]) k.rod(...x, ...hip, 0.064, roof, 5)
  const start = at(mix(a, b), 8.202),
    stop = at(mix(p[0], p[1]), 8.202)
  sheet(k, [at(a, low), at(p[0], low), stop, start], roof)
  sheet(k, [at(p[1], low), at(b, low), start, stop], roof)
  sheet(k, [at(p[0], low), at(p[1], low), stop], stock.tint)
  k.rod(...start, ...stop, 0.067, roof, 6)
  // Exposed upper gable and the strip over the back extension.
  sheet(k, [at(a, low), at(b, low), right, left], chalk.tint)
  sheet(k, [right, at(p[6], high), at(p[6], north), at(b, north)], stock.tint)
  for (let i = 3; i < 6; i++) sheet(k, [at(p[2], north), at(p[i], north), at(p[i + 1], north)], 'metal:#817e79')
}
function opening(k: Kit, x: number, y: number, w: number, n: number) {
  light(k, x, y, w, 1.143, n)
  k.box(x, y + 0.656, 0.044, w + 0.159, 0.14, 0.157, trim)
  k.box(x, y - 0.646, 0.093, w + 0.174, 0.101, 0.243, trim)
}
function balconies(k: Kit, w: number) {
  // The top and bottom panes share narrow metal uprights on both rails.
  const x = 3.524 - w / 2
  for (const d of [-2.545, 2.545]) k.box(x + d, 2.767, 1.181, 0.066, 5.784, 0.068, steel)
  for (const y of [0.126, 2.836, 5.634]) {
    for (const sign of [-1, 1]) light(k, x + sign * 1.346, y + 1.077, 1.287, 2.081, 2)
    if (y < 1) continue
    k.box(x, y - 0.113, 0.597, 5.276, 0.213, 1.354, steel)
    // The end stack has pale frosted fronts and clear glass returns.
    k.box(x, y + 0.522, 1.181, 5.097, 0.994, 0.019, 'glass:#b7d1bf')
    k.box(x, y + 1.044, 1.181, 5.143, 0.045, 0.059, steel)
    for (let j = -3; j <= 3; j++) k.box(x + j * 0.849, y + 0.506, 1.194, 0.036, 1.083, 0.054, steel)
    for (const s of [-1, 1])
      k.at(x + s * 2.549, 0, 0, -Math.PI / 2, () => balustrade(k, 0.074, 1.197, y, 0, 'glass:#718682', 1.044))
  }
  pipe(k, -w / 2 + 0.531, high)
  pipe(k, w / 2 - 0.591, high)
}
function lawn(k: Kit, base: number, w: number) {
  panel(k, 0, returnAt, base, 5.726, 0, stock)
  panel(k, 0, returnAt, 5.726, high, 0, chalk)
  panel(k, returnAt, w, base, low, 0, stock)
  k.box(6.071, (base + high) / 2, 0.197, 8.788, high - base, 0.674, stock.tint)
  k.at(0, 0, 0.538, 0, () => {
    panel(k, 1.677, 3.642, base + 0.259, high + 0.286, 0.06, coral)
    panel(k, 3.637, returnAt, base, 5.717, 0.017, stock)
    panel(k, 3.637, returnAt, 5.717, high, 0.017, chalk)
    for (const y of bands) {
      opening(k, 5.543, y, 1.651, 3)
      opening(k, 8.673, y, 0.573, 1)
      light(k, 2.464, y, 0.573, 1.316, 1)
    }
    pipe(k, 7.171, high)
    k.box(2.637, high + 0.264, -0.126, 2.041, 0.113, 0.496, steel)
  })
  for (const y of bands) opening(k, 0.762, y, 1.024, 2)
  k.box(returnAt / 2, high, 0.226, returnAt + 0.113, 0.148, 1.018, white)
  k.box(returnAt / 2, high + 0.092, 0.731, returnAt + 0.116, 0.087, 0.153, steel)
  const u = (returnAt + w) / 2
  k.box(u, low, 0.143, w - returnAt + 0.101, 0.144, 0.351, white)
  k.box(u, low + 0.031, 0.324, w - returnAt + 0.164, 0.094, 0.142, steel)
  pipe(k, returnAt + 0.182, low)
  for (const y of bands.slice(0, 2)) opening(k, 12.579, y, 1.49, 3)
  for (const y of [0.1, 2.879]) {
    light(k, 16.622, y + 1.107, 2.218, 2.144, 2)
    k.box(16.622, y + 2.275, 0.082, 2.374, 0.133, 0.179, trim)
  }
  balustrade(k, 15.338, 17.934, 2.836, 0.284, 'glass:#81a39c', 1.082)
  k.box(16.637, 2.793, 0.25, 2.691, 0.084, 0.277, steel)
}
function flats(k: Kit, site: Feature) {
  roofs(k, site.points)
  walls(
    k,
    site,
    high,
    ({ w }, base, i) => {
      if (i === 8) {
        k.at(-w / 2, 0, 0, 0, () => lawn(k, base, w))
        return
      }
      const h = i < 2 ? low : i < 6 ? north : high
      if (i > 5) {
        panel(k, -w / 2, w / 2, base, 5.724, 0, stock)
        panel(k, -w / 2, w / 2, 5.724, h, 0, chalk)
        k.box(0, 5.753, 0.052, w, 0.081, 0.16, trim)
      } else panel(k, -w / 2, w / 2, base, h, 0, stock)
      k.box(0, h - 0.059, 0.097, w + 0.048, 0.136, 0.228, white)
      k.box(0, h + 0.03, 0.197, w + 0.043, 0.085, 0.167, steel)
      if (i === 7) {
        balconies(k, w)
        return
      }
      if (i === 0) return
      if (i === 5 || i === 6 || i === 3) {
        for (const y of bands.slice(0, i === 6 ? 3 : 2)) opening(k, 0, y, 0.939, 2)
      } else {
        for (const s of [-1, 1]) for (const y of bands.slice(0, 2)) opening(k, s * w * 0.241, y, 1.266, 2)
        pipe(k, -w / 2 + 0.215, h)
      }
    },
    site.points
  )
}

function trellis(k: Kit) {
  const edge = 'matte:#8d6f44',
    slat = 'matte:#9f7a44'
  k.box(0, 0.109, 0, 3.109, 0.274, 0.246, edge)
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 1.017
    k.box(x - 0.508, 0.654, 0, 0.054, 1.249, 0.064, edge)
    k.box(x - 0.248, 1.243, 0, 0.541, 0.048, 0.059, edge, 0, 0, 0.171)
    k.box(x + 0.248, 1.243, 0, 0.541, 0.048, 0.059, edge, 0, 0, -0.171)
    for (let r = -4; r <= 4; r++) {
      const offset = r * 0.213
      for (const s of [-1, 1]) {
        const u = Math.max(-0.488, offset - 0.486),
          v = Math.min(0.488, offset + 0.486)
        k.rod(
          x + u,
          0.736 + s * (u - offset),
          s * 0.014,
          x + v,
          0.736 + s * (v - offset),
          s * 0.014,
          0.024,
          slat,
          4
        )
      }
    }
  }
  k.box(1.524, 0.654, 0, 0.054, 1.249, 0.064, edge)
}
export default {
  homes: { w192671053: flats },
  *paint(k) {
    yield* paintYard(k, garden)
    onGround(k, screen, yaw, () => trellis(k))
  },
} satisfies Place
