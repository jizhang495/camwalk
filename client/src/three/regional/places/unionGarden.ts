import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { festoon } from '../festoon'
import { parked, stand } from '../parkerFurniture'
import { along, gardenWall, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { tiled } from '../stationRoadParts'
import {
  barrier,
  cars,
  farPole,
  fountain,
  frontPath,
  gravel,
  pergola,
  picnic,
  pole,
  posts,
  sets,
  shrubs,
  terrace,
  urns,
  walk,
  walkYaw,
  wallLine,
  wide,
  yard,
  yardFlags,
} from './plans/unionGarden'

// Garden and yard of the Cambridge Union. The photographs stand in plans/unionGarden.ts.
const flags = 'pavement:#c3b8a4',
  timber = 'matte:#6e3a28',
  black = '#23262a',
  wicker = 'matte:#3a3c40',
  urn = 'stone:#d0c6b1',
  oak = 'matte:#b98c55',
  navy = '#1d2444'

/** Ribbed tiles in black, plum and red, in bands across the path. */
function tiles(
  k: Kit,
  at: (s: number, r: number) => Vec2,
  from: number,
  to: number,
  half: number,
  yaw: number
) {
  const tints = ['#8d8a8b', '#b39184', '#9a9390', '#c29a86', '#878486', '#a8978f']
  const n = Math.round((to - from) / 0.42)
  for (let i = 0; i < n; i++) {
    const [a, b] = [from + ((to - from) * i) / n, from + ((to - from) * (i + 1)) / n]
    for (let j = 0; j < 3; j++) {
      const [l, r] = [-half + (half * 2 * j) / 3, -half + (half * 2 * (j + 1)) / 3]
      tiled(
        k,
        [at(a, l), at(a, r), at(b, r), at(b, l)],
        0.016,
        'pavers:' + tints[(i * 5 + j * 2 + ((i * j) % 3)) % 6],
        yaw
      )
    }
  }
}
/** Dark edging tiles with a twisted top. */
const edging = (k: Kit, line: Vec2[]) =>
  along(k, line, 0.9, (size) => {
    k.box(0, 0.03, 0, size, 0.12, 0.045, black)
    k.rod(-size / 2, 0.095, 0, size / 2, 0.095, 0, 0.028, '#33373c', 6)
  })

function chair(k: Kit) {
  k.box(0, 0.2, 0, 0.6, 0.4, 0.58, wicker)
  k.box(0, 0.43, 0.02, 0.5, 0.08, 0.5, '#77746f')
  k.box(0, 0.648, -0.151, 0.427, 0.341, 0.132, '#9b968d', -0.167)
  k.box(0, 0.64, -0.26, 0.6, 0.56, 0.1, wicker, -0.12)
  for (const s of [-1, 1]) k.box(s * 0.27, 0.48, 0.02, 0.1, 0.3, 0.56, wicker)
}
function chairs(k: Kit) {
  k.box(0, 0.33, 0, 0.62, 0.6, 0.62, wicker)
  k.box(0, 0.68, 0, 1, 0.035, 1, '#2d3238')
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2
    k.at(Math.sin(a) * 1.02, 0, Math.cos(a) * 0.82, a + Math.PI, () => chair(k))
  }
}
function bench(k: Kit) {
  const wood = 'matte:#8b8272'
  for (let i = 0; i < 5; i++) k.box(0, 0.72, (i - 2) * 0.145, 1.75, 0.04, 0.135, wood)
  for (const s of [-1, 1]) {
    for (const o of [0, 0.145]) k.box(0, 0.44, s * (0.6 + o), 1.75, 0.04, 0.135, wood)
    // Backrests reported for the September 2026 refit. Exact profiles estimated.
    for (const y of [0.714, 0.841]) k.box(0, y, s * 0.72, 1.75, 0.105, 0.042, wood)
    for (const x of [-0.638, 0.638]) k.box(x, 0.589, s * 0.668, 0.057, 0.615, 0.053, black)
    k.box(s * 0.62, 0.4, 0, 0.05, 0.1, 1.45, wood)
    for (const t of [-1, 1]) k.box(s * 0.62, 0.35, t * 0.42, 0.05, 0.86, 0.1, wood, t * 0.5)
  }
}
/** Three bowls on turned stems. */
function basin(k: Kit) {
  const iron = 'metal:#3b4643'
  k.cyl(0, 0.06, 0, 0.5, 0.56, 0.16, 'stone:#8b8678', 16)
  k.cyl(0, 0.36, 0, 0.13, 0.22, 0.5, iron, 12)
  k.cyl(0, 0.68, 0, 0.74, 0.3, 0.16, iron, 18)
  k.cyl(0, 0.765, 0, 0.66, 0.66, 0.02, '#5f7f86', 18)
  k.cyl(0, 0.95, 0, 0.07, 0.12, 0.34, iron, 10)
  k.cyl(0, 1.14, 0, 0.4, 0.14, 0.1, iron, 16)
  k.cyl(0, 1.3, 0, 0.05, 0.08, 0.24, iron, 10)
  k.cyl(0, 1.44, 0, 0.23, 0.08, 0.07, iron, 14)
  k.cyl(0, 1.58, 0, 0.02, 0.06, 0.22, iron, 8)
}
function vase(k: Kit) {
  k.box(0, 0.08, 0, 0.46, 0.2, 0.46, urn)
  k.cyl(0, 0.42, 0, 0.15, 0.19, 0.52, urn, 12)
  k.cyl(0, 0.7, 0, 0.21, 0.21, 0.06, urn, 14)
  k.cyl(0, 0.8, 0, 0.09, 0.14, 0.16, urn, 12)
  k.cyl(0, 0.99, 0, 0.3, 0.12, 0.24, urn, 16)
  k.cyl(0, 1.13, 0, 0.36, 0.31, 0.06, urn, 16)
}
/** Planks behind the dark lettering of the large hanging board. */
function boarding(k: Kit, y: number, r: number) {
  const plank = (2 * r) / 12,
    half = (h: number) => Math.sqrt(r * r - h * h)
  for (let j = 0; j < 12; j++) {
    const b = -r + plank * j + 0.0015,
      t = b + plank - 0.003
    const ink = 'weatheredOak:' + ['#a67243', '#b17e4e', '#ac7546', '#af7b49'][(j * 3 + Math.floor(j / 3)) % 4]
    const a = half(b),
      c = half(t),
      z = 0.0245
    k.tri([-a, y + b, z], [a, y + b, z], [c, y + t, z], ink, [
      [b, -a],
      [b, a],
      [t, c],
    ])
    k.tri([-a, y + b, z], [c, y + t, z], [-c, y + t, z], ink, [
      [b, -a],
      [t, c],
      [t, -c],
    ])
  }
}

