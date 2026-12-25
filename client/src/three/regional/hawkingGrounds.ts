import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { rigid, terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import type { Side } from './hawkingShell'
import { bedWall, lamps, planted, rampWalls, tables, wallDepth, type Planted } from './hawkingSetting'
import { court, shrub, tree } from './sidgwickPlanting'
import { lay } from './sidgwickPrecinct'

type V = [number, number, number]
const render = 'render:#dedbd1',
  cap = 'portland:#d9cdbf',
  gravel = 'xuGravel:#d9c7a4',
  flags = 'york:#cfc2ab'

/** Rendered wall under a flat stone, level from one post of the plan to the next. */
function lowWall(k: Kit, line: Vec2[], height: number, coping: string) {
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      w = length(a, b)
    const top = Math.max(k.ground(...a), k.ground(...b)) + height
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
      rigid(k, top, () => {
        k.box(0, -height / 2 - 0.2, 0, w + 0.1, height + 0.3, wallDepth - 0.06, render)
        k.box(0, -0.035, 0, w + 0.14, 0.07, wallDepth + 0.04, coping)
      })
    )
  }
}

/** Hanging boughs of cut-out twigs round a dark core without gaps. */
function conifer(k: Kit, { at: [x, z], h, r, girth, kind }: Planted) {
  const next = rng(Math.round(Math.abs(x * 41 + z * 23)))
  const red = kind === 'redwood',
    tints = red ? ['#8b9c6e', '#9cad7e', '#788a5f', '#aab786'] : ['#7a9a8c', '#8ba99b', '#6a8c7e', '#9ab2a4'],
    bark = red ? 'matte:#6b4a3c' : 'matte:#6a5b4e',
    low = red ? 0.9 : 0.8
  // Boughs form uneven storeys, so the outline is never a plain cone.
  const reach = (t: number) => r * (red ? Math.min(1, 0.74 + t * 2) * (1 - t) ** 0.72 : (1 - t) ** 0.85) + 0.12
  const uneven = (t: number, a: number) =>
    1 + 0.13 * Math.sin(t * h * 1.9 + 2.1 * Math.sin(a)) + 0.09 * Math.sin(3 * a + t * 17)
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, h * 0.2, z, girth * 0.62, girth, h * 0.42, bark, 10)
    k.cyl(x, 0.25, z, girth, girth * 1.18, 0.8, bark, 10)
    const tiers = 6
    for (let i = 0; i < tiers; i++) {
      const [y, g] = [i, i + 1].map((j) => low + 0.9 + (h - low - 1.1) * (j / tiers))
      const at = (y: number) => Math.max(0.02, reach((y - low) / (h - low)) * (0.5 - (0.24 * y) / h))
      k.cyl(x, (y + g) / 2, z, at(g), at(y), g - y, 'foliage:#86a06f', 9)
    }
    // Close the core underneath with a shallow cone.
    k.cyl(x, low + 0.7, z, reach(0.03) * 0.5, girth, 0.45, 'foliage:#37482f', 9)
    const n = Math.round(h * r * (red ? 13 : 14))
    for (let i = 0; i < n; i++) {
      const t = 1 - (1 - (i + next()) / n) ** 0.66,
        a = i * 2.39996 + next(0.8),
        q = reach(t) * uneven(t, a) * (0.56 + 0.44 * Math.sqrt(next())),
        l = (red ? 1.25 : 1.05) * (0.7 + next(0.6)) * (1 - 0.35 * t)
      const c = Math.cos(a),
        s = Math.sin(a),
        turn = (next() - 0.5) * 1.3,
        y = low + (h - low) * t + 0.15
      // Lower boughs hang, higher ones rise. The leader points upwards.
      const drop = t > 0.93 ? 1 : -0.62 + 0.75 * t + next(0.4)
      const in1 = Math.max(0.05, q - l * 0.62)
      const root: V = [x + in1 * c, y, z + in1 * s]
      const tip: V = [root[0] + l * Math.cos(a + turn), y + l * drop, root[2] + l * Math.sin(a + turn)]
      const w = l * 0.38,
        tilt = (next() - 0.5) * 1.5
      const half: V = [-Math.sin(a + turn) * w, tilt * w, Math.cos(a + turn) * w]
      const corner = (p: V, m: number): V => [p[0] + half[0] * m, p[1] + half[1] * m, p[2] + half[2] * m]
      const tint = 'xuLeaves:' + tints[Math.floor(next(tints.length))]
      const [p, b, d, e] = [corner(root, -0.66), corner(root, 1.34), corner(tip, 1.34), corner(tip, -0.66)]
      k.tri(p, b, d, tint, [
        [0, 0],
        [1, 0],
        [1, 1],
      ])
      k.tri(p, d, e, tint, [
        [0, 0],
        [1, 1],
        [0, 1],
      ])
    }
  })
}

