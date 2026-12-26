import { rng } from '../../art/pixel'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { rigid, terrain, type Kit } from '../kit'
import { leafCard } from '../plants'
import { nearest, roadWidth, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { stroke } from '../blocks/botolphMasonry'
import { broadTree } from './castleEndTrees'
import {
  axisU,
  bedHedge,
  frontHedge,
  frontPiers,
  frontV,
  gardenWalls,
  gateHalf,
  inGarden,
  innerPiers,
  lawnTrees,
  lowWalls,
  pierSize,
  streetBedTrees,
  tops,
  wallDepth,
  wallYews,
} from './littleTrinityPlan'
import { hedge, laurel, yew, yewClump } from './newnhamPlanting'
import { footWidth } from './roadSection'
import { carvedVase, turned } from './turnedStone'
import { laneApron } from './wesleyCourt'

// The front garden of Little Trinity: early 18th-century walls, railings, gate
// and piers with carved vases. The garden is listed Grade I in its own right.
// Everything stands in the frame of the house, with X along its front and Z
// towards the street. Heights are above the floor of the house.
// https://britishlistedbuildings.co.uk/101099109-garden-walls-railings-and-gates-of-number-16-little-trinity-cambridge-market-ward
// https://www.geograph.org.uk/photo/8224257 (26 December 2025, from the gate)
// https://www.geograph.org.uk/photo/8224259 (26 December 2025, piers and railings)
// https://www.geograph.org.uk/photo/8224262 (26 December 2025, vase, lantern and paving)
// https://www.geograph.org.uk/photo/2533115 (3 June 2011, path and lawn)
// https://www.geograph.org.uk/photo/7017916 (13 November 2021, both upright trees)
export const gault = 'stock:#9da39f',
  sooty = 'stock:#797f80',
  weathered = 'portland:#b1aca2',
  dark = 'stone:#59544c'
const iron = 'enamel:#17191a',
  brass = 'metal:#b9a05c',
  soil = 'aggregate:#5f4d3d'
const both = [-1, 1]

/** A brick pier with a stone foot, a moulded cap and a vase. */
function pier(k: Kit, u: number, v: number, cap: number, vase: number, ground: number) {
  const w = pierSize,
    foot = ground - 0.35
  k.box(u, (cap - 0.24 + foot) / 2, v, w, cap - 0.24 - foot, w, gault)
  k.box(u, (ground + 0.38 + foot) / 2, v, w + 0.09, ground + 0.38 - foot, w + 0.09, sooty)
  k.box(u, ground + 0.42, v, w + 0.12, 0.09, w + 0.12, weathered)
  for (const [y, h, out] of [
    [0.235, 0.05, 0.05],
    [0.175, 0.07, 0.12],
    [0.105, 0.07, 0.2],
    [0.035, 0.07, 0.29],
  ])
    k.box(u, cap - y, v, w + out, h, w + out, out > 0.15 ? dark : weathered)
  k.box(u, cap + 0.05, v, 0.36 * vase + 0.02, 0.1, 0.36 * vase + 0.02, weathered)
  carvedVase(k, u, cap + 0.09, v, vase, weathered)
}

/** One upright bar with a pyramid point. */
function bar(k: Kit, x: number, z: number, low: number, tint = iron) {
  const top = tops.rail - 0.17
  k.box(x, (low + top) / 2, z, 0.022, top - low, 0.022, iron)
  k.cyl(x, top + 0.085, z, 0, 0.022, 0.17, tint, 4, 0, Math.PI / 4)
}

const urn = [
  [0.05, 0],
  [0.05, 0.03],
  [0.022, 0.06],
  [0.05, 0.12],
  [0.046, 0.18],
  [0.018, 0.21],
  [0.034, 0.25],
  [0, 0.3],
] as const

function railings(k: Kit) {
  const g = tops.rail - 0.24
  for (const [a, b] of lowWalls) {
    const mid = (a + b) / 2,
      w = b - a
    k.box(mid, (tops.low - 0.5) / 2 - 0.05, frontV, w, tops.low + 0.4, 0.34, sooty)
    k.box(mid, tops.low - 0.02, frontV, w + 0.02, 0.1, 0.43, 'enamel:#2b2c2e')
    k.box(mid, g, frontV, w, 0.026, 0.05, iron)
    const n = Math.round(w / 0.118)
    for (let i = 1; i < n; i++) bar(k, a + (i / n) * w, frontV, tops.low)
    // Stouter standards with brass urns are stayed back to the wall.
    for (const t of [0.34, 0.76]) {
      const x = a + t * w
      k.box(x, (tops.low + g) / 2 + 0.05, frontV, 0.04, g - tops.low + 0.1, 0.04, iron)
      turned(k, urn, x, g + 0.1, frontV, 1, brass, 8)
      k.rod(x, 1.55, frontV - 0.02, x, 1.05, frontV - 0.42, 0.014, iron, 5)
      k.rod(x, 1.05, frontV - 0.42, x, tops.low, frontV - 0.19, 0.014, iron, 5)
    }
  }
}

/** A flat spiral of iron, seen from both sides. */
function scroll(k: Kit, x: number, y: number, r: number, s: number, width = 0.016) {
  const n = 12
  const at = (i: number): Vec2 => {
    const t = (i / n) * 3.3 * Math.PI,
      e = r * (1 - (0.78 * i) / n)
    return [x + s * e * Math.cos(t), y + e * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) stroke(k, ...at(i), ...at(i + 1), 0, width, iron)
}

// One leaf between two narrow fixed grilles. It stood shut on 26 December 2025.
function gate(k: Kit) {
  k.at(axisU, 0, frontV, 0, () => {
    const g = tops.rail - 0.24,
      leaf = 0.61
    const foot = 0.06
    for (const s of both) {
      // Gate posts, then the hoops which carry the lantern.
      for (const x of [gateHalf - 0.02, leaf + 0.03])
        k.box(s * x, (g - 0.2) / 2, 0, 0.034, g + 0.24, 0.034, iron)
      k.cyl(s * (leaf + 0.03), g + 0.12, 0, 0, 0.026, 0.2, 'metal:#c9b479', 4, 0, Math.PI / 4)
      bar(k, s * (gateHalf - 0.075), 0, foot)
      const curve = Array.from({ length: 9 }, (_, i): Vec2 => {
        const t = (i / 8) * (Math.PI / 2) * 0.93
        return [0.73 - 0.56 * (1 - Math.cos(t)), 2.52 + 0.78 * Math.sin(t)]
      })
      k.rod(s * 0.73, g, 0, s * 0.73, 2.52, 0, 0.017, iron, 6)
      for (let i = 1; i < curve.length; i++)
        k.rod(s * curve[i - 1][0], curve[i - 1][1], 0, s * curve[i][0], curve[i][1], 0, 0.017, iron, 6)
      scroll(k, s * 0.27, 3.39, 0.07, -s, 0.024)
    }
    k.box(0, g, 0, 2 * gateHalf, 0.03, 0.045, iron)
    for (const y of [foot + 0.05, 0.62, 0.86]) k.box(0, y, 0, 2 * leaf, 0.035, 0.03, iron)
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.122
      k.box(x, 0.34, 0, 0.022, 0.52, 0.022, iron)
      k.box(x, (0.86 + g + 0.05) / 2, 0, 0.022, g - 0.81, 0.022, iron)
      k.cyl(x, g + 0.145, 0, 0, 0.022, 0.17, i === 0 ? 'metal:#c9b479' : iron, 4, 0, Math.PI / 4)
    }
    k.box(0, 0.74, 0.004, 0.64, 0.175, 0.018, iron)
    k.sign(0, 0.74, 0.016, 0.62, 0.15, 'Little Trinity', '#17191a', '#c8a85a', 0, {
      font: '"Snell Roundhand","Palatino Linotype",Georgia,serif',
      height: 0.8,
      weight: 500,
      border: false,
      pixelsPerMetre: 700,
    })
    for (const s of both) {
      scroll(k, s * 0.4, 0.74, 0.075, s)
      scroll(k, s * 0.53, 0.74, 0.07, -s)
    }
    // The lock case and its handle.
    k.box(-0.52, 1.13, 0, 0.17, 0.2, 0.07, iron)
    lantern(k)
  })
}

// A tapered square lantern hangs below the scrolls, wider at the top.
function lantern(k: Kit) {
  const low = 2.76,
    high = 3.28
  k.cyl(0, high + 0.085, 0, 0.09, 0.36, 0.13, iron, 4, 0, Math.PI / 4)
  k.box(0, high + 0.01, 0, 0.5, 0.035, 0.5, iron)
  k.cyl(0, high + 0.19, 0, 0.02, 0.05, 0.1, iron, 8)
  k.box(0, low, 0, 0.235, 0.035, 0.235, iron)
  for (const a of both)
    for (const b of both) k.rod(a * 0.1, low, b * 0.1, a * 0.2, high, b * 0.2, 0.013, iron, 5)
  // A plain burner. The panes are missing or too clear to see in photographs.
  k.cyl(0, low + 0.12, 0, 0.03, 0.045, 0.22, iron, 8)
}

function sideWalls(k: Kit) {
  for (const { line, height } of gardenWalls)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        // Red brick below, raised later in gault.
        const split = 1.9
        k.box(0, (split - 0.55) / 2, 0, w + 0.03, split + 0.55, wallDepth, 'stock:#a09b96')
        k.box(0, (split + height - 0.09) / 2, 0, w + 0.03, height - 0.09 - split, wallDepth - 0.004, gault)
        k.box(0, height - 0.05, 0, w + 0.05, 0.1, wallDepth + 0.12, dark)
      })
    }
}

