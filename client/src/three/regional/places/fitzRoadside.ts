import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { bench } from '../kiteFurniture'
import { dashes, zebra } from '../laidPavement'
import { offsetAt } from '../laidStreet'
import { cycle } from '../madingleyFurniture'
import { blisters, kerb, part, strip, stripe } from '../madingleyRoad'
import { beacon, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  at,
  college,
  directions,
  garden,
  green,
  grey,
  lamps,
  markers,
  outside,
  refuge,
  seat,
  westfield,
  yaw,
} from './plans/fitzRoadside'

// Huntingdon Road, from Oxford Road towards Westfield Road. Hugh Venables
// (13 May 2016) shows the then-new stagger of the amber beacons. The
// Transport Initiatives survey photos (29 September 2018, EXIF) give both
// sides, the shared-use posts, signs and bench. Mr Addlepated (9 April 2026)
// confirms the Oxford Road mouth, with the paint now worn.
// https://www.geograph.org.uk/photo/4954290
// https://transport-initiatives.com/huntingdon-road-parallel-cycle-pedestrian-crossing/
// https://www.geograph.org.uk/photo/8297952
// Estimate widths and furniture positions from the mapped walking and
// cycling paths. Squeeze the lanes back into the 8 m road at each end.
const tar = 'asphalt:#c6c1b7',
  foot = 'asphalt:#a59f98',
  red = 'asphalt:#a5665c',
  white = 'marking:#dcdacf',
  worn = 'marking:#c0bcb2'
const end = 55.93
const sides = [-1, 1] as const
const widths: Vec2[] = [
  [-11, 5.1],
  [-4.3, 5.34],
  [6, 5.34],
  [19.5, 4.47],
  [38, 4.28],
  [end, 4],
]
// The inbound cycleway w1032682161 has its own separator.
const inbound: Vec2[] = [
  [-11, 5.1],
  [-4.3, 5.34],
  [6, 5.34],
  [14, 4.85],
  [32, 5.03],
  [46.7, 4.96],
  [end, 4],
]
const edge = (side: number, s: number) => side * offsetAt(side < 0 ? inbound : widths, s)
const stops = [-11, -4.3, 0, 6, 14, 19.5, 32, 38, 46.7, end]
function kerbLine(side: number, a: number, b: number) {
  return [a, ...stops.filter((s) => s > a && s < b), b].map((s) => at(s, edge(side, s)))
}

function approach(k: Kit, side: -1 | 1) {
  // The northern kerb curves away into Oxford Road. Keep its mouth open
  // and leave the 20 zone roundel to the adjoining street.
  const start = side < 0 ? -4.43 : -11
  const line = kerbLine(side, start, end)
  if (side < 0) line.unshift(at(-7.65, -9.66), at(-7.6, -7.52), at(-7.1, -6.41), at(-6.12, -5.61))
  pave(k, [...line, at(end, side * 9.72), at(start, side * 9.72)], -0.001, foot)
  terrain(k, () => {
    const dropped = [...kerbLine(side, start, -3.8), at(-3.1, side * 5.34), ...kerbLine(side, 3.29, end)]
    if (side < 0) dropped.unshift(...line.slice(0, 4))
    const lift = dropped.map((_, i) => {
      const j = i - (side < 0 ? 4 : 0)
      return j === 3 || j === 4 ? 0 : 0.49
    })
    kerb(k, { line: dropped, lift }, side)
    blisters(k, at(0.04, side * 5.5), at(3.24, side * 5.5), side * 1.19, 'tactile:#c28776')
    blisters(k, at(2.43, side * 6.7), at(3.23, side * 6.7), side * 2.85, 'tactile:#b68070')
    for (const [a, b] of [
      [-11, -3.1],
      [4.5, end],
    ]) {
      const lane = kerbLine(side, a, b)
      strip(k, lane, side > 0 ? -1.5 : 0.04, side > 0 ? -0.04 : 1.5, -0.003, -0.003, red)
      if (a < 0) {
        // Across Oxford Road only. The opposite lane already has its zigzag.
        if (side < 0) stripe(k, lane, 1.5, 0.102, white, 0.8, 0.86)
      } else {
        // Narrow grey fillet between the two asphalts.
        strip(k, lane, -1.5 * side - 0.09, -1.5 * side + 0.09, 0, 0, 'asphalt:#d1cbbf')
        stripe(k, kerbLine(side, 22, end), -1.5 * side, 0.106, white)
      }
    }
    if (side < 0) {
      const divider = kerbLine(-1, 10, 51)
      strip(k, divider, 1.56, 1.91, 0.014, 0.014, 'pavement:#b9b3a8')
      stripe(k, kerbLine(side, -11, -5.22), 0.05, 0.115, white, 0.78, 0.76)
    }
    for (const s of [26.4, 49.85])
      cycle(k, ...at(s, edge(side, s) - side * 0.78), yaw(s) + (side * Math.PI) / 2)
  })
  if (side > 0)
    stand(k, at(3.82, 5.09), yaw(4), () => {
      k.box(0, -0.003, 0, 0.42, 0.012, 0.31, 'metal:#625f57')
      for (let i = -3; i <= 3; i++) k.box(i * 0.053, 0.005, 0, 0.024, 0.005, 0.253, '#363631')
    })
}