function plant(k: Kit, p: Planted) {
  if (p.kind === 'redwood' || p.kind === 'fir') return conifer(k, p)
  const birch = p.kind === 'birch'
  tree(k, ...p.at, {
    ...court,
    height: p.h,
    clear: birch ? 1.7 : Math.min(2.4, p.h * 0.32),
    radius: p.r,
    leaves: Math.round(p.h * p.r * (birch ? 34 : 22)),
    size: birch ? 0.3 : 0.62,
    girth: p.girth,
    bark: birch ? 'matte:#d9d6cb' : court.bark,
    tints: birch ? ['#cfdc92', '#dbe3a2', '#bccc80'] : court.tints,
  })
}

/** Round post with a flat dish on two splayed arms, 15 July 2019. */
function lamp(k: Kit, x: number, z: number) {
  const grey = 'metal:#8f979b',
    dark = 'metal:#4b5357'
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 1.62, z, 0.055, 0.075, 3.4, grey, 12)
    k.cyl(x, 0.5, z, 0.085, 0.085, 1.1, grey, 12)
    for (const s of [-1, 1]) k.rod(x, 3.28, z, x + s * 0.27, 3.86, z + s * 0.1, 0.02, dark, 6)
    k.cyl(x, 3.9, z, 0.33, 0.29, 0.08, dark, 20)
    k.cyl(x, 3.96, z, 0.2, 0.33, 0.05, dark, 20)
    k.cyl(x, 3.85, z, 0.24, 0.24, 0.03, '#e9ecea', 20)
  })
}

/** Loose stems with coloured heads between the shrubs of the raised bed. */
function flowers(k: Kit) {
  const r = rng(150719)
  const kinds: [string, number, number][] = [
    ['#7467b5', 0.017, 0.2],
    ['#8a7fc4', 0.015, 0.17],
    ['#efe7b2', 0.035, 0.03],
    ['#e2b13c', 0.03, 0.03],
    ['#d9785f', 0.042, 0.04],
  ]
  terrain(k, () => {
    for (let i = 1; i < bedWall.length; i++) {
      const [a, b] = [bedWall[i - 1], bedWall[i]],
        n = Math.round(length(a, b) * 8)
      for (let j = 0; j < n; j++) {
        const t = (j + r()) / n,
          [tint, thick, long] = kinds[Math.min(4, Math.floor(r(1.35) * r(1.35) * 5))]
        const x = a[0] + (b[0] - a[0]) * t - 0.32 - r(0.75),
          z = a[1] + (b[1] - a[1]) * t + r(0.2),
          h = 0.62 + r(0.42),
          lean = r(0.2) - 0.1
        k.rod(x, 0, z, x + lean, h, z + 0.04, 0.006, '#5f7a45', 3)
        k.rod(x + lean, h - 0.02, z + 0.04, x + lean * 1.2, h + long, z + 0.05, thick, tint, 5)
      }
    }
  })
}