/** A tall, narrow crown of rising branches. Hornbeam or upright oak, not verified. */
function uprightTree(k: Kit, [x, z]: Vec2, h: number, r: number, seed: number) {
  const random = rng(seed),
    bark = '#6d6256',
    clear = 1.75,
    tints = ['#bccb7e', '#a5b96c', '#cdd48c', '#93aa62']
  const spread = (t: number) => r * Math.min(1, 0.42 + 1.9 * t) * Math.sqrt(Math.max(0, 1 - t ** 1.7))
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.12, z, 0.1, 0.16, 0.5, bark, 8)
    k.rod(x, 0.2, z, x, clear + 0.4, z, 0.1, bark, 8)
    k.rod(x, clear + 0.4, z, x, h * 0.86, z, 0.05, bark, 6)
    for (let i = 0; i < 15; i++) {
      const a = i * 2.39996,
        from = clear + ((h - clear) * i) / 24,
        t = Math.min(0.94, 0.3 + i * 0.045),
        e = spread(t) * 0.72
      k.rod(x, from, z, x + e * Math.cos(a), clear + (h - clear) * t, z + e * Math.sin(a), 0.026, bark, 4)
    }
    const n = Math.round(r * h * 44)
    for (let i = 0; i < n; i++) {
      const t = (i + random()) / n,
        a = i * 2.39996 + random(0.7),
        e = spread(t) * (0.45 + 0.6 * Math.sqrt(random())),
        size = 0.5 + random(0.3),
        out = 0.3 + random(0.45),
        turn = a + (random() - 0.5) * 1.7
      const [c, s] = [Math.cos(turn), Math.sin(turn)]
      const root: [number, number, number] = [
        x + e * Math.cos(a),
        clear - 0.25 + (h - clear - 0.2) * t,
        z + e * Math.sin(a),
      ]
      const shade = 0.5 + (0.5 * e) / Math.max(0.2, spread(t) * 1.05)
      leafCard(
        k,
        (across, up) => [
          root[0] + c * out * size * up - s * size * 0.32 * across,
          root[1] + size * up,
          root[2] + s * out * size * up + c * size * 0.32 * across,
        ],
        tints[Math.floor(random(4))],
        [shade * 0.78, Math.min(1.25, shade * 1.25)]
      )
    }
  })
}

