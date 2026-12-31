import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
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
    // These three yews retain foliage close to the ground, unlike the
    // taller trees near the road. Keep the gravel approach clear.
    for (const [x, z, h, d, genus] of yard.trees)
      if (genus === 'Taxus') {
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, 0.39, z], d * 0.93, h * 0.856, foliage('#324b2e'), { seed: z, cards: 193 })
        )
        yield
      }
    // Taller spring growth amongst the west group (14 June 2026).
    for (let i = 0; i < 74; i++) {
      const x = -1541.32 + ((i * 1.352) % 4.75),
        z = 2785.94 + ((i * 1.867) % 10.59)
      rigid(k, k.ground(x, z), () => {
        const h = 0.251 + (i % 4) * 0.048
        clump(k, [x, 0, z], h, 0.721, i % 3 ? '#79904c' : '#8b9e55', { seed: 7 + i, cards: 8 })
        clump(k, [x, 0, z], h + 0.053, 0.22, i % 13 ? '#efe2b1' : '#c95539', {
          seed: i,
          cards: 3,
          spikes: true,
        })
      })
      if (i % 10 === 9) yield
    }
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