function crossing(k: Kit) {
  // Parallel crossing w1434602140. One red strip edged in white squares
  // alongside the bars of the zebra, with breaks at the central islands.
  const across = (s: number) => [at(s, -5.32), at(s, 5.32)]
  terrain(k, () => {
    strip(k, across(-1.43), -1.25, 1.25, -0.004, -0.004, 'asphalt:#b47b70')
    for (const s of [-2.76, -0.12]) stripe(k, across(s), 0, 0.38, white, 0.41, 0.38)
    for (const side of sides) cycle(k, ...at(-1.44, side * 4.24), yaw(0) + (side > 0 ? 0 : Math.PI))
  })
  for (const side of sides) {
    zebra(k, at(1.7, side * 0.85), at(1.7, side * 5.08), 2.76)
    dashes(k, [at(side * 4.17, side * 0.76), at(side * 4.17, side * 5.24)], 0.48, 0.4, 0.145)
    // Warning zigzags on each approach. The one on the town side runs
    // beside the outer kerb of the outbound cycle lane.
    terrain(k, () => {
      const count = side > 0 ? 9 : 4
      const zig = (outer: boolean) => {
        const path = Array.from({ length: count + 1 }, (_, i) => {
          const t = i / count,
            s = side * (4.62 + (side > 0 ? 16.8 : 6.38) * t),
            reach = (i % 2 ? 1 : -1) * 0.245
          const r = outer ? edge(1, s) - (side > 0 ? 0.49 : 1.195) + reach : (0.94 - t * 0.5 + reach) * side
          return at(s, r)
        })
        stripe(k, path, 0, 0.104, white)
      }
      zig(true)
      zig(false)
    })
  }
  dashes(k, [at(22.1, 0), at(end, 0)], 2.8, 3.7, 0.09, worn)
}

function island(k: Kit, s: number) {
  const d = Math.sign(s)
  const rim: Vec2[] = [
    [-0.49, -0.17],
    [-0.27, -0.46],
    [1.02, -0.46],
    [1.29, -0.26],
    [1.36, 0],
    [1.29, 0.26],
    [1.02, 0.46],
    [-0.27, 0.46],
    [-0.49, 0.17],
  ]
  const line = rim.map(([u, r]) => at(s + d * u, d * r))
  pave(k, line, 0.019, 'asphalt:#a89f8e')
  terrain(k, () => kerb(k, { line, lift: line.map(() => 0.54) }, 1, true))
  // Slim black bollards, with the amber reflector facing approaching traffic.
  stand(k, at(s + d * 0.82, 0), yaw(s) + (d * Math.PI) / 2, () => {
    const rubber = '#2f3131',
      pale = '#f1efe5'
    k.box(0, 0.08, 0, 0.27, 0.14, 0.17, rubber)
    k.box(0, 0.573, 0, 0.355, 0.878, 0.091, rubber)
    k.box(0, 0.573, 0.051, 0.323, 0.843, 0.013, 'enamel:#eeb81f')
    k.cyl(0, 0.773, 0.062, 0.138, 0.138, 0.012, 'enamel:#1759a5', 16, Math.PI / 2)
    k.box(0, 0.774, 0.071, 0.034, 0.173, 0.006, pale, 0, 0, -0.785)
    k.box(-0.061, 0.745, 0.071, 0.031, 0.098, 0.006, pale)
    k.box(-0.029, 0.714, 0.071, 0.099, 0.031, 0.006, pale)
  })
  beacon(k, at(s, 0), yaw(s))
}

