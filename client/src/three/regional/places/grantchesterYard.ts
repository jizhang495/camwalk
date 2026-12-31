import { rng } from '../../../art/pixel'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { plate, reveal, type Pt } from '../bodleyMasonry'
import { yaw } from '../grantchesterChurchPlan'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { gardenWall, gravelUV, hedge, type P3 } from '../placeParts'
import yard, { base, board, boardYaw, stones, type Stone } from './plans/grantchesterYard'

// Looking in from the road in May 2021 (Geograph 6829491), over the
// west lawn in April 2023 and June 2026 (7512497, 8343096), and towards
// the church above Manor Farm in November 2025 (8188434). The temporary
// arrows and dated service notices have not been reproduced.
const limestone = coat('portland:#d3c9b2').tint
const stained = 'portland:#a59c84'
const flint = coat('flint:#aaa28d').tint
const brick = coat('brick:#7c5749:#928879:0.71').tint
const tints = ['#b2a993', '#c6c4b4', '#968e78', '#c2b597', '#b3a997'].map(
  (colour) => coat('portland:' + colour).tint
)

function notices(k: Kit) {
  const wood = 'weatheredOak:#51382d'
  for (const s of [-1, 1]) k.box(s * 0.57, 0.845, 0, 0.118, 1.97, 0.124, wood)
  k.box(0, 1.491, 0, 1.87, 0.883, 0.149, wood)
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.611
    k.box(x, 1.49, 0.083, 0.542, 0.747, 0.047, i ? '#a5b9be' : 'enamel:#27548e')
    if (i) k.box(x, 1.565, 0.111, 0.228, 0.308, 0.014, '#f4ebd4')
    else
      for (let j = 0; j < 6; j++)
        k.box(x, 1.32 + j * 0.062, 0.109, 0.337 - (j % 2) * 0.116, 0.014, 0.01, '#a8ab92')
  }
  k.box(0, 2.004, 0, 1.747, 0.176, 0.164, wood)
  k.box(0, 1.931, 0.023, 1.923, 0.039, 0.213, wood)
  const type = { font: 'Georgia,serif', weight: 600, border: false }
  k.sign(0, 2.045, 0.088, 1.67, 0.083, 'THE CHURCH OF ST ANDREW & ST MARY', 'transparent', '#e2c188', 0, type)
  k.sign(0, 1.97, 0.088, 0.693, 0.072, 'GRANTCHESTER', 'transparent', '#e2c188', 0, type)
}

