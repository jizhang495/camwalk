import { rng } from '../../../art/pixel'
import { absolute, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import plan from './plans/causewaysideBank'

// Causewayside, 31–42. Mr Ignavy, 1 August 2023.
// https://www.geograph.org.uk/photo/7559601
// The east bank of w431162575 runs parallel to the path w587518531.
// Both limits of the channel come from the mapped straight reaches.
// Keep the roots on the dry side, well above the level of the water.
const east = (z: number) => -222.3 + ((z - 549.6) * 31.2) / 117.4
const west = (z: number) => -227.1 + ((z - 559.4) * 21.8) / 93.4

const rush = ['#659443', '#81a84b', '#579541', '#7da954']
const sedge = ['#b3cf68', '#91ac60', '#adbe6d', '#b9cc81']

// The tallest leaves grow at the lip. Paler arching blades and brambles
// overlap their feet, leaving a grass verge along the walking surface.
function fringe(k: Kit, from: number, to: number, height: number) {
  const rand = rng(Math.round(from * 100))
  // Offset the stems separately from the spacing of the rooted clumps.
  const scatter = rng(Math.round(from * 1047))
  for (let z = from; z < to; z += 0.22 + rand(0.19)) {
    const x = east(z) + 0.16 + rand(0.32)
    const h = height * (0.72 + rand(0.48))
    const leaf = rush[Math.floor(rand(rush.length))]
    clump(k, [x, k.ground(x, z) - 0.04, z], h, 0.49 + rand(0.61), leaf, {
      seed: scatter(2 * Math.PI),
      cards: 8,
      light: 1.35,
    })
    tuft(k, x + 0.04 + scatter(0.29), z - 0.24 + scatter(0.48), h * (0.64 + scatter(0.54)), leaf)
    for (const step of [0.48, 0.97]) {
      const p = x + step + rand(0.39)
      const tall = 0.29 + rand(0.49),
        width = 0.59 + rand(0.54)
      const pale = sedge[Math.floor(rand(sedge.length))]
      // Split the same six cards into two unequal sprays. This breaks
      // up the repeated fans at eye level without adding more blades.
      for (const cards of [4, 2]) {
        const at = z - 0.24 + scatter(0.48)
        const tip = cards === 4 ? tall : tall * (0.54 + scatter(0.71))
        clump(k, [p, k.ground(p, at) - 0.04, at], tip, width, pale, {
          seed: scatter(2 * Math.PI),
          cards,
          light: 1.49,
        })
      }
    }
  }
}

// The shared willow trails stop above the garden. Three lower boughs
// reach past the retaining wall, where the photograph shows the tips
// hanging almost to the water. Keep the high crown in the tree batch.
function overhang(k: Kit) {
  const [x, z] = plan.trees[0]
  const fork = k.ground(x, z) + 2.1
  const rand = rng(7559601)
  const tints = ['#e1d5a5', '#c6c7a3', '#d4cfa8', '#b9bf86']
  for (const [a, b, top] of [
    [-220.3, 586.1, 7.1],
    [-219.9, 587.4, 7.9],
    [-220, 588.6, 7.3],
  ]) {
    k.rod(x - 0.16, fork, z, a, top, b, 0.052, 'bark:#594934', 6)
    // Sprays leave the bough along its length and curve out over the channel.
    for (let i = 0; i < 30; i++) {
      const f = 0.52 + rand(0.48)
      const start = fork + f * (top - fork)
      const dx = 0.78 + rand(1.28),
        dz = rand(2.1) - 1.05
      const reach = start - 0.79 - rand(1.63)
      const n = Math.ceil(reach / 0.49)
      const tint = tints[Math.floor(rand(tints.length))]
      for (let j = 0; j < n; j++) {
        const t = j / n,
          turn = rand(2.5) - 1.25
        const width = (0.084 + rand(0.085)) * (1 - 0.29 * t)
        leafCard(
          k,
          (u, v) => {
            const fall = (j + 1.32 * v) / n
            const spread = Math.sin((Math.min(1, fall * 2.6) * Math.PI) / 2)
            return [
              x - 0.16 + f * (a - x + 0.16) + spread * dx - u * width * Math.sin(turn),
              start - fall * reach,
              z + f * (b - z) + spread * dz + u * width * Math.cos(turn),
            ]
          },
          tint,
          [0.86, 1.31]
        )
      }
    }
  }
}

// Ivy wrapping the lower part of the leaning tree beyond the open lawn.
function ivy(k: Kit) {
  const [x, z] = plan.trees[2]
  const ground = k.ground(x, z)
  const rand = rng(6101)
  for (let i = 0; i < 130; i++) {
    const h = 4.8 * (i / 130) ** 1.45
    const a = i * 2.4,
      c = Math.cos(a),
      s = Math.sin(a)
    const r = 0.28 + rand(0.19) - h * 0.027
    leafCard(
      k,
      (u, v) => [
        x - h * 0.04 + (r + v * 0.07) * c - u * s * 0.13,
        ground + h + 0.52 * v,
        z + h * 0.045 + (r + v * 0.07) * s + u * c * 0.13,
      ],
      i % 2 ? '#9ba890' : '#bbcc98'
    )
  }
}

export default {
  *paint(k) {
    // Mown garden from the wall of w119612809 to the top of the bank.
    terrain(k, () =>
      k.convexGround(
        [
          [-227.2, 595.2],
          [-217.9, 628.8],
          [west(628.8) - 0.06, 628.8],
          [west(595.2) - 0.06, 595.2],
        ],
        -0.018,
        'grass:#8bb948'
      )
    )
    absolute(k, () => {
      overhang(k)
      ivy(k)
    })
    yield

    for (const [from, to, height] of [
      [577.2, 579.1, 0.92],
      [579.7, 582.8, 1.32],
      [582.8, 586.1, 1.18],
      [586.4, 589.6, 1.04],
      [590.6, 594.3, 0.9],
      [595.1, 599.3, 0.74],
    ]) {
      absolute(k, () => fringe(k, from, to, height))
      yield
    }

    // The far shrubs rise towards the willow. Leave the lawn open between
    // the smaller shrubs and the tree opposite the end of the range.
    thicket(
      k,
      [599.8, 597, 594, 590, 588.8].map((z) => [west(z) - 0.97, z]),
      1.18,
      0.92,
      {
        size: 0.64,
        sprays: 14,
        rough: 0.28,
        core: ['#526637', '#4c6234', '#415c34'],
      }
    )
    absolute(k, () => {
      for (const [z, width, height, green] of [
        [589.4, 2.8, 2.45, '#7b9845'],
        [591.6, 3.6, 3.3, '#678e44'],
        [593.8, 2.9, 2.42, '#5b8547'],
        [597.3, 2.6, 1.98, '#8da75c'],
        [610.1, 1.7, 0.71, '#678741'],
      ] as const) {
        const x = west(z) - width / 2 - 0.07
        const leaves = { ...foliage(green), core: 'foliage:#435c35' }
        leafyShrub(k, [x, k.ground(x, z), z], width, height, leaves, {
          seed: z,
          size: 0.31 + 0.14 * height,
          cards: Math.round(18 * width * height),
        })
      }
    })
    yield

    // Smaller tangles at the edge of the rough ground on the path side.
    absolute(k, () => {
      const rand = rng(5836)
      for (let z = 579.4; z < 589; z += 0.15 + rand(0.14)) {
        const x = east(z) + 1.2 + rand(0.98)
        const y = k.ground(x, z) - 0.046
        const h = 0.2 + rand(0.32)
        tuft(k, x, z, h, '#8b9b46')
        for (let i = 0; i < 5; i++) {
          const a = rand(2 * Math.PI),
            c = Math.cos(a),
            s = Math.sin(a)
          leafCard(
            k,
            (u, v) => [x + v * 0.32 * c - u * s * 0.13, y + h * v, z + v * 0.32 * s + u * c * 0.13],
            i % 2 ? '#c6d392' : '#acd17d'
          )
        }
      }
      for (const z of [580.4, 581.6, 583.2, 585.9, 586.6, 587.1, 588.5, 590.2, 591.3, 592.5, 593.3]) {
        const x = east(z) + 1.28 + 0.24 * Math.sin(5 * z)
        const h = 0.56 + 0.24 * Math.cos(4 * z)
        leafyShrub(k, [x, k.ground(x, z), z], 1.25, h, foliage('#769a46'), { seed: x, cards: 36 })
      }
    })
    yield

    // Estimated low borders between the ground-floor bays. Keep the
    // returning beds clear of the projecting windows and the corners.
    for (const [from, to] of [
      [3.6, 6.3],
      [9.8, 13.9],
      [21, 23.3],
    ]) {
      thicket(
        k,
        [from, to].map((d) => [-216.96 - 0.267 * d, 628.54 - 0.964 * d]),
        0.96,
        0.67,
        {
          size: 0.46,
          sprays: 10,
          rough: 0.24,
        }
      )
      yield
    }
  },
} satisfies Place
