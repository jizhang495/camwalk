import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { masonry, opening, panel, sash, stroke, trim } from './botolphMasonry'
import { hip, light, stack } from './westRoadVillas'
import type { BuildingDetail } from './types'

// Brooklands, 24 Brooklands Avenue. See tools/buildings/sites/w119695515.json.
// The plan is in metres from the SW corner, with +X along the garden front.
// The house faces west. The glazed passage to its former stables is now reception.
const stock = 'stock:#e9dabb',
  stable = 'stock:#d6b895',
  roof = 'slate:#959da5'
const stone = 'portland:#e1dacb',
  iron = 'metal:#414340',
  zinc = 'metal:#b4bcbe'
const white = 'plaster:#f0eee3'
const eaves = 7.52,
  rise = 1.42
const W = -Math.PI / 2,
  N = Math.PI,
  E = Math.PI / 2

// Upper sashes and tall garden doors have real cuts in the gault brick.
function house(
  k: Kit,
  w: number,
  axes: number[],
  kind: 'sashes' | 'garden' | 'french' | 'upper' = 'sashes',
  ground = axes
) {
  const holes = axes.map((x) => opening(x, 1.29, 4.81, 6.76))
  const garden = kind === 'garden' || kind === 'french'
  if (kind !== 'upper') for (const x of ground) holes.push(opening(x, 1.32, garden ? 0.48 : 0.96, 3.24))
  masonry(k, w, -0.48, eaves, stock, holes)
  for (const o of holes) {
    const high = o.sill > 4
    if (garden && !high) {
      k.at(o.x, 0, -o.depth, 0, () => light(k, 0, o.sill, o.head, o.w, 2, 4, 1))
    } else sash(k, o, high ? '#485765' : '#324450')
    if (kind === 'garden')
      for (const s of [-1, 1]) {
        const x = o.x + s * (o.w / 2 + 0.31),
          y = (o.head + o.sill) / 2,
          h = o.head - o.sill
        k.box(x, y, 0.042, 0.55, h, 0.084, '#21372b')
        for (const f of [-1, 1]) panel(k, x, y + (f * h) / 4, 0.089, 0.45, h / 2 - 0.1, '#304739', 0.8, 0.58)
      }
  }
  k.box(0, eaves - 0.18, 0.04, w, 0.15, 0.12, trim)
  k.box(0, 0.24, 0.021, w, 0.23, 0.076, 'stock:#b9aa90')
}

function portico(k: Kit) {
  const bay = opening(0, 1.29, 4.81, 6.76)
  masonry(k, 4.85, -0.48, eaves, stock, [bay])
  sash(k, bay, '#41505f')
  k.box(0, 1.66, 0.01, 2.08, 2.86, 0.1, '#372d29')
  for (const s of [-1, 1]) {
    k.box(s * 0.415, 1.45, 0.086, 0.815, 2.3, 0.081, '#664632')
    for (const y of [0.92, 1.96]) panel(k, s * 0.415, y, 0.13, 0.59, 0.87, '#533524', 1.08, 0.72)
    k.box(s * 0.115, 1.45, 0.166, 0.056, 0.24, 0.058, 'metal:#bd9c64')
    const x = s * 1.18
    k.box(x, 1.6, 0.084, 0.54, 2.95, 0.2, stone)
    k.cyl(x, 1.63, 0.177, 0.18, 0.18, 2.45, stone, 10)
    for (const y of [0.344, 2.91]) k.box(x, y, 0.182, 0.51, 0.169, 0.44, stone)
    for (const end of [-1, 1])
      k.cyl(x + end * 0.18, 2.91, 0.4, 0.079, 0.079, 0.067, 'stone:#d1c2aa', 8, Math.PI / 2)
  }
  panel(k, 0, 2.848, 0.083, 1.64, 0.39, 'glass:#344047')
  k.box(0, 3.13, 0.53, 3.22, 0.26, 1.38, stone)
  k.tri([-1.58, 3.26, 1.19], [1.58, 3.26, 1.19], [0, 3.86, 1.19], stone)
  for (const s of [-1, 1]) {
    k.box(s * 0.79, 3.56, 0.525, 1.77, 0.096, 1.58, zinc, 0, 0, -s * 0.363)
    k.box(s * 0.79, 3.5, 1.275, 1.76, 0.114, 0.127, stone, 0, 0, -s * 0.363)
  }
  k.box(0, 0, 0.19, 3.05, 0.55, 0.39, 'stone:#c6bdaa')
}