function monument(k: Kit, [, , kind, h]: Stone, i: number) {
  const tint = tints[i % tints.length]
  const [w, d] = base(kind)
  if (kind === 'round' || kind === 'tablet') {
    k.at(0, 0, 0, Math.PI / 2, () => {
      const profile: Pt[] = [
        [-0.292, -0.14],
        [0.292, -0.14],
        [0.292, h - 0.197],
      ]
      if (kind === 'round') {
        for (let j = 1; j < 9; j++)
          profile.push([0.292 * Math.cos((j * Math.PI) / 9), h - 0.197 + 0.197 * Math.sin((j * Math.PI) / 9)])
      } else
        profile.push([0.219, h - 0.149], [0.175, h - 0.045], [0, h], [-0.175, h - 0.045], [-0.218, h - 0.149])
      profile.push([-0.292, h - 0.197])
      for (const z of [0.078, -0.078]) plate(k, profile, [], z, tint)
      reveal(k, profile, profile, 0.078, 0.156, tint)
      k.box(0, 0.031, 0, 0.617, 0.153, 0.204, stained)
    })
    return
  }
  k.box(0, 0.021, 0, w, 0.212, d, stained)
  k.box(0, 0.212, 0, w - 0.112, 0.176, d - 0.112, tint)
  if (kind === 'cross') {
    k.box(0, 0.374, 0, 0.508, 0.168, 0.507, limestone)
    k.cyl(0, (h + 0.116) / 2, 0, 0.089, 0.149, h - 0.695, limestone, 8)
    k.box(0, h - 0.267, 0, 0.134, 0.531, 0.144, limestone)
    k.box(0, h - 0.196, 0, 0.154, 0.134, 0.466, limestone)
    return
  }
  const tall = kind === 'pedestal'
  const rise = tall ? 0.281 : 0.168
  const shoulder = h - rise - 0.077
  k.box(0, (shoulder + 0.278) / 2, 0, w - 0.25, shoulder - 0.278, d - 0.25, limestone)
  for (const s of [-1, 1]) {
    k.box(((w - 0.249) * s) / 2, (shoulder + 0.278) / 2, 0, 0.015, shoulder - 0.476, d - 0.434, tint)
    k.box(0, (shoulder + 0.278) / 2, ((d - 0.249) * s) / 2, w - 0.434, shoulder - 0.476, 0.016, tint)
  }
  k.box(0, shoulder + 0.039, 0, w - 0.038, 0.088, d - 0.038, stained)
  if (tall) {
    k.box(0, -0.02, 0, 1.831, 0.105, 1.831, 'portland:#9d917e')
    k.box(0, 0.183, 0, 1.069, 0.23, 1.069, 'roughRubble:#e9e9d5')
    k.cyl(0, h - rise / 2, 0, 0.041, 0.778, rise, 'flint:#d7ccbf', 4, 0, Math.PI / 4)
    for (const s of [-1, 1])
      for (const y of [0.445, shoulder - 0.131]) {
        k.box(s * 0.457, y, 0, 0.032, 0.027, 0.696, limestone)
        k.box(0, y, s * 0.457, 0.696, 0.027, 0.032, limestone)
      }
  } else {
    k.box(0, h - rise / 2, 0, w - 0.193, rise, d - 0.193, tint)
    for (const s of [-1, 1])
      k.box((s * (w - 0.218)) / 2, shoulder / 2 + 0.123, 0, 0.053, shoulder - 0.219, d - 0.219, limestone)
  }
}

// The tree beside the noticeboard is already in the district survey.
// The shared crown is clear underneath, but the fork in Geograph 6829491
// carries a much lower screen of leaves, especially on the path side.
function gateBough(k: Kit) {
  const bark = 'weatheredOak:#574f43'
  const leaves = foliage('#52663b')
  const random = rng(6829491)
  rigid(k, k.ground(-1520.5, 2779.2), () =>
    k.at(-1520.5, 0, 2779.2, 0, () => {
      k.rod(0, 0.46, 0, -1.49, 3.46, 0.88, 0.23, bark, 7)
      k.rod(-1.49, 3.42, 0.88, -4.58, 5.1, 3.27, 0.142, bark, 6)
      for (const [x, y, z, r] of [
        [-5.03, 4, 3.82, 1.97],
        [-5.44, 5.98, 5.03, 2.19],
        [-5.91, 8.69, 4.85, 2.33],
        [-4.51, 10.36, 4.29, 2.53],
        [-2.43, 6.73, 4.53, 2.86],
      ]) {
        k.rod(-4.58, 5.1, 3.27, x, y, z, 0.079, bark, 6)
        k.ball(x, y, z, r * 0.72, r * 0.76, r * 0.63, leaves.core)
        leafSprays(k, [x, y, z], r, leaves, random, 144)
      }
    })
  )
}

