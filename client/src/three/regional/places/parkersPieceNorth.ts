import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { leafDrift } from '../groveParts'
import type { Place } from '../placePainters'
import { alongParts, pave, type P3 } from '../placeParts'
import { at, rail, yaw, young } from './plans/parkersPieceNorth'

// David Howard, 25 June 2023, https://www.geograph.org.uk/photo/7523208
// Looking south-west from Parkside. Three horizontal bars, flared feet
// and ball finials. Sizes and the ends beyond the photograph are estimates.
const black = 'enamel:#1e2023',
  lip = 'metal:#434342'

function post(k: Kit, x: number) {
  k.cyl(x, 0.021, 0, 0.093, 0.101, 0.21, black, 10)
  k.cyl(x, 0.71, 0, 0.07, 0.084, 1.21, black, 10)
  for (const y of [0.12, 1.24, 1.31]) k.cyl(x, y, 0, 0.088, 0.09, 0.043, black, 10)
  k.cyl(x, 1.339, 0, 0.061, 0.084, 0.056, lip, 10)
  k.ball(x, 1.421, 0, 0.09, 0.093, 0.09, black)
}

// Fill the walk back to the Parkside pavement and the w898081906 link.
// Leave room around the trees, particularly the one at [678.8, 0.8].
function approach(k: Kit) {
  const walk: Vec2[] = [
    [675.7, -5.98],
    at(-13.1, -4.72),
    at(15, -4.48),
    at(20.5, -5.37),
    [716.25, 15.88],
    [718.82, 17.5],
    at(21.8, -2.65),
    at(16, -1.57),
    at(-9.5, -1.46),
    at(-14, -2.41),
    [674.07, -3.61],
  ]
  pave(k, walk, -0.027, 'asphalt:#8f8981')
  terrain(k, () => leafDrift(k, [at(-9.5, -1.55), at(16, -1.66)], 0.52, -0.018, '#b69a70'))
}

function planting(k: Kit) {
  // The thin tree stands among the flowers, secured between two stakes.
  // Its crown and trunk are in the plan. The timber spans about a metre.
  rigid(k, k.ground(...young), () =>
    k.at(young[0], 0, young[1], yaw, () => {
      const oak = 'weatheredOak:#bb905f'
      for (const side of [-1, 1]) {
        k.cyl(side * 0.48, 0.87, 0, 0.046, 0.054, 1.96, oak, 7)
        k.rod(0, 1.57, 0, side * 0.48, 1.77, 0, 0.018, '#574a39', 5)
      }
      for (const y of [1.39, 1.81]) k.box(0, y, -0.064, 1.065, 0.09, 0.044, oak)
    })
  )
  // Low growth around the existing western trunk. One low limb hangs
  // from the next tree over the verge, clear of the three rails.
  const leaves = foliage('#75893a'),
    ivy = foliage('#455b2c'),
    random = rng(7523208)
  absolute(k, () => {
    const x = 687.9,
      z = 8.3,
      y = k.ground(x, z)
    leafyShrub(k, [x, y - 0.04, z + 0.38], 1.45, 1.78, ivy, { seed: 18, cards: 96 })
    leafyShrub(k, [x - 0.19, y - 0.04, z + 1.11], 1.23, 0.8, ivy, { seed: 7, cards: 52 })
    const a = k.ground(695.9, 13.2),
      fork: P3 = [693.89, a + 3.86, 13.43]
    k.rod(695.9, a + 3.28, 13.2, ...fork, 0.066, 'bark:#726046', 7)
    // Two tapering branches, one reaching out over the meadow, the other
    // hanging low beside the opening under the crown.
    const sprig = (from: P3, u: number, v: number, h: number, r: number, thickness: number): P3 => {
      const [px, pz] = at(u, v)
      const end: P3 = [px, a + h, pz]
      k.rod(...from, ...end, thickness, 'bark:#695a41', 6)
      leafSprays(k, end, r, leaves, random, 78)
      return end
    }
    const side = sprig(fork, 3.38, 1.84, 3.64, 0.77, 0.04),
      low = sprig(fork, 4.13, 2.09, 2.97, 0.72, 0.037)
    sprig(side, 2.74, 2.41, 3.05, 0.62, 0.019)
    sprig(side, 3.52, 0.83, 4.2, 0.74, 0.026)
    sprig(low, 3.9, 2.79, 2.31, 0.62, 0.021)
    sprig(low, 4.58, 2.01, 2.58, 0.61, 0.017)
  })
}

