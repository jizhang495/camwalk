import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { clump, foliage, leafCard, leafSprays, leafyShrub, type Foliage } from '../plants'
import { pave, type P3 } from './placeParts'
import { palms } from './places/plans/botanicBeeBorders'

// Western Bee Borders and Main Lawn w375944231. Estimated summer planting and
// turf edges from Jim Osley, 18 July 2020, https://www.geograph.org.uk/photo/6543724
// (CC BY-SA 2.0). The mapped garden crosses Lynch Walk w23983655 at the porch
// path w1421890530. Keep the beds entirely on the lawn side of both paths.
type Section = [x: number, north: number, south: number]
const border: Section[] = [
  [578.4, 1080.6, 1081.35],
  [581, 1080.1, 1081.85],
  [586.4, 1079.6, 1081.24],
  [590.3, 1079.1, 1081.32],
  [593.7, 1078.68, 1081.96],
  [595.3, 1078.5, 1082.62],
  [597.2, 1078.35, 1083.98],
  [599, 1078.5, 1085.25],
  [600.8, 1079.63, 1086.48],
  [602.5, 1080.9, 1087.11],
  [604.6, 1082, 1087.76],
  [605.75, 1082.2, 1087.94],
  [607.35, 1082.58, 1087.72],
  [608.8, 1082.93, 1086.35],
  [609.48, 1083.8, 1084.97],
]
const island: Section[] = [
  [578.2, 1083.53, 1084.95],
  [581, 1083, 1085.61],
  [585, 1083.12, 1086.24],
  [590.3, 1083.29, 1086.92],
  [592.2, 1083.88, 1088.15],
  [595.25, 1084.95, 1088.67],
  [597, 1086.34, 1088.73],
  [598.42, 1087.62, 1088.54],
  [598.83, 1088.11, 1088.39],
]

// Separate herbaceous shoots lean out over their neighbours. At the soil
// edge the short, spreading outside leaves reach over the turf.
function shoots(k: Kit, at: P3, w: number, h: number, look: Foliage, phase: number, count: number) {
  const [x, y, z] = at,
    light = look.light ?? 1
  for (let i = 0; i < count; i++) {
    const a = phase + i * 2.4,
      c = Math.cos(a),
      s = Math.sin(a),
      f = Math.sqrt((i + 0.25) / count),
      reach = w * f * 0.51,
      rise = h * (1.14 - 0.71 * f ** 3 + 0.15 * Math.sin(phase + i * 4.27)),
      half = w * (0.16 + 0.035 * Math.cos(i))
    leafCard(
      k,
      (across, up) => [
        x + c * reach * (0.38 + up * 0.68) - s * half * across,
        y + rise * up + half * across * Math.sin(a * 3) * 0.52,
        z + s * reach * (0.38 + up * 0.68) + c * half * across,
      ],
      look.tints[i % look.tints.length],
      [0.46 * light, light]
    )
  }
}

// Keep the mown passage between the two soil edges on the existing grass.
// The outer plants are lower and the tall grasses break up the leafy mounds.
function* bed(k: Kit, sections: Section[]) {
  const edge = sections.map(([x, north, south]): Vec2 => [x, north + Math.min(0.12, (south - north) / 4)])
  const back = sections.map(([x, north, south]): Vec2 => [x, south - Math.min(0.12, (south - north) / 4)])
  pave(k, [...edge, ...back.reverse()], -0.025, 'aggregate:#736745')
  yield
  const r = rng(Math.round(sections[0][1] * 10))
  const greens = ['#acc558', '#8ba951', '#557b36', '#98a878', '#83a040'].map(foliage)
  for (let i = 1; i < sections.length; i++) {
    const [l, a, b] = sections[i - 1],
      [right, c, d] = sections[i],
      n = Math.max(1, Math.round((right - l) / 0.96))
    absolute(k, () => {
      for (let j = 0; j < n; j++) {
        const t = (j + 0.35 + r(0.3)) / n,
          x = l + t * (right - l),
          north = a + t * (c - a),
          depth = b + t * (d - b) - north,
          rows = Math.max(1, Math.round(depth / 0.98))
        for (let row = 0; row < rows; row++) {
          const z = north + (depth * (row + 0.4 + r(0.2))) / rows,
            at: P3 = [x, k.ground(x, z) - 0.035, z],
            low = sections === border ? row === rows - 1 : row === 0,
            h = (low ? 0.29 : 0.48) + r(0.42),
            w = Math.min(depth + 0.24, 1.15 + r(0.34)),
            seed = r(6.28),
            look = greens[Math.floor(r(greens.length))]
          shoots(k, at, w, h, look, seed, low ? 22 : 15)
          if (r() < 0.36) clump(k, at, h * 1.08, w * 0.45, '#749342', { seed, cards: 3 })
          if (row === 0 || row === rows - 1) {
            const lip = row === 0 ? north + 0.13 : north + depth - 0.13
            shoots(k, [x, k.ground(x, lip) - 0.04, lip], 0.95, 0.19 + r(0.19), look, seed, 9)
          }
        }
      }
    })
    yield
  }
}