const map = ([u, v]: Vec2) => inGarden(u, v)

function planting(k: Kit) {
  lawnTrees.forEach((at, i) => uprightTree(k, map(at), i ? 9.6 : 11.6, i ? 1.75 : 1.4, 1709 + i * 83))
  streetBedTrees.forEach((at, i) =>
    broadTree(k, {
      at: map(at),
      h: i ? 10.5 : 11.8,
      clear: 3.6,
      r: i ? 3.3 : 3.9,
      girth: i ? 0.14 : 0.17,
      tints: ['#a9c078', '#95b068', '#bccb84', '#86a25c'],
      bark: '#635a4e',
      limbs: 17,
      sprays: 118,
      size: 0.52,
      tight: 0.86,
      lean: [-0.35, 0.25],
      stems: 2,
    })
  )
  const [from, to] = frontHedge
  hedge(k, map([from, 0.75]), map([to, 0.75]), 1.35, 0.85, laurel)
  for (const [a, b, h] of [
    [8.25, 9.15, 1.35],
    [10.1, 13.1, 0.95],
  ])
    hedge(k, map([a, 0.6]), map([b, 0.6]), h, 0.7, laurel)
  // Dark evergreens show over the wall west of the lawn.
  yewClump(
    k,
    wallYews.map(([u, v, h, r]) => [...map([u, v]), h, r])
  )
  const { line, high, wide } = bedHedge
  hedge(k, map(line[0]), map(line[1]), high, wide, yew)
}

