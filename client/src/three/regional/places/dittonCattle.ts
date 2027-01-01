import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { fringe } from '../grantchesterFringe'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { herd } from './plans/dittonCattle'

// John Sutton, 26 March 2026, from the west end of Ditton Meadows.
// Mostly resting stock, dark hides and pale faces against short grass.
// https://www.geograph.org.uk/photo/8279205
// https://www.geograph.org.uk/photo/8139468 (bankside cattle, September 2025)
const coats = { black: '#252223', brown: '#3b2c26', red: '#80422a' }
const cream = '#ded5bb'
type Rib = [x: number, low: number, high: number, half: number]

// Eight points round each section. A flattened back and full flanks taper
// into the shoulders. Use the same sections for the forehead and muzzle.
function sections(k: Kit, s: number, ribs: Rib[], tint: string, marks: Record<number, string> = {}) {
  let last: P3[] = []
  for (const [i, [x, low, high, r]] of ribs.entries()) {
    const p = (h: number, z: number): P3 => [x * s, (low + h * (high - low)) * s, z * r * s]
    const ring = [
      p(1, 0),
      p(0.9, 0.73),
      p(0.52, 1),
      p(0.13, 0.78),
      p(0, 0),
      p(0.13, -0.78),
      p(0.52, -1),
      p(0.9, -0.73),
    ]
    const colour = marks[i] ?? tint
    if (last.length)
      for (let j = 0; j < 8; j++) {
        const next = (j + 1) % 8
        k.tri(last[j], last[next], ring[next], colour)
        k.tri(last[j], ring[next], ring[j], colour)
      }
    if (i === 0 || i === ribs.length - 1)
      for (let j = 1; j < 7; j++) k.tri(ring[0], ring[i ? j : j + 1], ring[i ? j + 1 : j], colour)
    last = ring
  }
}

function head(k: Kit, animal: (typeof herd)[number], coat: string) {
  const [, , , turn, s, , marking, pose] = animal
  const graze = pose === 'graze'
  const pale = marking !== 'dark'
  const lower = graze ? -0.55 : (pose === 'low' ? -0.22 : 0) + 0.04 * Math.sin(3 * turn)
  const face = pale ? cream : coat
  const muzzle = pale ? '#917267' : '#373034'
  k.at(0.46 * s, lower * s, 0, turn, () => {
    sections(
      k,
      s,
      [
        [0, graze ? 1.34 : 0.19 - lower, graze ? 1.75 : 0.72 - lower, 0.24],
        [0.21, graze ? 1.04 : 0.4, graze ? 1.46 : 0.88, 0.21],
        [0.37, 0.67, 1.01, 0.159],
        [0.47, 0.72, 1.07, 0.157],
        [0.56, 0.7, 1.015, 0.139],
        [0.7, 0.62, 0.81, 0.093],
        [0.78, 0.59, 0.737, 0.104],
        [0.815, 0.6, 0.721, 0.084],
      ],
      coat,
      { 3: face, 4: face, 5: face, 6: muzzle, 7: muzzle }
    )
    for (const side of [-1, 1]) {
      const p = (x: number, y: number, z: number): P3 => [s * x, s * y, side * s * z]
      // The ears cup slightly towards the muzzle.
      const ear = [p(0.424, 0.945, 0.095), p(0.343, 1.046, 0.295), p(0.427, 1.035, 0.107)]
      const lip = p(0.467, 1.003, 0.2)
      for (let j = 0; j < 3; j++) k.tri(ear[j], ear[(j + 1) % 3], lip, coat)
      k.tri(ear[2], ear[1], ear[0], coat)
      const eye = [p(0.506, 0.884, 0.129), p(0.581, 0.877, 0.114), p(0.549, 0.944, 0.109)]
      for (let j = 0; j < 3; j++) k.tri(eye[j], eye[(j + 1) % 3], p(0.545, 0.905, 0.146), '#15120e')
      k.tri(p(0.817, 0.677, 0.067), p(0.817, 0.661, 0.032), p(0.817, 0.705, 0.04), '#211d1a')
    }
  })
}