// June 2026, Geograph 8343096. Leave mown gaps between the daisies.
// A few taller poppies stand out against the small pale flower heads.
function* wildflowers(k: Kit) {
  const random = rng(8343096)
  for (const [cx, cz, spread] of [
    [-1538.41, 2786.23, 0.83],
    [-1539.65, 2787.4, 1.32],
    [-1540.28, 2789.21, 1.37],
    [-1539.48, 2791.3, 1.06],
    [-1539.8, 2793.85, 1.26],
    [-1536.3, 2795.11, 0.97],
  ]) {
    for (let i = 0; i < 30; i++) {
      const a = random(2 * Math.PI),
        r = spread * Math.sqrt(random()),
        x = cx + r * Math.cos(a),
        z = cz + r * Math.sin(a)
      const poppy = random() < 0.053
      const h = 0.23 + random(0.19) + (poppy ? 0.13 : 0)
      absolute(k, () => {
        const ground = k.ground(x, z)
        clump(k, [x, ground - 0.034, z], h * 0.67, 0.39, i % 3 ? '#97aa59' : '#abb067', { seed: a, cards: 4 })
        const px = x + Math.sin(a) * 0.083,
          pz = z + Math.cos(a) * 0.083,
          y = ground + h
        const d = poppy ? 0.047 : 0.032,
          tint = poppy ? '#ce4634' : '#f6efda'
        k.tri([x - 0.006, ground, z], [x + 0.006, ground, z], [px, y, pz], '#808948')
        const left: P3 = [px - d, y + 0.008, pz],
          right: P3 = [px + d, y, pz]
        k.tri(left, [px, y + 0.021, pz + d], right, tint)
        k.tri(left, right, [px, y - 0.019, pz - d], tint)
      })
    }
    yield
  }
}

export default {
  ribbon(k, f, index, { point, d }) {
    // The first section starts beneath the existing High Street. Taper
    // from the gate and stop under the paving of the north porch.
    const width = index === 0 ? 1.18 : 0.91
    const start = index === 1 ? 1.18 : width
    const end = index === f.points.length - 2 ? 1.89 / d : 1
    const a = point(0, -start, -0.015),
      b = point(0, start, -0.015),
      c = point(end, width, -0.015),
      e = point(end, -width, -0.015)
    const uv = ([x, , z]: P3) => gravelUV([x, z])
    for (const [p, q, r] of [
      [a, b, c],
      [a, c, e],
    ])
      k.tri(p, q, r, 'looseGravel:#ecd2a5', [uv(p), uv(q), uv(r)])
  },
  *paint(k) {
    for (const [name, line, w, h] of yard.walls) {
      if (name === 'west-hedge') hedge(k, line, h, w, '#4e703c')
      else gardenWall(k, line, h - 0.06, name === 'field-wall' ? brick : flint, stained, w - 0.026)
      yield
    }
    rigid(k, k.ground(...board), () => k.at(board[0], 0, board[1], boardYaw, () => notices(k)))
    for (const [i, stone] of stones.entries()) {
      const [x, z] = stone
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => monument(k, stone, i)))
      if (i % 7 === 6) yield
    }
    gateBough(k)
    yield
    // A short pair of stakes secures the young tree west of the approach.
    rigid(k, k.ground(-1531.08, 2794.71), () => {
      for (const s of [-1, 1])
        k.cyl(-1531.08 + s * 0.16, 0.58, 2794.71, 0.028, 0.031, 1.34, 'weatheredOak:#86755b', 5)
      k.box(-1531.08, 1.15, 2794.71, 0.37, 0.047, 0.049, '#433e35')
    })
    // The yews retain foliage close to the ground, unlike the
    // taller trees near the road. Keep the gravel approach clear.
    for (const [x, z, h, d, genus] of yard.trees)
      if (genus === 'Taxus') {
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, 0.39, z], d * 0.93, h * 0.856, foliage('#324b2e'), { seed: z, cards: 193 })
        )
        yield
      }
    yield* wildflowers(k)
    // Low planting at the east gable of Manor Farm Lodge, clear of its drive.
    for (const [x, z, size] of [
      [-1486.95, 2809.18, 1.23],
      [-1485.64, 2810.21, 1.04],
      [-1484.59, 2811.19, 1.15],
    ])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], 1.43, size, foliage('#47663b'), { seed: x, cards: 41 })
      )
  },
} satisfies Place