// Flower spikes in loose drifts, with the low lavender at the turn of the
// turf and scattered taller heads behind. Colours are seasonal estimates.
function summer(k: Kit) {
  const rose = '#b32d54',
    violet = '#8564a0',
    cream = '#eeebcb'
  const groups: [x: number, z: number, height: number, colour: string][] = [
    [586, 1080.45, 1.12, cream],
    [589.3, 1080.5, 1.2, violet],
    [592.9, 1080.85, 1.02, rose],
    [595.4, 1081.45, 1.2, violet],
    [592.3, 1084.83, 1.18, cream],
    [594.6, 1085.52, 0.91, rose],
    [597.45, 1087.55, 0.62, '#bed4a8'],
    [599.65, 1084.66, 1.09, rose],
    [601.7, 1083.1, 1.34, violet],
    [603.12, 1084.95, 1.03, cream],
    [603.65, 1086.52, 1.02, rose],
    [604.24, 1087.13, 0.79, violet],
    [605.54, 1087.43, 0.68, rose],
    [605.52, 1085.09, 1.05, violet],
    [606.37, 1087.02, 0.8, cream],
  ]
  const r = rng(6543724)
  const leaves = foliage('#819149')
  for (const [u, v, h, tint] of groups) {
    const bloom = foliage(tint),
      light = bloom.light ?? 1
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4 + r(0.5),
        c = Math.cos(a),
        s = Math.sin(a),
        spread = Math.sqrt(r()) * 0.74,
        x = u + spread * c,
        z = v + spread * s * 0.75,
        y = k.ground(x, z) - 0.025,
        stem = h * (0.78 + r(0.36) - spread * 0.16),
        head = 0.09 + r(0.095),
        wide = 0.046 + r(0.048)
      // Keep colour to the upper 9–18 cm, above the softly bending green shoots.
      leafCard(
        k,
        (p, t) => [
          x - 0.21 * c * (1 - t) - 0.067 * s * p,
          y + t * stem,
          z - 0.21 * s * (1 - t) + 0.067 * c * p,
        ],
        leaves.tints[i % 4],
        [0.46, 1.08]
      )
      leafCard(
        k,
        (p, t) => [
          x + c * head * t * 0.36 - s * wide * p,
          y + stem + (t - 0.13) * head,
          z + s * head * t * 0.36 + c * wide * p,
        ],
        bloom.tints[i % 4],
        [0.85 * light, 1.26 * light]
      )
    }
  }
  // A spreading shrub at the west end. The winter crown reaches 3.21 m at
  // (581.1,1083.4). The outer summer sprays are estimated from the photograph.
  const shrub = foliage('#537242')
  for (const [x, z, h] of [
    [580, 1084.2, 3.1],
    [581.36, 1083.86, 3.7],
    [582.6, 1084.34, 2.65],
  ])
    leafyShrub(k, [x, k.ground(x, z), z], 2.7, h, shrub, { cards: 62, size: 0.75, seed: x })
  leafSprays(k, [581.1, k.ground(581.1, 1083.4) + 2.82, 1083.4], 1.8, shrub, r, 124)
  for (const [x, z] of [
    [605.68, 1087.81],
    [606.26, 1087.76],
  ]) {
    k.at(x, k.ground(x, z), z, -0.28, () => {
      k.box(0, 0.105, 0, 0.012, 0.3, 0.012, '#292d22')
      k.box(0, 0.25, 0, 0.135, 0.078, 0.008, '#212523', -0.54)
    })
  }
}