// Flat ground pieces, a little above the grass and below the public flags.
type Lay = (points: Vec2[], y: number, tint: string) => void
const layer =
  (k: Kit): Lay =>
  (points, y, tint) => {
    const [a, b, c] = points
    const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1])
    k.convexGround(up > 0 ? points : points.slice().reverse(), y, tint)
  }

const park = region.roads.find((f) => f.id === 'w3992990')!
/** Metres from a point to the back of the Park Street footway, going west. */
function toParkStreet([x, z]: Vec2) {
  const gap = Math.sqrt(Math.min(...park.points.slice(1).map((q, i) => nearest(x, z, park.points[i], q))))
  return gap - roadWidth(park) / 2 - footWidth(park)
}

function ground(k: Kit) {
  const lay = layer(k)
  terrain(k, () => {
    // Two rows of long flags with a mossy joint, from the gate to the steps.
    for (let v = 1.05; v < frontV; v += 1.51) {
      const end = Math.min(v + 1.48, frontV + 0.1)
      const i = Math.round(v * 7)
      for (const s of both) {
        const tint = 'flags:' + ['#b7b0a4', '#aaa49a', '#c0b8a8', '#b0a798'][(i + (s > 0 ? 2 : 0)) % 4]
        lay(
          [
            map([axisU + s * 0.02, v]),
            map([axisU + s * 0.7, v]),
            map([axisU + s * 0.7, end]),
            map([axisU + s * 0.02, end]),
          ],
          -0.022,
          tint
        )
      }
    }
    lay(
      [
        map([axisU - 0.72, 1.05]),
        map([axisU + 0.72, 1.05]),
        map([axisU + 0.72, frontV]),
        map([axisU - 0.72, frontV]),
      ],
      -0.03,
      'grass:#6f7a48'
    )
    const bed = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => lay([a, b, c, d].map(map), -0.028, soil)
    bed([0.4, 0], [axisU - 1.3, 0], [axisU - 1.3, 1.25], [0.4, 1.25])
    bed([axisU + 1.3, 0], [13.5, 0], [13.5, 1.05], [axisU + 1.3, 1.05])
    // The kitchen yard is flagged. Nobody can see into it from the street.
    lay([map([13.9, -0.9]), map([19.8, -0.9]), map([19.9, 9.6]), map([13.9, 9.6])], -0.03, 'flags:#a8a196')
    // Bed under the trees, from the corner of the wall to the end of the house.
    const line: Vec2[] = [
      [1.7, 19.8],
      [1.7, 10.9],
      [0.12, 10.3],
      [0.05, 5],
      [0.05, 0],
      [0.1, -5.8],
    ]
    const edge = line.map(([u, v]): [Vec2, Vec2] => {
      const at = map([u, v]),
        d = Math.max(0.15, toParkStreet(at) + 0.12)
      // Straight across the bed to Park Street.
      return [at, [at[0] - d * 0.86, at[1] + d * 0.51]]
    })
    for (let i = 1; i < edge.length; i++)
      lay([edge[i - 1][0], edge[i][0], edge[i][1], edge[i - 1][1]], -0.03, soil)
    // Flags fill the corner between the two footways and the west pier.
    const a = map([1.5, frontV + 0.36]),
      n = [0.4814, 0.8765]
    const [p, q] = edge[0]
    lay(
      [p, q, [202.8, -490.75], [a[0] + 3.85 * n[0], a[1] + 3.85 * n[1]], a, map([1.5, 19.8])],
      -0.0415,
      'pavement:#cbc5b9'
    )
  })
}

/** Boundary, planting and paving in front of the house. */
export function littleTrinityGarden(k: Kit, site: Feature, level: number) {
  const [west, east] = site.points
  const g = (u: number, v: number) => (k.scope === 'building' ? 0 : walkHeight(...inGarden(u, v)) - level)
  k.at(west[0], 0, west[1], yawOf(west, east), () => {
    sideWalls(k)
    railings(k)
    gate(k)
    for (const [u, v] of frontPiers) pier(k, u, v, tops.front, 1.12, g(u, v + 0.45))
    for (const [u, v] of innerPiers) pier(k, u, v, tops.inner, 0.92, g(u, v))
  })
  if (k.scope === 'building') return
  planting(k)
  ground(k)
  laneApron(k, inGarden(1.5, frontV + 0.17), inGarden(12.38, frontV + 0.17))
}
