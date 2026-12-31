import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts, hedge, pave, sheet } from '../placeParts'
import { bench } from '../wychfieldParts'
import { floodlight, surface, wirePanel } from './orchardParkSports'
import {
  baskets,
  boards,
  clip,
  deep,
  game,
  half,
  lights,
  postGap,
  scrub,
  seats,
  width,
  wing,
  yaw,
} from './plans/orchardMuga'

// Orchard Park Community Council MUGA, Tom Huang, 28 October 2025.
// Blue bolted rebound boards with occasional wire infills and the
// galvanized frame rising through the separate hoops above both goals.
const metal = 'metal:#d1dadc',
  blue = 'enamel:#385b89',
  bolt = 'metal:#d7dcdf'
const paint = 'marking:#ddc695',
  pale = 'marking:#86c4c1'

function markings(k: Kit) {
  const arc = (z: number, r: number, start: number, count: number, tint: string) => {
    const point = (u: number, d: number): Vec2 => [half + d * Math.cos(u), z + d * Math.sin(u)]
    for (let j = 0; j < count; j++) {
      const a = start + (j * Math.PI) / 18,
        b = a + Math.PI / 18
      k.convexGround(
        [point(a, r - 0.031), point(a, r + 0.031), point(b, r + 0.031), point(b, r - 0.031)],
        -0.004,
        tint
      )
    }
  }
  surface(k, 0, deep / 2 - 0.028, width, 0.056, -0.005, paint)
  for (const s of [-1, 1]) {
    surface(k, half + s * 7.842 - 0.029, 0, 0.058, deep, -0.005, paint)
    surface(k, half + s * 4.103 - 0.031, 4.542, 0.062, deep - 9.084, -0.005, pale)
  }
  arc(deep / 2, 3.071, 0, 36, paint)
  arc(deep / 2, 1.881, 0, 36, pale)
  for (const z of [0, deep]) {
    const direction = z ? -1 : 1
    arc(z, 4.469, z ? Math.PI : 0, 18, paint)
    arc(z, 6.268, z ? Math.PI : 0, 18, pale)
    surface(k, half - 7.799, z + direction * 1.501, 15.598, 0.058, -0.005, paint)
    surface(k, half - 4.101, z + direction * 4.542, 8.202, 0.057, -0.005, pale)
  }
}

function board(k: Kit, w: number, i: number, last: boolean) {
  for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.595, 0, 0.082, 1.278, 0.082, metal)
  for (const y of [0.067, 1.189]) k.box(0, y, 0, w, 0.061, 0.07, metal)
  if (!last && i % 6 === 1) return wirePanel(k, w, 0.058, 1.192, metal, 0.096)
  k.box(0, 0.625, 0, w - 0.052, 1.08, 0.041, i % 3 ? blue : 'enamel:#325681')
  if (Math.abs(w - Math.SQRT2 * clip) < 0.001) {
    // Chipped bolt holes on the panels cutting across the corners.
    for (const [u, h] of [
      [-0.31, 0.542],
      [-0.23, 0.347],
      [0, 0.585],
      [0.085, 0.573],
      [0.127, 0.344],
      [0.275, 0.755],
      [0.012, 1.006],
      [0.055, 0.948],
    ])
      k.box(w * u, h, 0, 0.041, 0.039, 0.048, '#dad7c4')
  }
  // Small tabs on the rails and rivet heads on both faces.
  for (let j = -1; j <= 1; j++)
    for (const y of [0.173, 1.067]) k.box(w * 0.307 * j, y, 0, 0.044, 0.166, 0.061, bolt)
  for (const s of [-1, 1])
    for (const y of [0.303, 0.711, 0.959]) k.box(s * (w / 2 - 0.056), y, 0, 0.131, 0.037, 0.059, bolt)
}