type Random = ReturnType<typeof rng>
const green = ['#88984b', '#a7ae5a', '#bebc65', '#9b9e51'],
  straw = ['#c5ac6a', '#ead194', '#debf87', '#d4b467']

// Take a few different stems from each side of the shared grass fan.
// A local drift gives neighbouring tips some of the same lean, with
// shorter, finer blades along the worn edge nearest the path.
function blades(k: Kit, [x, z]: Vec2, rise: number, dry: boolean, random: Random, low = false) {
  const y = k.ground(x, z) - 0.054,
    a = random(6.28),
    w = low ? 0.19 + random(0.16) : Math.min(0.28, 0.09 + rise * 0.4) * (0.45 + random(0.71)),
    dx = w * Math.cos(a),
    dz = w * Math.sin(a),
    wind = 0.32 + 0.28 * Math.cos(x * 0.67 + z * 0.53),
    u = x + rise * (wind + random(0.86) - 0.43),
    v = z + rise * (random(1.05) - 0.36),
    pick = low ? 0.21 + random(0.08) : 0.16 + random(0.18),
    span = low ? 0.17 + random(0.04) : 0.085 + random(0.075),
    bury = low ? 1.2 : 0.5,
    tint = (dry ? straw : green)[Math.floor(random(4))]
  // Sink the narrow end of each fan. Its blades emerge across a strip
  // of soil centred on the sampled point, even where the tips lean.
  k.tri(
    [x - (u - x) * bury, y - rise * bury, z - (v - z) * bury],
    [u + dx, y + rise, v + dz],
    [u - dx, y + rise * (0.71 + random(0.46)), v - dz],
    'blades:' + tint,
    [
      [0.125 + pick * 0.5, (low ? 0 : 0.12) + random(0.24)],
      [pick + span, 1],
      [pick - span, 1],
    ],
    [0.86, 1.48, 1.48]
  )
  // Loose blades between the cut ends, including the odd flattened straw.
  if (!low && (rise < 0.28 || random() < 0.28)) {
    const length = rise * (0.35 + random(0.74)),
      bend = length * (0.34 + random(0.72))
    k.tri(
      [x - dx * 0.06, y, z - dz * 0.06],
      [x + dx * 0.06, y, z + dz * 0.06],
      [x + Math.sin(a) * bend, y + length, z - Math.cos(a) * bend],
      tint,
      undefined,
      [0.67, 0.67, 1.23]
    )
  }
}

// Small, cupped white heads on leaning stems. No species identification.
function flower(k: Kit, [x, z]: Vec2, height: number, random: Random) {
  const y = k.ground(x, z) - 0.055,
    a = random(6.28),
    tip: P3 = [x + 0.13 * Math.cos(a), y + height, z + 0.13 * Math.sin(a)],
    radius = 0.018 + random(0.023),
    tint = random() < 0.92 ? '#fff9df' : '#b7a2d1'
  k.tri([x - 0.006, y, z], [x + 0.006, y, z], tip, '#8c9847')
  const rim = (angle: number): P3 => [
    tip[0] + radius * Math.cos(angle),
    tip[1] + radius * (0.51 + 0.53 * Math.sin(angle)),
    tip[2] + radius * Math.sin(angle),
  ]
  for (let i = 0; i < 4; i++) {
    const t = a + (i * Math.PI) / 2
    k.tri(tip, rim(t + Math.PI / 2), rim(t), tint, undefined, [0.54, 1.16, 1.16])
  }
}