/** Slatted teak table with chairs on two sides. */
function table(k: Kit, x: number, z: number, yaw: number) {
  const teak = 'matte:#a5917b',
    worn = 'matte:#b8a48d'
  k.at(x, 0, z, yaw, () =>
    rigid(k, k.ground(0, 0), () => {
      for (let i = 0; i < 6; i++) k.box(0, 0.73, (i - 2.5) * 0.15, 1.5, 0.035, 0.138, i % 2 ? teak : worn)
      for (const s of [-1, 1])
        for (const t of [-1, 1]) k.box(s * 0.66, 0.35, t * 0.36, 0.075, 0.74, 0.075, teak)
      for (const s of [-1, 1])
        for (const u of [-0.37, 0.37])
          k.at(u, 0, s * 0.78, s > 0 ? 0 : Math.PI, () => {
            k.box(0, 0.42, 0, 0.5, 0.04, 0.45, worn)
            for (const v of [-0.23, 0.23]) {
              k.box(v, 0.44, 0.21, 0.045, 0.92, 0.045, teak)
              k.box(v, 0.3, -0.2, 0.045, 0.64, 0.045, teak)
              k.box(v, 0.63, 0, 0.05, 0.03, 0.46, teak)
            }
            for (let i = 0; i < 5; i++) k.box((i - 2) * 0.085, 0.67, 0.21, 0.05, 0.42, 0.02, worn)
            k.box(0, 0.9, 0.21, 0.5, 0.07, 0.035, teak)
          })
    })
  )
}

/** Gravel over a mapped path, with a timber edge on both sides. */
function gravelPath(k: Kit, points: Vec2[], wide: number) {
  const sides = points.map((p, i): [Vec2, Vec2] => {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)],
      d = length(a, b),
      u = ((b[1] - a[1]) / d) * (wide / 2),
      v = ((a[0] - b[0]) / d) * (wide / 2)
    return [
      [p[0] - u, p[1] - v],
      [p[0] + u, p[1] + v],
    ]
  })
  terrain(k, () => {
    for (let i = 1; i < sides.length; i++) {
      const [a, b] = sides[i - 1],
        [c, d] = sides[i]
      lay(k, { y: -0.012, finish: gravel, ring: [a, c, d, b] })
    }
  })
}

const smooth = (line: Vec2[], n: number): Vec2[] => {
  // Round the mapped corners twice, keeping both ends.
  for (let r = 0; r < n; r++)
    line = [
      line[0],
      ...line.slice(1).flatMap((b, i): Vec2[] => {
        const a = line[i]
        return [
          [a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25],
          [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75],
        ]
      }),
      line[line.length - 1],
    ]
  return line
}

