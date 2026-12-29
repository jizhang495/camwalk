import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { rails } from './plans/scholarsPieceRails'

type Random = ReturnType<typeof rng>

// The short pale runs on the two banks, beyond the compacted path.
// Square posts with two rails nailed to the meadow face.
function timber(k: Kit, line: Vec2[], side: number) {
  const random = rng(7102775 + side)
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1],
        [u, v] = line[i]
      const length = Math.hypot(u - x, v - z)
      const count = Math.ceil(length / 2.55)
      const step = length / count
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        for (let j = 0; j <= count; j++) {
          const d = j * step
          if (j || i === 1) {
            const h = 1 + random(0.04)
            k.box(d, (h - 0.15) / 2, 0, 0.11, h + 0.15, 0.105, 'weatheredOak:#c8b794')
            k.box(d, h, 0, 0.111, 0.014, 0.106, '#b3a48e', -0.08)
            for (const y of [0.46, 0.91])
              k.cyl(d, y, side * 0.096, 0.011, 0.011, 0.01, 'metal:#665b49', 5, Math.PI / 2)
          }
          if (j < count) {
            const wood = random() < 0.45 ? 'weatheredOak:#e9dab8' : 'weatheredOak:#dac9a9'
            for (const y of [0.46, 0.91]) k.box(d + step / 2, y, side * 0.072, step, 0.097, 0.041, wood)
          }
        }
      })
    }
  })
}

// John Sutton, Geograph 7102775. Violet accents in groups under the
// standards. Keep the tiny upright cups, without modelling a February
// species across the summer meadow.
function flowers(k: Kit, x: number, z: number, random: Random, close = false) {
  const colour = random() < 0.65 ? '#ad63bc' : '#9350a6'
  const count = (close ? 8 : 5) + Math.floor(random(6))
  for (let i = 0; i < count; i++) {
    const a = i * 2.4
    const reach = close ? 0.025 + random(0.076) : random(0.13)
    const u = x + reach * Math.cos(a),
      v = z + reach * Math.sin(a)
    const y = k.ground(u, v) + random(0.046) + 0.025
    const r = (close ? 0.018 : 0.012) + random(0.007)
    const head: P3 = [u, y, v]
    k.tri([u - 0.012, y - 0.13, v], [u - 0.005, y - 0.13, v], head, '#a7ae58')
    // A folded rim catches light along the edge. Keep the groups farther
    // into the grass on the simpler silhouette.
    const tip = (t: number, width: number, lift: number): P3 => [
      u + r * width * Math.cos(a + t),
      y + r * lift,
      v + r * width * Math.sin(a + t),
    ]
    const petals = close ? 5 : 4
    const step = (2 * Math.PI) / petals
    const rim = (t: number) => tip(t, close ? 0.72 : 1, close ? 0.94 : 1.2 + 0.65 * Math.sin(t * 3))
    for (let j = 0; j < petals; j++) {
      const t = j * step
      const left = rim(t),
        right = rim(t + step)
      const tint = j % 2 ? colour : '#d48ed5'
      k.tri(head, right, left, tint, undefined, [0.48, 1.05, 0.97])
      if (close) {
        const peak = tip(t + step / 2, 1.08, 1.76 + 0.22 * Math.sin(a + t))
        k.tri(left, right, peak, tint, undefined, [0.97, 1.05, 1.45])
      }
    }
  }
}

// Individual fine blades rooted in the existing turf. Scatter their feet,
// height and inclination independently so there is no common fan outline.
function grass(k: Kit, x: number, z: number, random: Random, height: number) {
  const y = k.ground(x, z) - 0.05
  const a = random(2 * Math.PI)
  const tint = random() < 0.18 ? '#a49652' : random() < 0.5 ? '#8ca447' : '#728e42'
  for (let i = 0; i < 3; i++) {
    const c = Math.cos(a + 2.4 * i),
      s = Math.sin(a + 2.4 * i)
    const root = random(0.054)
    const u = x + root * c,
      v = z + root * s
    const h = height * (0.48 + random(0.52))
    const w = height > 0.15 ? 0.004 + random(0.006) : 0.0028 + random(0.0032)
    const lean = h * (0.36 + random(0.76))
    k.tri(
      [u + s * w, y, v - c * w],
      [u - s * w, y, v + c * w],
      [u + lean * c, y + h, v + lean * s],
      tint,
      undefined,
      [0.55, 0.64, 1.12]
    )
  }
}

