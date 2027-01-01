import { rng } from '../../../art/pixel'
import type { Feature } from '../../../geo'
import { region } from '../../../geo/region'
import type { Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { length, occupies, yawOf } from '../../streetPlan'
import { coat, panel } from '../homeFinish'
import { stand } from '../parkerFurniture'
import { cycleStand, hedge, pave, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { garden, piers, pool, racks, rails, seats, yaw, yews } from './plans/mosqueGarden'

// The paved area r12289382 includes the paths between the planted quarters.
// Lay continuous flags out to the gatehouse and the edge of the car park ramp.
const apron = [
  [-18.85, -1.21],
  [-16.29, -1.21],
  [-16.29, -0.04],
  [16.27, -0.04],
  [16.27, -1.06],
  [19.48, -1.06],
  [19.29, 21.18],
  [-18.78, 20.24],
].map(([x, z]) => garden(x, z))

// Follow the mapped recesses for the benches and the clipped corners of
// the pool walk. The plants are low enough to see over from a standing view.
const beds = new Set(['w905010866', 'w905010868', 'w905010869', 'w905010870', 'w905010871', 'w905010872'])
function planting(k: Kit, bed: Feature) {
  pave(k, bed.points, 0.001, 'grass:#4e572e')
  const random = rng(Number(bed.id.slice(-3)))
  const xs = bed.points.map(([x]) => x),
    zs = bed.points.map(([, z]) => z)
  const leaves = ['#4f763b', '#456631', '#657a43', '#53633f'].map(foliage)
  const flowers = ['#c58792', '#9e92bb', '#d7cec2'].map(foliage)
  const right = Math.max(...xs),
    end = Math.max(...zs)
  for (let u = Math.min(...xs); u < right; u += 0.79)
    for (let v = Math.min(...zs); v < end; v += 0.77) {
      const x = u + random(0.35),
        z = v + random(0.31)
      if (!occupies(x, z, bed)) continue
      stand(k, [x, z], 0, () => {
        const seed = random(9)
        if (random() < 0.72) {
          const width = 0.84 + random(0.58),
            h = 0.38 + random(0.54)
          leafyShrub(k, [0, 0, 0], width, h, leaves[Math.floor(random(4))], {
            seed,
            sides: 5,
            cards: 21,
          })
          if (seed < 3) leafSprays(k, [0, h * 0.91, 0], 0.23, flowers[Math.floor(seed)], rng(seed * 1e5), 11)
        }
        clump(k, [0.09, 0.009, 0.06], 0.36 + random(0.58), 0.68, seed < 3 ? '#ae9d64' : '#718442', {
          seed,
          spikes: seed < 3,
          cards: 12,
        })
        clump(k, [-0.16, 0.013, -0.11], 0.22 + random(0.11), 0.77, '#657639', { seed, cards: 6 })
      })
    }
}

// A low octagonal plinth in a wet margin. The round bowl above it is carved
// into vertical flutes, running out to the scalloped rim.
function fountain(k: Kit) {
  const limestone = 'honedStone:#c6b79f'
  k.at(0, 0, 0, Math.PI / 8, () => {
    k.cyl(0, -0.047, 0, 1.67, 1.67, 0.14, limestone, 8)
    k.cyl(0, 0.024, 0, 1.61, 1.61, 0.012, 'water:#8f9788', 8)
    k.cyl(0, 0.161, 0, 1.32, 1.32, 0.28, 'honedStone:#b3a791', 8)
    k.cyl(0, 0.32, 0, 1.329, 1.329, 0.046, limestone, 8)
  })
  const bowl = (j: number, radius: number, y: number): P3 => {
    const a = (j * Math.PI) / 32,
      r = radius * (j % 2 ? 1 : 0.966)
    return [r * Math.sin(a), y, r * Math.cos(a)]
  }
  const profile = [
    [0.35, 0.338],
    [0.59, 0.398],
    [0.78, 0.559],
    [0.856, 0.768],
    [0.736, 0.768],
    [0.736, 0.72],
  ]
  for (let i = 0; i < 64; i++) {
    let p = bowl(i, profile[0][0], profile[0][1]),
      q = bowl(i + 1, profile[0][0], profile[0][1])
    for (let j = 1; j < profile.length; j++) {
      const [r, y] = profile[j]
      const a = bowl(i, r, y),
        b = bowl(i + 1, r, y)
      k.tri(p, q, b, limestone)
      k.tri(p, b, a, limestone)
      p = a
      q = b
    }
  }
  k.cyl(0, 0.743, 0, 0.749, 0.749, 0.039, 'water:#899d9a', 32)
  k.cyl(0, 0.814, 0, 0.033, 0.081, 0.16, limestone, 10)
  k.cyl(0, 0.93, 0, 0.037, 0.025, 0.129, limestone, 10)
  k.ball(0, 1.035, 0, 0.033, 0.074, 0.038, 'glass:#d5e9ed')
}

function bench(k: Kit, width: number, radius: number) {
  const oak = '#c49761'
  // Only the four oak seats facing the fountain bend around the bowl.
  const bow = (x: number) => (radius ? radius - Math.sqrt(radius * radius - x * x) : 0)
  for (const x of [-width / 2 + 0.03, 0, width / 2 - 0.03]) {
    k.at(x, 0, bow(x), radius ? -Math.asin(x / radius) : 0, () => {
      k.box(0, 0.205, 0.19, 0.056, 0.46, 0.055, oak)
      k.box(0, 0.411, -0.21, 0.061, 0.89, 0.059, oak, -0.046)
      k.box(0, 0.411, 0, 0.06, 0.055, 0.51, '#8a6c47')
    })
  }
  const n = radius ? 4 : 1
  for (let i = 0; i < n; i++) {
    const x = width * (i / n - 0.5),
      step = width / n
    const l = bow(x),
      r = bow(x + step)
    const span = (z: number) => Math.hypot(step, r - l) * (radius ? 1 - z / radius : 1)
    k.at(x + step / 2, 0, (l + r) / 2, Math.atan2(l - r, step), () => {
      for (const h of [0.603, 0.798]) k.box(0, h, -0.189, span(-0.189), 0.106, 0.038, oak)
      for (let j = 0; j < 5; j++) {
        const z = j * 0.085 - 0.115
        k.box(0, 0.454, z, span(z), 0.034, 0.078, j % 2 ? '#ae895d' : '#b78d5d')
      }
    })
  }
}

function pier(k: Kit) {
  const brick = coat('gault:#bda177:#927758:0.39')
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => panel(k, -0.23, 0.23, -0.09, 2.54, 0.23, brick))
  const cap = 'honedStone:#e6d2a4'
  k.box(0, 2.556, 0, 0.55, 0.094, 0.55, cap)
  k.cyl(0, 2.667, 0, 0.125, 0.28, 0.137, cap, 8)
  k.cyl(0, 2.8, 0, 0.151, 0.103, 0.159, cap, 8)
  k.cyl(0, 2.908, 0, 0.084, 0.151, 0.075, cap, 8)
}

export default {
  *paint(k) {
    pave(k, apron, -0.016, 'flags:#e7ddcc', ([x, z]) => [
      x * Math.cos(yaw) - z * Math.sin(yaw),
      x * Math.sin(yaw) + z * Math.cos(yaw),
    ])
    stand(k, pool, yaw, () => fountain(k))
    yield
    for (const bed of region.grass) {
      if (!beds.has(bed.id)) continue
      planting(k, bed)
      yield
    }
    for (const line of yews) hedge(k, line, 1.13, 0.61, '#406934')
    for (const { at, angle, width, radius } of seats) stand(k, at, angle, () => bench(k, width, radius))
    yield
    for (const at of piers) stand(k, at, yaw, () => pier(k))
    yield
    for (const [p, q] of rails) {
      const d = length(p, q),
        iron = 'enamel:#262527'
      stand(k, p, yawOf(p, q), () => {
        const count = Math.round(d / 0.126)
        for (let j = 0; j <= count; j++)
          k.box((j * d) / count, 1.164, 0, j % 10 ? 0.021 : 0.054, 2.382, 0.036, iron)
        for (const h of [0.114, 1.19, 2.321]) k.box(d / 2, h, 0, d, 0.043, 0.06, iron)
      })
      yield
    }
    for (const [i, { at, angle, count }] of racks.entries()) {
      stand(k, at, angle, () => {
        for (let j = 0; j < count; j++) {
          const x = (j - (count - 1) / 2) * 0.95
          cycleStand(k, x, 0)
          if ((j + i) % 4 === 1) k.at(x + 0.154, 0, 0, Math.PI / 2 + 0.04, () => lightBicycle(k, i * 5 + j))
        }
      })
      yield
    }
  },
} satisfies Place