function stock(k: Kit, animal: (typeof herd)[number]) {
  const [x, z, yaw, , s, colour, mark, pose] = animal
  const graze = pose === 'graze'
  const coat = coats[colour]
  const floor = k.ground(x, z)
  rigid(k, floor, () =>
    k.at(x, 0, z, yaw, () => {
      k.at(0, graze ? 0.54 * s : 0, 0, 0, () =>
        sections(
          k,
          s,
          [
            [-0.87, 0.18, 0.59, 0.165],
            [-0.73, 0.043, 0.74, 0.306],
            [-0.52, -0.016, 0.77, 0.345],
            [-0.12, -0.052, 0.734, 0.398],
            [0.235, -0.021, 0.754, 0.381],
            [0.472, 0.029, 0.79, 0.323],
            [0.676, 0.14, 0.67, 0.199],
          ],
          coat,
          mark === 'belt' ? { 4: cream } : undefined
        )
      )
      for (const side of [-1, 1]) {
        // The resting pair of forelegs folds back alongside the brisket.
        if (!graze) {
          k.rod(
            0.31 * s,
            0.121 * s,
            side * 0.229 * s,
            0.76 * s,
            0.069 * s,
            side * 0.137 * s,
            0.074 * s,
            coat,
            5
          )
          continue
        }
        for (const x of [-0.58, 0.47]) {
          const u = (x + side * 0.095) * s,
            v = side * 0.218 * s
          const knee = (x + Math.sign(x) * 0.12) * s
          const hoof = k.ground(u, v) - floor
          k.rod(x * s, 0.884 * s, v, knee, 0.388 * s, v, 0.104 * s, coat, 6)
          k.rod(knee, 0.405 * s, v, u, hoof + 0.06 * s, v, 0.054 * s, mark === 'blaze' ? cream : coat, 5)
          k.cyl(u, hoof + 0.042 * s, v, 0.055 * s, 0.079 * s, 0.101 * s, '#38332e', 5)
        }
      }
      k.rod(-0.817 * s, (graze ? 1.2 : 0.62) * s, 0, -0.93 * s, 0.145 * s, 0.15 * s, 0.027 * s, coat, 5)
      head(k, animal, coat)
    })
  )
}

// Scattered tussocks left by the grazing. Work in loose patches behind
// and between the resting stock. Leave both worn tracks clear.
const rough = [
  [2676, -1706, 4, 3],
  [2689, -1714, 11, 7],
  [2696, -1732, 8, 11],
  [2705, -1712, 12, 7],
  [2712, -1737, 10, 11],
  [2720, -1723, 8, 9],
  [2733, -1738, 7, 8],
]

function* grass(k: Kit) {
  const random = rng(8279205)
  for (const [x, z, east, north] of rough) {
    for (let n = 0; n < 12 + east * north * 0.39; n++) {
      const a = random(6.28),
        r = Math.sqrt(random())
      const centre = x + Math.cos(a) * east * r,
        back = z + Math.sin(a) * north * r
      for (let j = 0; j < 4; j++) {
        const u = centre + random(1.23) - 0.62,
          v = back + random(0.71) - 0.36
        const h = 0.11 + random(0.17)
        const tone = random() < 0.23 ? '#a1985a' : random() < 0.5 ? '#778d43' : '#768844'
        rigid(k, k.ground(u, v), () =>
          clump(k, [u, -0.026, v], h, 0.38 + random(0.35), tone, {
            cards: 2,
            seed: random(6.28),
            spikes: random() < 0.25,
          })
        )
      }
    }
    yield
  }
}

// The short bed of reeds in front of the nearer grazing cow.
// Follow the mapped bank of The Reach (w148820820).
const bank: Vec2[] = [
  [2793.1, -1802.1],
  [2797, -1805.1],
  [2807.7, -1806.2],
  [2814.7, -1807.7],
]

export default {
  *paint(k) {
    yield* grass(k)
    for (const animal of herd) {
      stock(k, animal)
      yield
    }
    yield* fringe(k, bank, true)
  },
} satisfies Place