function goal(k: Kit) {
  // The top of the metal frame follows a shallow arch across the blue
  // backstop. Only the side returns project beyond the end line.
  const top = (x: number) => 3.014 - 1.82 * (x / wing) ** 2
  const lower = (x: number) => top(x) - 0.953
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const a = s * (postGap + ((wing - postGap) * i) / 3),
        b = s * (postGap + ((wing - postGap) * (i + 1)) / 3)
      sheet(
        k,
        [
          [a, 0.062, 0],
          [b, 0.062, 0],
          [b, top(b), 0],
          [a, top(a), 0],
        ],
        blue
      )
      for (const h of [top, lower]) k.rod(a, h(a), 0, b, h(b), 0, 0.047, metal, 7)
      k.rod(a, 0.061, 0, b, 0.061, 0, 0.045, metal, 7)
      k.rod(a, -0.024, 0, a, top(a) + 0.094, 0, 0.052, metal, 7)
      for (let j = 0; j < 3; j++) {
        const u = a + (b - a) * (0.25 + 0.193 * j)
        k.box(u, top(u) - 0.208 - j * 0.103, 0, 0.034, 0.034, 0.033, bolt)
      }
    }
    sheet(
      k,
      [
        [0, 2.082, 0],
        [s * postGap, lower(postGap), 0],
        [s * postGap, top(postGap), 0],
        [0, top(0), 0],
      ],
      blue
    )
    k.rod(0, top(0), 0, s * postGap, top(postGap), 0, 0.048, metal, 7)
    k.rod(0, 2.082, 0, s * postGap, lower(postGap), 0, 0.052, metal, 7)
    k.rod(s * postGap, -0.014, -1.055, s * postGap, 3.269, -0.947, 0.05, metal, 7)
    k.rod(s * postGap, 3.269, -0.947, s * postGap, 3.269, 0.239, 0.05, metal, 7)
    k.rod(s * postGap, 2.93, 0, s * postGap, 3.269, 0, 0.052, metal, 7)
    k.rod(s * postGap, 2.012, -0.97, s * postGap, 2.012, 0, 0.043, metal, 7)
    k.at(s * postGap, 0, -0.514, Math.PI / 2, () =>
      k.box(0, 1.017, 0, 0.998, 1.966, 0.051, 'ribbedMetal:#a7b0b1')
    )
  }
  for (let j = -9; j <= 9; j++) k.rod(0.155 * j, 0, -1.055, 0.155 * j, 2.012, -0.97, 0.023, metal, 6)
  for (const y of [0.04, 2.012, 3.269]) k.box(0, y, -0.981, 3.129, 0.077, 0.08, metal)
  k.box(0, 3.257, 0.115, 3.102, 0.081, 0.075, metal)
  for (const s of [-1, 1]) k.box(s * 0.424, 3.268, 0.296, 0.089, 0.099, 0.674, metal)
  k.box(0, 3.461, 0.568, 1.313, 0.766, 0.069, '#e4e7e5')
  for (let i = 0; i < 10; i++) {
    const p = (t: number): [number, number, number] => [
      0.656 * Math.cos((t * Math.PI) / 10),
      3.832 + 0.193 * Math.sin((t * Math.PI) / 10),
      0.568,
    ]
    k.tri([0, 3.808, 0.568], p(i), p(i + 1), '#e4e7e5')
  }
  for (const s of [-1, 1]) {
    k.box(s * 0.306, 3.406, 0.613, 0.029, 0.487, 0.012, '#384044')
    k.box(0, 3.406 + s * 0.244, 0.613, 0.643, 0.028, 0.012, '#384044')
  }
  const orange = 'enamel:#ce6129'
  const hoop = (i: number): [number, number, number] => [
    0.24 * Math.cos((i * Math.PI) / 8),
    3.078,
    0.909 + 0.24 * Math.sin((i * Math.PI) / 8),
  ]
  for (let i = 0; i < 16; i++) k.rod(...hoop(i), ...hoop(i + 1), 0.017, orange, 6)
  k.box(0, 3.063, 0.643, 0.182, 0.054, 0.129, orange)
}

export default {
  *paint(k) {
    pave(
      k,
      [
        game(-1.67, -2.261),
        game(width + 2.642, -2.261),
        game(width + 2.642, deep + 1.214),
        game(-1.67, deep + 1.214),
      ],
      -0.028,
      'asphalt:#aaa9a5'
    )
    const [x, z] = game(0, 0)
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        surface(k, 0, 0, width, deep, -0.012, 'asphalt:#a39e9a')
        markings(k)
      })
    )
    yield
    for (const line of boards) yield* alongParts(k, line, 1.967, (w, i, last) => board(k, w, i, last))
    for (const { p, angle } of baskets) {
      terrain(k, () => k.at(p[0], 0, p[1], angle, () => goal(k)))
      yield
    }
    for (const p of lights) floodlight(k, p, game(half, deep / 2), 8.706)
    for (const [x, z] of seats)
      terrain(k, () => k.at(x, 0, z, yaw - Math.PI / 2, () => bench(k, 2.391, 'metal:#b4b9b6')))
    yield
    hedge(k, scrub, 1.634, 2.375, '#5d683f')
    yield
    for (let i = 0; i < 16; i++) {
      const [x, z] =
        i < 11
          ? game(-3.903 - 0.482 * Math.sin(1.65 * i), 0.704 + 2.593 * i)
          : game(-2.001 + 3.317 * (i - 11), deep + 3.524)
      const leaves = foliage(['#56784c', '#779045', '#857447'][i % 3])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], 4.563, 4.707 + 1.038 * Math.cos(i * 1.539), leaves, { seed: i, cards: 166 })
      )
      yield
    }
  },
} satisfies Place