/** Paths, terrace, beds and trees between West Road and the Faculty of Law. */
export function hawkingGrounds(k: Kit, west: Side, east: Side) {
  const way = (id: string) => region.roads.find((f) => f.id === id)!.points
  gravelPath(k, smooth(way('w137040696'), 2), 1.9)
  gravelPath(k, way('w137040707'), 2.4)
  // From the east path to the door below the bay and to both stairs.
  const e = (s: number, out = 0) => east.at(east.length - s, out)
  for (const [from, to, near] of [
    [29.2, 35.4, [-508.1, 173.2]],
    [14.2, 17, [-510.4, 159.2]],
    [52.1, 54.5, [-502.8, 194.2]],
  ] as [number, number, Vec2][]) {
    const a = e(from, 0.02),
      b = e(to, 0.02),
      mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      d = length(mid, near),
      // Keep the two ends of the strip in the order of the wall.
      side = (b[0] - a[0]) * (near[1] - mid[1]) + (b[1] - a[1]) * (mid[0] - near[0]) > 0 ? 1.1 : -1.1,
      u = ((near[1] - mid[1]) / d) * side,
      v = ((mid[0] - near[0]) / d) * side
    terrain(k, () =>
      lay(k, {
        y: -0.01,
        finish: gravel,
        ring: [a, b, [near[0] + u, near[1] + v], [near[0] - u, near[1] - v]],
      })
    )
  }
  // A strip of cobbles keeps the soil off the stone.
  const strip = (side: Side, from: number, to: number) => {
    const line = side.corners.filter(({ s }) => s >= from && s <= to)
    terrain(k, () => {
      for (let i = 1; i < line.length; i++) {
        const a = line[i - 1].s,
          b = line[i].s
        lay(k, {
          y: -0.012,
          finish: 'xuGravel:#c9c2b4',
          ring: [side.at(a), side.at(a, 0.45), side.at(b, 0.45), side.at(b)],
        })
      }
    })
  }
  // Concrete apron between the drive and the shutter of the car park.
  terrain(k, () =>
    lay(k, {
      y: -0.008,
      finish: 'york:#b9b4aa',
      ring: [west.at(17.7), west.at(17.9, 1.7), west.at(21.9, 1.7), west.at(22.1)],
    })
  )
  strip(west, 0, 17.4)
  strip(west, 22.4, 44)
  strip(east, 0, east.length)

  // Terrace of the Cavonius Centre behind its low wall.
  const terraceRing: Vec2[] = [
    ...west.corners.filter(({ s }) => s > 45.2).map(({ p }) => p),
    [-520.6, 203.9],
    ...bedWall.slice().reverse(),
  ]
  terrain(k, () => lay(k, { y: -0.01, finish: flags, ring: terraceRing }))
  for (const t of tables) table(k, ...t)
  lowWall(k, bedWall, 0.58, cap)
  for (const w of rampWalls) lowWall(k, w, 0.92, 'portland:#e9e6e4')
  const r = rng(26378100)
  for (let i = 1; i < bedWall.length; i++) {
    const [a, b] = [bedWall[i - 1], bedWall[i]],
      n = Math.round(length(a, b) / 0.95)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      shrub(
        k,
        a[0] + (b[0] - a[0]) * t - 0.95 - r(0.35),
        a[1] + (b[1] - a[1]) * t + 0.1,
        1 + r(0.4),
        0.8 + r(0.35),
        i * 9 + j
      )
    }
  }
  // Low evergreens by the north-east corner and along the north end.
  for (const [x, z, h] of [
    [-515.6, 144.8, 0.7],
    [-516.3, 146.6, 0.6],
    [-515.9, 143.1, 0.75],
    [-519.6, 141.7, 0.7],
    [-521.4, 141.3, 0.6],
    [-524.8, 140.9, 1.4],
    [-527.4, 140.5, 1.7],
    [-529.6, 140.7, 1.3],
    [-512.7, 155.8, 0.6],
    [-513.4, 164.3, 0.7],
    [-512.3, 166, 0.6],
    [-504.1, 178.5, 0.9],
    [-503.9, 184.6, 0.8],
  ])
    shrub(k, x, z, h * 1.25, h)
  for (const p of planted) plant(k, p)
  for (const p of lamps) lamp(k, ...p)
  flowers(k)

  // Board seen on 4 January 2007. Only its first line can be read there.
  const [x, z] = e(28.4, 1.5),
    [u, v] = e(28.4, 2.5)
  k.at(x, 0, z, Math.atan2(u - x, v - z) + 1.0, () =>
    rigid(k, k.ground(0, 0), () => {
      for (const s of [-1, 1]) k.box(s * 0.56, 0.55, 0, 0.05, 1.3, 0.05, 'metal:#6f7678')
      k.box(0, 0.86, 0.005, 1.06, 0.66, 0.03, 'enamel:#17191b')
      k.sign(0, 1.03, 0.024, 0.98, 0.17, '◄ Main Entrance', '#17191b', '#e9ebea', 0, {
        font: 'Georgia,serif',
        weight: 400,
        height: 0.74,
        border: false,
        pixelsPerMetre: 420,
      })
    })
  )
}