// Continue the red lanes over the standard road past Richmond Road and
// Wychfield. N Chadwick's views along the same road on 24 September 2019
// show the surface and symbols. Match the taper at the start of prioryTerrace.
// https://www.geograph.org.uk/photo/6663670
// https://www.geograph.org.uk/photo/6674899
function* towardsCollege(k: Kit) {
  const last = westfield - 10
  const axis = [end, 67.08, 94.57, 145.16, 192.17, last + 5].map((s) => at(s, 0))
  for (const side of sides) {
    terrain(k, () => {
      const section = (a: number, b: number) => part(axis, a - end, b - end)
      strip(k, section(end, last), side > 0 ? 2.5 : -3.97, side > 0 ? 3.97 : -2.5, -0.003, -0.003, red)
      const mouths = side < 0 ? [67.08, 145.16] : [94.57]
      let start = end
      for (const s of mouths) {
        stripe(k, section(start, s - 5), side * 2.5, 0.11, white)
        stripe(k, section(s - 5, s + 5), side * 2.5, 0.11, white, 1, 1)
        start = s + 5
      }
      stripe(k, section(start, last + 5), side * 2.5, 0.11, white)
    })
    pave(k, [at(last, side * 2.5), at(last, side * 3.9), at(last + 5, side * 2.5)], -0.004, red)
    yield
    for (const s of side < 0 ? [78.7, 120, 161.5, 206] : [84.1, 130, 175.6, 213]) {
      terrain(k, () => cycle(k, ...at(s, side * 3.22), yaw(s) + (side * Math.PI) / 2))
      yield
    }
  }
}

function sharedUse(k: Kit, point: Vec2, angle: number) {
  stand(k, point, angle, () => {
    const wood = 'matte:#b7997c'
    k.box(0, 0.43, 0, 0.146, 0.94, 0.146, wood)
    k.cyl(0, 0.93, 0, 0, 0.102, 0.07, 'matte:#c8a88c', 4, 0, Math.PI / 4)
    k.box(0, 0.8, 0, 0.149, 0.038, 0.149, 'enamel:#a22829')
    k.box(0, 0.705, 0.076, 0.142, 0.142, 0.009, '#e6e3d9')
    k.cyl(0, 0.705, 0.082, 0.061, 0.061, 0.006, 'enamel:#215798', 14, Math.PI / 2)
    for (const x of [-0.021, 0.021]) {
      k.cyl(x, 0.728, 0.086, 0.012, 0.012, 0.002, '#e2e4dd', 8, Math.PI / 2)
      k.cyl(x, 0.728, 0.088, 0.008, 0.008, 0.002, '#215798', 8, Math.PI / 2)
    }
    k.box(0, 0.733, 0.086, 0.04, 0.005, 0.003, '#e2e4dd')
    k.box(0, 0.681, 0.086, 0.011, 0.038, 0.003, '#e2e4dd')
    k.cyl(0, 0.709, 0.086, 0.006, 0.006, 0.003, '#e2e4dd', 6, Math.PI / 2)
  })
}