// A folded, fallen leaf on the draped turf. Keep both tips in contact
// even where the verge rolls down towards the crossing.
function litter(k: Kit, x: number, z: number, random: Random) {
  const a = random(Math.PI * 2)
  const c = Math.cos(a),
    s = Math.sin(a)
  const leaf = random() < 0.4 ? '#ac854f' : '#896c40'
  const r = 0.02 + random(0.018)
  const p = (u: number, v: number, lift: number): P3 => {
    const px = x + r * (u * c - v * s),
      pz = z + r * (v * c + u * s)
    return [px, k.ground(px, pz) - 0.04 + lift, pz]
  }
  const top = p(1, 0, 0.007),
    tail = p(-1, 0, 0.004),
    left = p(-0.31, 0.41, 0.008),
    right = p(-0.1, -0.36, 0.016),
    fold = p(0.13, 0.04, 0.012)
  k.tri(tail, left, fold, leaf)
  k.tri(fold, left, top, leaf)
  k.tri(top, right, fold, leaf, undefined, [0.8, 1, 0.58])
  k.tri(fold, right, tail, leaf, undefined, [0.58, 1, 0.72])
}

function* verge(k: Kit) {
  const random = rng(23502314)
  // The flagged path follows (-381.06, 41.96) to (-403.9, -93.9).
  const eastOfFlags = (z: number) => -381.06 + ((z - 41.96) * 22.84) / 135.86 + 1.04
  const patches: Vec2[] = [
    [-393.88, -41.87],
    [-393.65, -42.17],
    [-393.49, -42.57],
    [-393.36, -42.28],
    [-392.82, -42.14],
    [-392.83, -41.42],
    [-392.12, -42.61],
    [-391.76, -41.88],
    [-391.47, -41.77],
    [-393.57, -40.18],
    [-393.31, -40.25],
    [-390.45, -38.83],
    [-388.29, -44.27],
    [-387.16, -39.06],
  ]
  absolute(k, () => {
    for (const [x, z] of patches) {
      flowers(k, x, z, random, true)
      for (let j = 0; j < 6; j++) grass(k, x + random(0.32) - 0.16, z + random(0.32) - 0.16, random, 0.09)
    }
  })
  yield
  // Dense short growth on the worn verge gives way to longer, sparser
  // strokes under the canopy. Leave the flags and both edges clear.
  for (let pass = 0; pass < 8; pass++) {
    const near = pass < 4
    absolute(k, () => {
      for (let i = 0; i < 115; i++) {
        const z = near ? -45.5 + random(8.9) : -55.7 + random(26.5)
        const start = Math.max(-394.45, eastOfFlags(z))
        const x = start + random((near ? -388.7 : -375.45) - start)
        grass(k, x, z, random, 0.047 + random(near ? 0.05 : 0.08))
        if (i % 3 === 0) litter(k, x, z, random)
        if (!near && i % 36 === 7) flowers(k, x, z, random)
      }
    })
    yield
  }
}

function* bank(k: Kit) {
  const random = rng(488941127)
  // EA TL4055, December 2019. Keep low growth in the shallow sightline
  // to the gravel. Taller reeds belong down the slope, beside the drain.
  absolute(k, () => {
    for (let i = 0; i < 184; i++) {
      const z = -68 + random(45.2)
      const ditch = -361.9 - ((z + 91.72) * 4.65) / 118.37
      const path = -370.1 - ((z + 100.33) * 2.32) / 147.75
      const side = random() > 0.48 ? 1 : -1
      grass(k, ditch + side * (0.9 + random(1.2)), z, random, 0.18 + random(0.27))
      grass(k, path + side * (1.81 + random(0.86)), z, random, 0.067 + random(0.058))
    }
  })
  yield
  // Loose bankside sprays below the taller crowns. Staggered groups
  // leave daylight between the rails, with no solid hedge core.
  const scrub: Vec2[] = [
    [-365.18, -53.24],
    [-365.71, -51.66],
    [-365.45, -48.72],
    [-365.61, -37.53],
    [-366.16, -35.18],
    [-365.91, -31.17],
    [-365.75, -27.42],
  ]
  absolute(k, () => {
    for (const [x, z] of scrub) {
      for (let i = 0; i < 24; i++) {
        const a = random(Math.PI * 2)
        const c = Math.cos(a),
          s = Math.sin(a)
        const u = x + random(0.73) - 0.365,
          v = z + random(1.28) - 0.64
        const y = k.ground(u, v) - 0.064
        const h = 0.36 + random(0.58)
        leafCard(
          k,
          (p, t) => [u + h * (0.41 * t * c - 0.29 * p * s), y + t * h, v + h * (0.41 * t * s + 0.29 * p * c)],
          i % 3 ? '#d7dd92' : '#c0d796',
          [0.68, 1.08]
        )
      }
    }
  })
}

function* paint(k: Kit) {
  timber(k, rails[0], 1)
  timber(k, rails[1], -1)
  yield
  yield* verge(k)
  yield* bank(k)
}
export default { paint } satisfies Place