// Fans open out above a hanging skirt. Bend the blade cards across the leaf,
// letting the split tips hang below the arch instead of ending in a stiff plane.
function fanPalm(k: Kit, x: number, z: number, height: number, index: number) {
  const r = rng(371 + index),
    y = k.ground(x, z),
    lean = [-0.38, -0.12, 0.07, 0.2][index],
    crown = height - 1.7
  const axis = (h: number): P3 => [x + lean * (h / crown) ** 2, y + h, z - lean * 0.6 * (h / crown) ** 2]
  const sides = 9
  // One bark repeat around the flared foot. Short cut leaf bases interrupt
  // the stem between the clear lower portion and the hanging brown fronds.
  const ring = (h: number, radius: number) => {
    const [u, v, w] = axis(h)
    return Array.from({ length: sides }, (_, j): P3 => {
      const turn = (2 * Math.PI * j) / sides
      return [u + radius * Math.cos(turn), v, w + radius * Math.sin(turn)]
    })
  }
  let base = ring(-0.12, 0.225)
  for (const h of [0.34, crown * 0.55, crown]) {
    const end = ring(h, h === 0.34 ? 0.178 : 0.152)
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides,
        u = i / sides,
        v = (i + 1) / sides,
        a = (base[i][1] - y) / 1.18,
        b = h / 1.18
      k.tri(base[i], end[i], end[j], 'bark:#625344', [
        [u, a],
        [u, b],
        [v, b],
      ])
      k.tri(base[i], end[j], base[j], 'bark:#625344', [
        [u, a],
        [v, b],
        [v, a],
      ])
    }
    base = end
  }
  for (let i = 0; i < 32; i++) {
    const [u, v, w] = axis(0.45 + (i / 32) * (crown - 0.55)),
      c = Math.cos(i * 2.4),
      s = Math.sin(i * 2.4)
    k.tri(
      [u + 0.13 * c - 0.064 * s, v, w + 0.13 * s + 0.064 * c],
      [u + 0.13 * c + 0.064 * s, v, w + 0.13 * s - 0.064 * c],
      [u + 0.235 * c, v + 0.135, w + 0.235 * s],
      '#968165'
    )
  }
  for (let i = 0; i < 56; i++) {
    const dry = i >= 42,
      turn = index + 2.4 * i + r(0.25),
      c = Math.cos(turn),
      s = Math.sin(turn),
      tilt = dry ? 2.58 + r(0.38) : 0.06 + 0.05 * i + r(0.2),
      [u, v, w] = axis(crown - 0.012 * i),
      arm = dry ? 0.4 : 0.62 + r(0.26),
      blade = dry ? 1.13 + r(0.35) : 0.96 + r(0.28),
      curl = dry ? 2.96 : tilt + 0.32,
      droop = dry ? 3.12 : Math.min(3.02, curl + 0.57 + r(0.42)),
      half = dry ? 0.37 : 0.74 + r(0.18),
      roll = r(0.48) - 0.24
    const at = (out: number, up: number, side: number): P3 => [
      u + c * out - s * side,
      v + up + side * roll,
      w + s * out + c * side,
    ]
    const reach = 0.12 + arm * Math.sin(tilt),
      lift = arm * Math.cos(tilt),
      joint = at(reach, lift, 0),
      elbow = reach + 0.47 * blade * Math.sin(curl),
      shoulder = lift + 0.47 * blade * Math.cos(curl),
      left = at(elbow, shoulder, -half * 0.47),
      right = at(elbow, shoulder, half * 0.47),
      tip = (side: number) =>
        at(
          elbow + 0.53 * blade * Math.sin(droop),
          shoulder + 0.53 * blade * Math.cos(droop) - r(0.12),
          half * side
        ),
      end = tip(-1),
      tint = 'blades:' + (dry ? '#79654d' : i < 24 ? '#769044' : i % 3 ? '#5a702c' : '#87843d')
    k.tri(at(0, 0, -0.024), at(0, 0, 0.024), joint, dry ? '#625038' : '#536131')
    k.tri(
      joint,
      left,
      right,
      tint,
      [
        [0.25, 0.21],
        [0.13, 0.58],
        [0.37, 0.58],
      ],
      [0.49, 0.88, 0.97]
    )
    k.tri(
      left,
      end,
      right,
      tint,
      [
        [0.13, 0.58],
        [0, 1],
        [0.37, 0.58],
      ],
      [0.88, 1.02, 0.97]
    )
    k.tri(
      end,
      tip(1),
      right,
      tint,
      [
        [0, 1],
        [0.5, 1],
        [0.37, 0.58],
      ],
      [1.02, 1.13, 0.97]
    )
  }
}

export function* beeBorders(k: Kit) {
  yield* bed(k, border)
  yield* bed(k, island)
  absolute(k, () => summer(k))
  yield
  for (const [i, [x, z, h]] of palms.entries()) {
    absolute(k, () => fanPalm(k, x, z, h, i))
    yield
  }
}