// The glazed canted bay occupies three separate sides of the mapped house.
function villa(k: Kit) {
  k.at(4.05, 0, 0, 0, () => house(k, 8.1, [-1.92, 1.75], 'garden'))
  const bow: Vec2[] = [
    [8.1, 0],
    [9.9, 0.78],
    [12.14, 0.78],
    [14.08, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const a = bow[i],
      b = bow[i + 1]
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      house(k, w, [0], 'french')
      k.box(0, eaves - 0.061, 0, w + 0.09, 0.122, 0.24, iron)
    })
    const peak: [number, number, number] = [11.02, eaves + 0.69, -1.7]
    k.tri([a[0], eaves, a[1]], [b[0], eaves, b[1]], peak, roof)
    k.rod(a[0], eaves, a[1], ...peak, 0.045, zinc, 6)
    if (i === 2) k.rod(b[0], eaves, b[1], ...peak, 0.045, zinc, 6)
  }
  k.at(19.79, 0, 0, 0, () => house(k, 11.42, [-4.16, -1.38, 1.42, 4.16], 'garden'))
  k.at(25.5, 0, -8.725, E, () => house(k, 17.45, [-4.9, -1.15, 2.7, 6.43], 'upper'))
  // The original west portico is recessed between two large first-floor windows.
  k.at(0, 0, -8.725, W, () => {
    for (const s of [-1, 1]) {
      k.at(5.575 * s, 0, 0, 0, () => house(k, 6.3, [0], 'french'))
      k.box(2.425 * s, 3.68, -0.105, 0.15, 7.55, 0.278, stock)
    }
    k.at(0, 0, -0.17, 0, () => portico(k))
  })
  k.at(4.66, 0, -17.45, N, () => house(k, 9.32, [-2, 2], 'upper'))
  k.at(10.59, 0, -18.24, N, () => house(k, 2.54, [0]))
  k.at(12.71, 0, -17.845, N - Math.atan2(0.79, 1.7), () => house(k, Math.hypot(1.7, 0.79), []))
  k.at(19.53, 0, -17.45, N, () => house(k, 11.94, [-3.8, 0, 3.74], 'sashes', [0, 3.74]))
  // A lower billiard room and a short step at the foot of the north stair.
  k.box(3.65, 1.84, -20.55, 7.3, 4.6, 6.3, stock)
  k.box(8.28, 1.81, -19.33, 2.08, 4.54, 3.92, stock)
  k.box(9.23, 3.75, -17.845, 0.18, 7.54, 0.79, stock)
  k.at(3.65, 0, -23.7, N, () => {
    for (const x of [-1.68, 1.68]) light(k, x, 1, 3.32, 1.68, 3, 4, 2)
  })
  k.at(0, 0, -20.575, W, () => light(k, 0, 0.9, 3.16, 2.48, 4, 4, 2))
  k.at(7.3, 0, -22.5, E, () => light(k, 0, 1.15, 3.1, 1.18, 3, 4, 2))
  k.box(8.31, 4.13, -19.37, 2.25, 0.15, 4.12, zinc)
  hip(k, -0.18, -23.88, 7.42, -17.12, 4.23, 5.35, iron, roof)
  // Parallel hips, short lantern and paired stacks in the pre-Accordia aerial.
  hip(k, -0.19, -17.65, 8.64, 0.17, eaves, eaves + rise, iron, roof)
  hip(k, 8.59, -18.4, 17.25, 0.12, eaves - 0.04, 8.79, iron, roof)
  hip(k, 17.2, -17.64, 25.67, 0.16, eaves, 8.88, iron, roof)
  k.cyl(4.38, 9.07, -8.73, 0.12, 0.81, 0.61, 'glass:#697881', 10)
  for (const z of [-14.3, -3.05]) {
    stack(k, 1.24, z, 7.59, 9.25, 2, 'stock:#988570')
    stack(k, 20.2, z, 7.59, 9.17, 4, 'stock:#cabb9e')
  }
  for (const x of [0.22, 8.08, 14.12, 25.27]) k.cyl(x, 3.64, 0.11, 0.062, 0.062, 7.47, iron, 7)
}

