import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub, leafSprays } from '../../plants'
import type { Place } from '../placePainters'
import { board, nearDrain } from './plans/trinityPaddock'

type Point = [number, number, number]
const between = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]

// The low limbs show against the sky. Taper them through each fork,
// carrying the grain along the branch and burying each end in the joint.
function limb(k: Kit, a: Point, b: Point, base: number, tip: number) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1]
  const run = Math.hypot(dx, dy)
  const ring = (p: Point, radius: number, i: number): Point => {
    const turn = (2 * Math.PI * i) / 5
    const d = (radius * Math.cos(turn)) / run
    return [p[0] - dy * d, p[1] + dx * d, p[2] + radius * Math.sin(turn)]
  }
  const start = between(a, b, (-0.46 * base) / run)
  const end = between(a, b, 1 + (0.43 * tip) / run)
  for (let i = 0; i < 5; i++) {
    const p = ring(start, base, i),
      q = ring(start, base, i + 1),
      r = ring(end, tip, i),
      s = ring(end, tip, i + 1)
    const u = i * base,
      v = u + base
    k.tri(p, q, r, 'bark:#493c2c', [
      [u, 0],
      [v, 0],
      [u, run],
    ])
    k.tri(q, s, r, 'bark:#493c2c', [
      [v, 0],
      [v, run],
      [u, run],
    ])
  }
}

// Christopher Hilton, 30 April 2017, https://www.geograph.org.uk/photo/5982944
// Two low boughs over the grassy lip of the drain. The upright trunks
// and high crowns belong to the tree batches. Keep the descending
// twigs on the drain side, away from the path around the paddock.
function* branches(k: Kit) {
  const rand = rng(5982944)
  const tints = ['#465724', '#5b6e2d', '#374a20', '#526729']

  // Broad pointed leaves with two folded halves. At walking distance
  // individual blades hang in different planes around the same shoot.
  function leaf(root: Point, turn: number) {
    const length = 0.085 + rand(0.072),
      width = length * (0.32 + rand(0.17))
    const shade = tints[Math.floor(rand(tints.length))]
    const c = Math.cos(turn),
      s = Math.sin(turn)
    const dip = rand(1.42) - 0.21,
      roll = rand(2.34) - 1.17
    const flat = Math.cos(dip),
      down = Math.sin(dip)
    const at = (along: number, side: number): Point => {
      const lean = side * width * Math.sin(roll)
      const out = side * width * Math.cos(roll)
      const reach = length * along * flat + down * lean
      return [
        root[0] + c * reach - s * out,
        root[1] - down * length * along + flat * lean - length * (0.14 * along ** 2 + 0.08 * Math.abs(side)),
        root[2] + s * reach + c * out,
      ]
    }
    const rib = at(0.45, 0),
      tip = at(1, 0)
    for (const side of [-1, 1]) {
      const lobe = at(0.19, side * 0.82),
        edge = at(0.56, side)
      k.tri(root, lobe, rib, shade, undefined, [0.61, 0.8, 1])
      k.tri(rib, lobe, edge, shade, undefined, [1, 0.8, 0.92])
      k.tri(rib, edge, tip, shade, undefined, [1, 0.92, 1.08])
    }
  }

  function twig(a: Point, b: Point, radius: number, shoots = 6) {
    const bend = between(a, b, 0.45)
    bend[1] += 0.036 + rand(0.055)
    bend[2] += rand(0.16) - 0.08
    limb(k, a, bend, radius, 0.58 * radius)
    limb(k, bend, b, 0.58 * radius, 0.002)
    const axis = Math.atan2(b[2] - a[2], b[0] - a[0])
    for (let i = 0; i < shoots; i++) {
      const t = 0.18 + (0.82 * (i + rand(0.88))) / shoots
      const start = t < 0.45 ? between(a, bend, t / 0.45) : between(bend, b, (t - 0.45) / 0.55)
      const angle = axis + (i % 2 ? -1 : 1) * (0.38 + rand(1.26))
      const out = 0.11 + rand(0.23)
      const end: Point = [
        start[0] + out * Math.cos(angle),
        start[1] + rand(0.34) - 0.17,
        start[2] + out * Math.sin(angle),
      ]
      const [x, y, z] = start
      k.tri([x, y - 0.003, z], [x, y + 0.003, z], end, '#392f20')
      k.tri([x - 0.003, y, z], [x + 0.003, y, z], end, '#392f20')
      const count = 4 + Math.floor(rand(4))
      for (let j = 0; j < count; j++) {
        const base = between(start, end, 0.12 + (0.88 * (j + rand())) / count)
        leaf(base, angle + (j % 2 ? -1 : 1) * (0.32 + rand(1.24)))
      }
    }
    leaf(b, axis)
  }

  const [x, z] = nearDrain
  rigid(k, k.ground(x, z), () => {
    k.at(x, 0, z, 0, () => {
      const rise: Point = [0.48, 3.42, 0.07]
      const crook: Point = [0.98, 3.49, -0.08]
      const fork: Point = [1.66, 3.02, 0.18]
      limb(k, [0, 3.06, -0.04], rise, 0.051, 0.032)
      limb(k, rise, crook, 0.033, 0.021)
      limb(k, crook, fork, 0.021, 0.012)
      twig(rise, [0.22, 2.42, 0.27], 0.014)
      twig(crook, [1.68, 3.38, -0.35], 0.012)
      twig(crook, [1.11, 2.85, 0.74], 0.011)
      twig(crook, [0.52, 2.32, -0.38], 0.014)
      twig(fork, [2.54, 2.19, 0.18], 0.009)
      twig(fork, [1.96, 2.64, 0.62], 0.007)
      twig(fork, [2.35, 3.29, -0.09], 0.008)
    })
  })
  yield
  rigid(k, k.ground(-284.25, -202.02), () => {
    k.at(-284.25, 0, -202.02, 0, () => {
      const knee: Point = [-0.33, 3.18, -0.23]
      const fork: Point = [-0.81, 3.57, -0.39]
      const elbow: Point = [-1.39, 4.1, -0.54]
      const tip: Point = [-2.32, 3.75, -0.41]
      limb(k, [0.1, 3.02, -0.06], knee, 0.079, 0.064)
      limb(k, knee, fork, 0.065, 0.049)
      limb(k, fork, elbow, 0.05, 0.033)
      limb(k, elbow, tip, 0.032, 0.012)
      twig(knee, [-0.22, 3.85, 0.28], 0.012, 4)
      twig(fork, [-1.04, 3.24, -0.45], 0.006, 2)
      twig(elbow, [-1.04, 3.75, 0.19], 0.015)
      twig(elbow, [-1.82, 3.49, -0.61], 0.011)
      twig(tip, [-2.33, 3.29, -0.73], 0.009)
      twig(tip, [-3.4, 3.39, 0.02], 0.008)
      twig(tip, [-2.72, 3.58, 0.32], 0.007)
    })
  })
}

