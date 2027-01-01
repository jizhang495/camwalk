import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, gardenWall } from '../placeParts'
import { paintYard, stand, stripe } from '../yardParts'
import { drains, entries, flowers, lampWalls, nameBoards, readerPost } from './plans/pavilionEntries'

// The August 2024 survey shows the hooded signs. C is in the hedge,
// E faces the car park while the two Corfield signs face the paths.
// B has a board on each side of the building.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-b
// https://www.maths.cam.ac.uk/friends/newsletters/news12
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/faulkes-institute-for-geometry-pavilion-e
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-f
function board(k: Kit, { at, yaw, wing }: (typeof nameBoards)[number]) {
  const dark = wing === 'C' || wing === 'B',
    bronze = dark ? 'metal:#85796b' : 'metal:#bcaf97',
    ink = dark ? '#f4e7d2' : '#343132'
  stand(k, at, yaw, () => {
    for (const x of [-1.134, 1.134]) k.box(x, 0.576, -0.063, 0.047, 1.245, 0.14, bronze)
    k.box(0, 0.813, 0, 2.25, 0.814, 0.066, bronze)
    k.cyl(0, 1.224, 0.008, 0.077, 0.077, 2.315, bronze, 9, 0, 0, Math.PI / 2)
    const lettering =
      wing === 'E' ? { border: false, weight: 500 } : { border: false, weight: 500, font: 'Arial,sans-serif' }
    if (wing === 'B')
      k.sign(0, 0.92, 0.04, 2.116, 0.146, 'Märit and Hans Rausing Pavilion', 'transparent', ink, 0, lettering)
    if (wing === 'E')
      k.sign(
        -0.152,
        0.92,
        0.04,
        1.827,
        0.151,
        'Faulkes Institute for Geometry',
        'transparent',
        ink,
        0,
        lettering
      )
    if (wing === 'G' || wing === 'H')
      k.sign(
        0,
        0.92,
        0.04,
        2.113,
        0.137,
        'Corfield Institute for Applied Mathematics',
        'transparent',
        ink,
        0,
        lettering
      )
    k.sign(-0.786, 0.595, 0.04, 0.535, 0.127, 'Pavilion ' + wing, 'transparent', ink, 0, lettering)
  })
}

// Planted kerb beside the car park entrance to C. Only the plain
// reverse of the little plate can be read from the approach.
function plantedKerb(k: Kit) {
  stand(k, flowers.at, flowers.yaw, () => {
    const kerb = 'honedStone:#ada99c'
    k.box(0, -0.041, 0, 1.321, 0.283, 1.811, '#655944')
    for (const m of [-1, 1]) {
      k.box(m * 0.601, -0.028, 0, 0.127, 0.34, 1.82, kerb)
      k.box(0, -0.028, m * 0.849, 1.09, 0.34, 0.122, kerb)
    }
    k.cyl(-0.192, 0.696, -0.62, 0.041, 0.041, 1.282, 'metal:#b9bab5', 8)
    k.box(-0.044, 1.225, -0.62, 0.283, 0.168, 0.032, 'metal:#9e9f97')
    for (let j = 0; j < 8; j++) {
      const x = 0.271 * (j % 2 ? 1 : -1),
        z = -0.604 + 0.171 * j
      k.ball(x, 0.152, z, 0.209, 0.078, 0.195, 'foliage:#547238')
      for (const m of [-1, 1]) {
        const u = x + m * 0.082,
          v = z + m * 0.053
        const tint = j < 3 ? '#ded9dd' : j % 2 ? '#ce6655' : '#dc9fb8'
        k.cyl(u, 0.231, v, 0.043, 0.023, 0.039, tint, 6)
        k.cyl(u, 0.254, v, 0.014, 0.014, 0.008, '#a97b43', 5)
      }
    }
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, entries)
    plantedKerb(k)
    for (const sign of nameBoards) board(k, sign)
    stand(k, readerPost.at, readerPost.yaw, () => {
      k.box(0, 0.549, 0, 0.113, 1.232, 0.088, 'metal:#c5b499')
      k.box(0, 1.044, 0.056, 0.059, 0.181, 0.026, 'enamel:#323438')
    })
    for (const line of drains) {
      const w = Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1])
      stripe(k, line, [0, w], 0, { wide: 0.137, y: -0.008, finish: 'metal:#7f5941' })
      stripe(k, line, [0, w], 0, { wide: 0.102, dash: 0.017, gap: 0.039, y: -0.004, finish: 'metal:#48352e' })
    }
    for (const [i, line] of lampWalls.entries()) {
      gardenWall(k, line, 0.565, 'stock:#ffecb7:#a7855f:0.82', 'honedStone:#bca98a', 0.23)
      along(k, line, 3, (width) => {
        const side = i % 2 ? 1 : -1
        k.box(width / 2 - 0.351, 0.279, side * 0.119, 0.324, 0.319, 0.039, 'enamel:#383d41')
        k.box(width / 2 - 0.351, 0.279, side * 0.141, 0.232, 0.23, 0.014, 'light:#e3ce9e')
      })
    }
  },
} satisfies Place