// One unbroken north rooflight above the converted stable. The west end
// has a taller arched light than the paired openings in the stable yard.
function arch(k: Kit, x: number, sill: number, spring: number, r: number) {
  light(k, x, sill, spring, 2 * r, 5, 6, 3)
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      b = a + Math.PI / 10
    const u = x + r * Math.cos(a),
      v = spring + r * Math.sin(a),
      U = x + r * Math.cos(b),
      V = spring + r * Math.sin(b)
    k.tri([x, spring, 0.046], [u, v, 0.046], [U, V, 0.046], 'glass:#3f4c53')
    stroke(k, u, v, U, V, 0.067, 0.082, trim)
    if (i % 2 === 1) stroke(k, x, spring, u, v, 0.059, 0.027, trim)
  }
}

function stables(k: Kit) {
  k.at(21.1, 0, -37.16, 0, () => {
    const h = 5.72,
      r = 2.86,
      d = 4.21
    k.box(0, 2.61, 0, 17.6, 6.22, 8.42, stable)
    for (const s of [-1, 1]) {
      k.at(s * 8.8, 0, 0, s * E, () => {
        k.tri([-d, h, 0], [d, h, 0], [0, h + r, 0], stable)
        for (const j of [-1, 1])
          k.box((j * d) / 2, h + r / 2, 0, 5.2, 0.125, 0.22, stone, 0, 0, -j * Math.atan(r / d))
        if (s < 0) {
          arch(k, 0, 0.49, 4.18, 1.39)
          for (const x of [-2.83, 2.83]) light(k, x, 1.03, 2.79, 0.92, 2, 3, 1)
        } else {
          for (const x of [-1.73, 1.73]) light(k, x, 0.95, 2.8, 1.2, 3, 4, 2)
          light(k, 0, 4.31, 6.61, 1.37, 3, 4, 2)
        }
      })
      const angle = s * Math.atan(r / d)
      k.box(0, h + r / 2, (s * d) / 2, 17.74, 0.108, 5.36, roof, angle)
      k.box(0, h - 0.073, s * d, 17.72, 0.184, 0.34, iron)
      k.box(0, h - 0.24, s * d, 17.68, 0.15, 0.16, 'stock:#c4a681')
    }
    k.box(0, h + r / 2 + 0.11, -d / 2, 15.82, 0.04, 1.21, 'glass:#5a6873', -Math.atan(r / d))
    for (let i = -4; i <= 4; i++)
      k.box(i * 1.94, h + r / 2 + 0.15, -d / 2, 0.046, 0.055, 1.22, zinc, -Math.atan(r / d))
    k.box(0, h + r, 0, 17.87, 0.13, 0.22, zinc)
    k.at(0, 0, -d, N, () => {
      for (const x of [-6.65, -3.32, 0, 3.32, 6.65]) {
        light(k, x, 3.67, 5.16, 1.07, 3, 3, 1)
        if (Math.abs(x) < 6) light(k, x, 0.89, 2.63, 1.2, 3, 4, 2)
      }
    })
    k.at(0, 0, d, 0, () => {
      for (const x of [-6.47, -2.14, 2.25, 6.52]) arch(k, x, 0, 2.38, 1.24)
      for (const x of [-6.47, -2.14]) light(k, x, 4.01, 5.22, 1.23, 3, 3, 1)
    })
  })
}