function* meadow(k: Kit) {
  // w808398886 lies inside the grass of w3218253. Carry its warmer
  // surface forward in an irregular fringe. Both lawns remain walkable.
  const ground: Vec2[] = [
    [680.8, 16.7],
    at(-7.1, 8.7),
    at(-6.2, 3.8),
    at(-3.4, 1.9),
    at(-2.2, 0.52),
    at(-1.1, 0.97),
    at(1.2, 0.18),
    at(2.8, 0.68),
    at(4.2, 0.37),
    at(6, 1.61),
    at(8.5, 1.13),
    at(12, 5.1),
    at(15, 8.7),
    at(22, 10.9),
    [730.8, 48.2],
    [714.2, 76.2],
    [664.7, 44.6],
  ]
  // Tighten the mottling of the shared lawn beneath the dry stems.
  pave(k, ground, -0.032, 'grass:#c6b96c', ([x, z]) => [x * 1.6, z * 1.6])
  yield

  // Overlap short tufts where the close-cut verge gives way to the meadow.
  const tufts = rng(3218253)
  for (let pass = 0; pass < 6; pass++) {
    absolute(k, () => {
      for (let i = 0; i < 180; i++) {
        const u = tufts(14) - 5.5,
          v = tufts(10.8) - 0.94,
          patch = Math.sin(u * 1.73 + v) + Math.cos(v * 2.12 - u * 0.84),
          growth = Math.max(0, Math.min(1, (v + patch * 0.6 + 0.5) * 0.24)),
          rise = (0.13 + growth * 0.27) * (0.54 + tufts(0.62))
        blades(k, at(u, v), rise, tufts() < 0.24 + growth * 0.54 + patch * 0.11, tufts, true)
      }
    })
    yield
  }

  // Distribute each batch across the verge. Concentrate shorter blades
  // beside the bars, then let dry patches interrupt green growth.
  const random = rng(808398886)
  for (let pass = 0; pass < 18; pass++) {
    absolute(k, () => {
      for (let i = 0; i < 180; i++) {
        const near = i < 56,
          v = near ? random(3.37) - 1.4 : random(19.75) + 0.34,
          u = near ? random(10.5) - 4.52 : random(20.6) - 7.2,
          patch = Math.sin(u * 0.85 + v * 0.5) + Math.cos(v * 1.65 - u * 0.36),
          growth = Math.max(0, Math.min(1, (v + patch + 0.85) * 0.127)),
          rise = (0.16 + 0.57 * growth) * (0.49 + random(0.76))
        blades(k, at(u, v), rise, random() < 0.12 + growth * 0.61 + patch * 0.13, random)
      }
    })
    yield
  }

  // Looser pools of flowers amongst the stems, giving way to short grass.
  for (let pass = 0; pass < 8; pass++) {
    absolute(k, () => {
      for (let i = 0; i < 20; i++) {
        const close = i < 6,
          v = close ? 1.6 + random(6.2) : 6.5 + random(24),
          u = random(close ? 14 : 20) - (v < 13 ? 6.7 : 3.2),
          high = close ? 0.21 + 0.067 * v : 0.57 + random(0.39)
        for (let j = 0; j < (close ? 2 : 5); j++) {
          const p = at(u + random(1.86) - 0.93, v + random(1.8) - 0.9)
          blades(k, p, high * (0.46 + random(0.43)), random() < 0.64, random)
          flower(k, p, high * (0.91 + random(0.28)), random)
        }
      }
    })
    yield
  }
}

export default {
  *paint(k) {
    approach(k)
    yield
    yield* alongParts(k, rail, 3.14, (size, _, last) => {
      for (const y of [0.29, 0.765, 1.24]) k.box(0, y, 0, size, 0.047, 0.047, black)
      post(k, -size / 2)
      if (last) post(k, size / 2)
    })
    planting(k)
    yield
    yield* meadow(k)
  },
} satisfies Place