function signs(k: Kit) {
  const angle = yaw(-3) + Math.PI / 2,
    pale = '#e4e3da',
    ink = '#262729',
    style = { font: 'Arial,sans-serif', height: 0.8, border: false }
  // The restriction is on Oxford Road. Both arrows point into the turn.
  stand(k, lamps[0], angle, () => {
    k.box(0, 2.84, 0.091, 0.68, 1.78, 0.034, pale)
    k.tri([-0.33, 3.15, 0.11], [0.33, 3.15, 0.11], [0, 3.72, 0.11], '#ac3930')
    k.tri([-0.263, 3.19, 0.114], [0.263, 3.19, 0.114], [0, 3.64, 0.114], pale)
    k.cyl(0, 3.209, 0.115, 0.128, 0.128, 0.009, ink, 12, Math.PI / 2)
    k.box(0, 3.139, 0.124, 0.29, 0.13, 0.007, pale)
    k.box(0, 3.218, 0.125, 0.375, 0.026, 0.007, ink)
    k.sign(0, 3.046, 0.132, 0.48, 0.088, 'Humps for', pale, ink, 0, style)
    k.sign(0, 2.953, 0.114, 0.48, 0.089, '260 yards', pale, ink, 0, style)
    k.cyl(0, 2.485, 0.115, 0.27, 0.27, 0.01, '#a8352c', 24, Math.PI / 2)
    k.cyl(0, 2.485, 0.122, 0.219, 0.219, 0.01, pale, 24, Math.PI / 2)
    k.sign(0, 2.485, 0.13, 0.32, 0.138, "6'–6″", pale, ink, 0, style)
    k.sign(0, 2.14, 0.115, 0.48, 0.089, '395 yards', pale, ink, 0, style)
    for (const h of [2.04, 2.842]) {
      k.box(0, h, 0.116, 0.16, 0.022, 0.012, ink)
      for (const side of sides)
        k.box(0.061, h + side * 0.02, 0.117, 0.069, 0.023, 0.012, ink, 0, 0, -side * 0.79)
    }
  })
  stand(k, directions, angle, () => {
    const blue = '#245496'
    k.cyl(0, 1.42, 0, 0.03, 0.036, 2.91, '#444849', 8)
    k.box(0, 2.533, 0.038, 1.06, 0.64, 0.03, pale)
    k.box(0, 2.533, 0.055, 1.03, 0.61, 0.014, blue)
    k.box(0, 2.566, 0.064, 1.036, 0.012, 0.01, pale)
    k.sign(0, 2.765, 0.067, 0.88, 0.109, '↑ Girton', blue, pale, 0, style)
    k.sign(0, 2.649, 0.067, 0.97, 0.114, 'West Cambridge', blue, pale, 0, style)
    k.sign(0, 2.468, 0.067, 0.88, 0.119, 'Arbury →', blue, pale, 0, style)
    k.sign(0, 2.319, 0.067, 0.9, 0.112, 'Impington', blue, pale, 0, style)
  })
}

function corner(k: Kit) {
  bench(k, seat, yaw(0))
  stand(k, green, yaw(-3), () => {
    k.box(0, 0.522, 0, 1.45, 1.07, 0.55, 'metal:#39433a')
    k.box(0, 1.07, 0, 1.49, 0.064, 0.574, 'metal:#555d4f')
    k.box(0, 0.538, 0.277, 1.316, 0.91, 0.015, 'metal:#465045')
    for (const x of [-0.6, 0.23]) k.box(x, 0.957, 0.291, 0.057, 0.04, 0.011, '#c4a45a')
  })
  stand(k, grey, yaw(4), () => {
    k.box(0, 0.409, 0, 0.426, 0.863, 0.276, 'metal:#969e98')
    k.box(0, 0.844, 0, 0.44, 0.049, 0.302, 'metal:#767f7b')
    k.box(0.14, 0.67, 0.14, 0.03, 0.028, 0.013, '#393c40')
  })
  thicket(k, garden, 0.83, 1.47, { sprays: 2, rough: 0.12 })
  shrub(k, ...at(2.25, -12.11), 3.12, '#49602f')
  shrub(k, ...at(-2.54, -11.75), 3.31, '#50683d')
  shrub(k, ...at(4.93, -12.34), 2.67, '#536c3a')
}

export default {
  *paint(k) {
    pave(k, [...kerbLine(-1, -11, end), ...kerbLine(1, -11, end).reverse()], -0.01, tar)
    for (const side of sides) {
      approach(k, side)
      yield
    }
    crossing(k)
    yield
    for (const s of refuge) {
      island(k, s)
      yield
    }
    for (const point of outside) beacon(k, point, yaw(0))
    for (const [i, point] of lamps.entries()) lampColumn(k, ...point, yaw(0) + (i % 2 ? 0 : Math.PI), 9.6)
    for (const [i, point] of markers.entries()) sharedUse(k, point, yaw(1) + ((i ? -1 : 1) * Math.PI) / 2)
    signs(k)
    yield
    corner(k)
    yield
    clippedHedge(k, college, 2.07, 0.91, '#587646')
    yield
    yield* towardsCollege(k)
  },
} satisfies Place