// Four steel portals and butt-joined glass. Keep a sightline through
// the real lobby to the garden on the far side. AJ, 18 March 2004, pp 36–41.
function link(k: Kit, level: number) {
  k.at(25.55, 0, -25.2, W, () => {
    const floor = k.scope === 'building' ? 0 : k.ground(2.68, 4.52) - level + 0.058
    k.box(0, floor - 0.32, 0, 15.5, 0.64, 8.72, 'flags:#d6cbb9')
    k.box(0, 4.16, 0, 15.66, 0.29, 9.32, zinc)
    k.box(0, 4.33, 0, 15.52, 0.071, 9.16, 'metal:#5c6163')
    for (const x of [-7.14, -2.38, 2.38, 7.14]) {
      for (const s of [-1, 1]) k.box(x, (floor + 4) / 2, s * 4.14, 0.146, 4 - floor, 0.254, 'metal:#52585a')
      k.box(x, 3.89, 0, 0.146, 0.26, 8.52, iron)
    }
    for (const side of [0, N])
      k.at(0, 0, 0, side, () => {
        panel(k, 0, (floor + 4.03) / 2, 4.333, 15.5, 4.03 - floor, 'plateGlass:#9fbabe')
        for (let i = -3; i <= 3; i++) k.box(i * 1.94, (floor + 4) / 2, 4.35, 0.029, 4 - floor, 0.04, iron)
        k.box(0, 3, 4.358, 15.51, 0.105, 0.086, iron)
        k.box(0, 0.885, 4.372, 15.51, 0.044, 0.028, '#c8d4cd')
      })
    k.at(2.91, floor, 4.35, 0, () => {
      for (const s of [-1, 1]) {
        k.box(s * 1.2, 1.46, 0.018, 0.34, 2.92, 0.34, white)
        k.box(s * 1.01, 1.42, 0.073, 0.074, 2.84, 0.126, iron)
        k.box(s * 0.15, 1.24, 0.124, 0.046, 0.81, 0.07, 'metal:#cdc9bb')
      }
      k.box(0, 1.35, 0.037, 0.055, 2.7, 0.087, iron)
      k.box(0, 2.84, 0.53, 2.85, 0.23, 1.64, white)
      k.box(0, -0.067, 0.09, 2.61, 0.14, 0.32, stone)
    })
    // Short brick return between house and offices.
    k.box(8.18, 1.91, -2.17, 0.94, 4.52, 4.4, stock)
  })
}

// The glazed loggia has broad stone divisions. The new offices beyond it
// have a sill at desk height and a high brick dado on the garden side.
function east(k: Kit) {
  k.box(32.08, 1.83, -4.3, 13.24, 4.66, 6.1, 'glass:#3d5764')
  k.box(32.1, 4.16, -4.275, 13.53, 0.36, 6.38, stone)
  k.box(32.1, 0.32, -4.275, 13.29, 0.39, 6.15, 'stock:#c5b79d')
  for (const s of [0, 1, 2, 3, 4]) k.box(25.63 + s * 3.22, 2.18, -1.28, 0.25, 3.76, 0.28, stone)
  k.box(38.68, 2.18, -4.26, 0.28, 3.76, 0.26, stone)
  k.box(25.68, 1.8, -12.38, 0.44, 4.6, 10.16, stock)
  k.box(33.26, 1.8, -11.96, 14.96, 4.6, 9.32, white)
  k.box(47.25, 1.8, -11.12, 13.1, 4.6, 11, white)
  k.box(39.71, 4.135, -11.96, 28.5, 0.19, 9.62, zinc)
  k.box(47.25, 4.11, -6.47, 13.44, 0.196, 1.97, white)
  function strip(w: number, n: number) {
    const d = w / n
    k.box(0, 2.85, 0.025, w, 1.82, 0.091, iron)
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * d
      panel(k, x - 0.11, 2.85, 0.08, d - 0.32, 1.69, i % 3 ? 'glass:#42576a' : 'glass:#515e6a', 1.04, 0.59)
      panel(k, x + d / 2 - 0.148, 2.85, 0.09, 0.194, 1.68, 'metal:#6d7169')
    }
    k.box(0, 1.93, 0.063, w + 0.095, 0.092, 0.22, zinc)
  }
  k.at(41.83, 0, -16.62, N, () => {
    k.box(0, 0.66, 0.034, 23.89, 2.48, 0.13, 'stock:#c4ae8a')
    strip(23.31, 10)
  })
  k.at(53.8, 0, -11.12, E, () => strip(7.6, 4))
  k.at(47.25, 0, -5.62, 0, () => {
    strip(12.46, 6)
    for (let i = 0; i < 3; i++) k.box(0, 3.88, 0.19 + i * 0.21, 12.64, 0.063, 0.15, zinc)
    for (const x of [-5.94, -2, 2, 5.94]) k.box(x, 3.79, 0.33, 0.065, 0.137, 0.74, iron)
  })
}

export default {
  id: 'w119695515',
  name: 'Brooklands House',
  aliases: ['Historic England East of England Regional Office', '24 Brooklands Avenue'],
  tenantUnverified: true,
  view: [596, 1372.7, 641.1, 1400.61, 3.25],
  wall: stock,
  roof,
  eaves,
  roofRise: rise,
  mass(k, site) {
    const [x, z] = site.points[0]
    k.at(x, 0, z, Math.atan(0.1615), () => {
      villa(k)
      stables(k)
      link(k, foundationLevel(site))
      east(k)
    })
    return true
  },
} satisfies BuildingDetail