/** Round board in oiled wood with a black rim. Words from the photograph of 10 May 2025. */
function disc(k: Kit, y: number, r: number, words: [string, number, number, number][], arrow = false) {
  k.cyl(0, y, 0, r, r, 0.03, black, 28, Math.PI / 2)
  for (const s of [-1, 1])
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.cyl(0, y, 0.017, r - 0.03, r - 0.03, 0.012, oak, 28, Math.PI / 2)
      if (s < 0) return
      if (!arrow) boarding(k, y, r - 0.033)
      for (const [text, x, dy, high] of words)
        k.sign(x, y + dy, 0.028, text.length * high * 0.62, high * 1.15, text, 'transparent', navy, 0, {
          border: false,
          height: 0.86,
          font: text === 'Garden' ? 'Segoe Script, cursive' : 'Georgia, serif',
          pixelsPerMetre: 340,
        })
      if (arrow) {
        k.box(0, y - 0.17, 0.028, 0.2, 0.012, 0.004, navy)
        for (const t of [-1, 1])
          k.box(-0.085, y - 0.17 + t * 0.014, 0.028, 0.045, 0.01, 0.004, navy, 0, 0, t * 0.6)
      }
    })
}

function shelter(k: Kit) {
  const { at, long, wide: w, high } = pergola
  for (const p of posts) stand(k, p, walkYaw, () => k.box(0, high / 2, 0, 0.13, high + 0.1, 0.13, timber))
  stand(k, at, walkYaw, () => {
    for (const s of [-1, 1]) {
      k.box(0, high + 0.06, (s * w) / 2, long + 0.7, 0.18, 0.06, timber)
      for (const t of [-1, 0, 1])
        for (const e of t ? [-t] : [-1, 1])
          k.rod(
            (t * long) / 2,
            high - 0.5,
            (s * w) / 2,
            (t * long) / 2 + e * 0.45,
            high,
            (s * w) / 2,
            0.035,
            timber,
            4
          )
    }
    for (let i = 0; i < 9; i++) k.box(((i - 4) * (long + 0.3)) / 8, high + 0.2, 0, 0.05, 0.13, w + 0.7, timber)
    // Two long tables with slatted chairs
    for (const s of [-1, 1]) {
      const x = s * 1.05
      for (let i = 0; i < 5; i++) k.box(x, 0.74, (i - 2) * 0.148, 1.7, 0.035, 0.138, oak)
      for (const [p, q] of [
        [-0.75, -0.3],
        [0.75, -0.3],
        [-0.75, 0.3],
        [0.75, 0.3],
      ])
        k.box(x + p, 0.36, q, 0.05, 0.74, 0.05, black)
      for (const t of [-1, 1])
        for (const p of [-0.45, 0.45]) {
          k.box(x + p, 0.45, t * 0.68, 0.44, 0.03, 0.42, oak)
          k.box(x + p, 0.903, t * 0.89, 0.435, 0.048, 0.033, black)
          for (let i = 0; i < 6; i++)
            k.box(x + p + (i - 2.5) * 0.063, 0.742, t * 0.89, 0.051, 0.274, 0.025, oak)
          for (const [m, o] of [
            [-0.2, 0.5],
            [0.2, 0.5],
            [-0.2, 0.89],
            [0.2, 0.89],
          ])
            k.box(x + p + m, o > 0.6 ? 0.45 : 0.22, t * o, 0.03, o > 0.6 ? 0.92 : 0.46, 0.03, black)
        }
    }
    // Metal hanging straps and the short front run of lamps are visible
    // in Bartlomiej Fajer's photograph for Cambridge Edition (September 2026).
    k.at(-long / 2 - 0.062, 0, 0.2, -Math.PI / 2, () => {
      for (const x of [-0.309, 0.309]) k.box(x, 2.393, 0, 0.019, 0.241, 0.023, black)
      const run = (x: number) => 2.482 - 0.129 * (1 - (x / 1.65) ** 2)
      for (let i = 0; i < 9; i++) {
        const x = -1.65 + i * 0.3667
        k.rod(x, run(x), 0.067, x + 0.3667, run(x + 0.3667), 0.067, 0.006, black, 4)
        k.cyl(x, run(x) - 0.035, 0.067, 0.021, 0.02, 0.065, black, 5)
        k.ball(x, run(x) - 0.091, 0.067, 0.033, 0.039, 0.033, 'light:#fff0c8')
      }
    })
    // The round board hangs in the front towards the church.
    k.at(-long / 2 - 0.06, 0, 0.2, -Math.PI / 2, () =>
      disc(k, 1.72, 0.66, [
        ['The', -0.28, 0.3, 0.13],
        ['Orator', 0, 0.1, 0.27],
        ['Garden', 0.18, -0.16, 0.17],
      ])
    )
  })
}