// Low branches on the lawn side of the measured Avenue row. The
// lower leaves hide much of the ranges in spring, with gaps between
// trunks at ground level. Keep the bend and the riverbank tree clear.
function* avenue(k: Kit) {
  const rand = rng(7280732318)
  const shades = [foliage('#435b2a'), foliage('#4d6025'), foliage('#394f27')]
  // Mapped roots n7280732321 to n7280732318 and n7276100114.
  for (const [i, [x, z]] of [
    [-285.66, -296.48],
    [-281.18, -296.01],
    [-276.7, -295.56],
    [-272.21, -295.09],
    [-267.73, -294.64],
  ].entries()) {
    rigid(k, k.ground(x, z), () => {
      for (const side of [-1, 1]) {
        const u = x + side * (0.63 + rand(1.26))
        const v = z + 1.32 + rand(1.48)
        const y = 2.26 + rand(1.52)
        const leaves = shades[(i + side + 1) % 3]
        k.rod(x, 2.15, z, u, y + 0.34, v, 0.068, 'bark:#483d29', 5)
        const width = 3.12 + rand(1.5)
        leafyShrub(k, [u, y - 0.4, v], width, 3.1 + rand(1.4), leaves, {
          seed: rand(6.28),
          size: 1.27,
          cards: 51,
        })
        leafSprays(k, [u, y, v], width * 0.42, leaves, rand, 52)
        leafSprays(k, [u + side * 0.84, y + 1.08, v + 0.95], 1.47, leaves, rand, 41)
      }
    })
    yield
  }
}

// Small white heads lie close to the mown grass. The flowers at the
// back stand taller in an uneven strip along The Avenue, also visible
// in John Sutton's 30 March 2026 view, geograph.org.uk/photo/8282533.
function* lawn(k: Kit) {
  const rand = rng(337186663)
  for (let i = 0; i < 54; i++) {
    const verge = i >= 41
    const x = verge ? -290 + (i - 41) * 1.73 : -294 + rand(25)
    const z = verge ? -288.6 + (x + 290) * 0.1 + rand(1.8) : -211 - rand(59)
    const spread = verge ? 1.07 : 0.25 + rand(1.28)
    const count = verge ? 13 : 4 + Math.floor(rand(11))
    for (let j = 0; j < count; j++) {
      const a = j * 2.4 + rand(0.49),
        r = spread * Math.sqrt(rand())
      const u = x + Math.cos(a) * r,
        v = z + Math.sin(a) * r * 0.63
      const y = verge ? 0.15 + rand(0.14) : 0.018 + rand(0.023)
      const d = verge ? 0.023 + rand(0.018) : 0.015 + rand(0.009)
      rigid(k, k.ground(u, v), () => {
        if (verge) clump(k, [u, -0.035, v], y, 0.24, '#799747', { seed: j + i, cards: 3 })
        k.tri([u - 0.004, -0.025, v], [u + 0.004, -0.025, v], [u, y, v], 'matte:#69813a')
        k.tri([u - d, y, v], [u, y + d * 0.52, v + d], [u + d, y, v], 'matte:#efebd3')
        k.tri([u + d, y, v], [u, y + d * 0.71, v - d], [u - d, y, v], 'matte:#e0d9ba')
      })
    }
    if (i % 8 === 7) yield
  }
}

export default {
  *paint(k) {
    yield* branches(k)
    yield
    yield* avenue(k)
    // Neither view resolves the wording on the notice.
    const [x, z] = board
    rigid(k, k.ground(x, z), () => {
      for (const side of [-1, 1]) k.box(x + side * 0.226, 0.3, z, 0.034, 0.73, 0.035, 'enamel:#323a34')
      k.box(x, 0.525, z, 0.54, 0.31, 0.047, 'enamel:#383f41')
      k.box(x, 0.525, z + 0.027, 0.506, 0.278, 0.014, 'enamel:#627784')
    })
    yield* lawn(k)
  },
} satisfies Place