function* paint(k: Kit) {
  // Lawns on both sides, then the paths across them
  pave(k, gravel, -0.004, 'aggregate:#b39a78')
  const { middle, edge, end } = wide
  for (const s of [-1, 1])
    tiled(
      k,
      [walk(-0.6, s * middle), walk(end, s * middle), walk(end, s * edge), walk(-0.6, s * edge)],
      0.014,
      flags,
      walkYaw
    )
  yield
  tiles(k, walk, -0.6, end, middle, walkYaw)
  yield
  // From the bend back to the flags beside the church
  const lane = (s: number, r: number): Vec2 => [108.2 + 0.883 * s - 0.469 * r, -487.86 - 0.469 * s - 0.883 * r]
  tiled(
    k,
    [lane(0, -0.95), lane(8.6, -0.95), walk(-0.5, 1.5), walk(-0.5, -1.5), lane(7.4, 0.95), lane(0, 0.95)],
    0.01,
    flags,
    0.488
  )
  frontPath.slice(1).forEach((b, i) => {
    const a = frontPath[i],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [p, q] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
    tiles(k, (s, r) => [a[0] + p * s - q * r, a[1] + q * s + p * r], 0, d, 0.5, yawOf(a, b))
  })
  yield
  edging(k, [walk(1.2, -edge - 0.06), walk(end - 1.4, -edge - 0.06)])
  edging(k, [walk(8.6, edge + 0.06), walk(end - 0.6, edge + 0.06)])
  edging(k, [
    [115.55, -494.05],
    [107.95, -508.3],
  ])
  yield
  tiled(k, terrace, 0.012, 'pavement:#b5b0a5', walkYaw)
  shelter(k)
  yield
  gardenWall(k, wallLine, 1.7, 'brick:#a08a7c', 'brick:#8c7a6e', 0.3)
  yield
  stand(k, fountain, 0, () => basin(k))
  for (const { at, yaw } of sets) stand(k, at, yaw, () => chairs(k))
  for (const { at, yaw } of picnic) stand(k, at, yaw, () => bench(k))
  yield
  for (const p of urns) {
    stand(k, p, walkYaw, () => vase(k))
    const [x, z] = p
    k.at(0, 1.08, 0, 0, () => shrub(k, x, z, 0.5, '#7c9a58'))
  }
  for (const p of [pole, farPole])
    stand(k, p, walkYaw - Math.PI / 2, () => {
      k.cyl(0, 1.75, 0, 0.035, 0.035, 3.7, 'metal:#a9aeb0', 10)
      if (p === pole)
        k.at(0, 0, 0.055, 0, () =>
          disc(
            k,
            1.42,
            0.27,
            [
              ['the', -0.1, 0.13, 0.05],
              ['Orator', 0, 0.045, 0.105],
              ['Bar', 0.07, -0.06, 0.08],
            ],
            true
          )
        )
    })
  yield
  festoon(k, [
    [farPole, 3.5],
    [pole, 3.5],
    [posts[0], 2.55],
  ])
  festoon(k, [
    [pole, 3.5],
    [walk(end - 1.2, -2.4), 3.1],
  ])
  yield
  for (const [i, [x, z, size]] of shrubs.entries())
    shrub(k, x, z, size, ['#4d6b3c', '#7d9148', '#58773f', '#45613a'][i % 4])
  // Keep the walk clear. The taller foliage in front of each corner
  // post is in tubs, distinct from the bedding beside the urns.
  for (const p of [posts[0], posts[3]])
    stand(k, p, walkYaw, () => {
      k.cyl(0.134, 0.157, 0, 0.228, 0.184, 0.315, 'matte:#555948', 10)
      for (const s of [-1, 1]) {
        k.rod(0.134, 0.283, 0, 0.134 + s * 0.176, 1.28, 0.157 * s, 0.009, '#708045', 5)
        leafyShrub(k, [0.134 + 0.121 * s, 0.256, 0.104 * s], 0.389, 1.013 + 0.139 * s, foliage('#708c43'), {
          sides: 5,
          cards: 16,
          seed: s + 91,
        })
      }
    })
  yield
  // The yard
  tiled(k, yard, 0.012, 'asphalt:#8f9091')
  tiled(k, yardFlags, 0.014, 'pavement:#c5c0b4', 1.05)
  yield
  parked(k, cars)
  yield
  // Steel barrier beside the door of the chamber
  along(k, barrier, 3, (size) => {
    k.rod(-size / 2, 1.02, 0, size / 2, 1.02, 0, 0.02, 'metal:#a5abad', 6)
    k.rod(-size / 2, 0.16, 0, size / 2, 0.16, 0, 0.016, 'metal:#a5abad', 6)
    for (const s of [-1, 1]) k.rod((s * size) / 2, 0, 0, (s * size) / 2, 1.02, 0, 0.02, 'metal:#a5abad', 6)
    for (let i = 1; i < 14; i++) k.box(size * (i / 14 - 0.5), 0.59, 0, 0.012, 0.86, 0.012, 'metal:#a5abad')
  })
  yield
}

export default { paint } satisfies Place
