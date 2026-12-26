import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { homePlans, toWorld } from './homePlan'
import { roadSection } from './roadSection'
import { strip } from './ruralParts'
import { kerbAt, type Edge } from './sturtonEdges'

// Marks on the road, planted beds, bollards and signs of Ross Street, for places/rossStreet.ts,
// rossSouth.ts and rossFork.ts. Their look follows the photographs named there.
export const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8'
const black = 'enamel:#1e2122',
  steel = 'metal:#8d9292',
  board = 'enamel:#f1f2f1'

/** Pears: upright crowns, dark leaves. */
export const pear = {
  limbs: 17,
  sprays: 54,
  size: 0.84,
  tight: 0.95,
  tints: ['#a4b56c', '#8fa65c', '#b7b86f', '#97a155'],
  bark: '#6a5f52',
}

export type Edges = Record<-1 | 1, Edge>
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

/** Paint along one way whose kerbs a place plan gives. Distances are from the start of the way. */
export function marksOn(way: string, edges: Edges) {
  const f = region.roads.find((road) => road.id === way)!
  /** The stretch of each mapped segment between two distances, with its ends as shares of the segment. */
  function pieces(
    from: number,
    to: number,
    draw: (section: ReturnType<typeof roadSection>, a: Vec2, b: Vec2) => void,
    stops: number[] = []
  ) {
    let start = 0
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i),
        end = start + section.d,
        [a, b] = [Math.max(from, start), Math.min(to, end)]
      if (b > a) {
        const cuts = [a, ...stops.filter((s) => s > a && s < b), b]
        cuts.slice(1).forEach((q, j) => {
          const p = cuts[j]
          draw(section, [p, (p - start) / section.d], [q, (q - start) / section.d])
        })
      }
      start = end
    }
  }
  /** A line beside one kerb, `inset` metres into the road from it. */
  function line(
    k: Kit,
    side: -1 | 1,
    from: number,
    to: number,
    inset: number,
    wide: number,
    finish: string,
    y = -0.003
  ) {
    const edge = edges[side]
    pieces(
      from,
      to,
      (section, [p, t], [q, u]) => {
        const at = (out: number): Vec2 => [side * (kerbAt(edge, p) - out), side * (kerbAt(edge, q) - out)]
        strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, t, u)
      },
      edge.map((e) => e[0])
    )
  }
  return {
    line,
    /** A band from kerb to kerb. */
    band(k: Kit, from: number, to: number, finish: string, y: number) {
      pieces(
        from,
        to,
        (section, [p, t], [q, u]) =>
          strip(
            k,
            section,
            [-kerbAt(edges[-1], p) + 0.02, -kerbAt(edges[-1], q) + 0.02],
            [kerbAt(edges[1], p) - 0.02, kerbAt(edges[1], q) - 0.02],
            finish,
            y,
            t,
            u
          ),
        [...edges[-1], ...edges[1]].map((e) => e[0]).sort((a, b) => a - b)
      )
    },
    /** White triangles on the ramp of a raised table. They point from the first distance to the second. */
    teeth(k: Kit, from: number, to: number, places: number[], y = 0.004) {
      pieces(Math.min(from, to), Math.max(from, to), (section, [, t], [, u]) => {
        for (const r of places) {
          const foot: [Vec2, Vec2] = [
            [r - 0.36, r],
            [r + 0.36, r],
          ]
          const [a, b] = from < to ? foot : foot.map(([p, q]): Vec2 => [q, p])
          strip(k, section, a, b, pale, y, t, u)
        }
      })
    },
    double(k: Kit, side: -1 | 1, from: number, to: number) {
      for (const inset of [0.2, 0.33]) line(k, side, from, to, inset, 0.05, yellow)
    },
    /** Broken marks round a bay, `onto` metres of which lie on the pavement. */
    bay(k: Kit, side: -1 | 1, from: number, to: number, onto: number) {
      for (let s = from; s < to - 0.5; s += 2) {
        line(k, side, s, s + 0.95, 2.05 - onto, 0.07, pale)
        const r = kerbAt(edges[side], s) + onto + 0.12
        line(k, side, s + 0.2, s + 0.75, -onto - 0.12, 0.06, pale, pavement(r) + 0.004)
      }
    },
  }
}

/** Place along a way and beside it of a point on the map. */
export function stationOn(way: string, [x, z]: Vec2) {
  let best: { s: number; r: number } | undefined
  let start = 0
  const { points } = region.roads.find((f) => f.id === way)!
  points.slice(1).forEach(([u, v], i) => {
    const [a, b] = points[i],
      d = Math.hypot(u - a, v - b),
      [dx, dz] = [(u - a) / d, (v - b) / d]
    const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz)),
      [ox, oz] = [x - a - dx * t, z - b - dz * t],
      r = Math.hypot(ox, oz) * Math.sign(dx * oz - dz * ox)
    if (!best || Math.abs(r) < Math.abs(best.r)) best = { s: start + t, r }
    start += d
  })
  return best
}
/** Dropped kerbs in front of the drives of the homes on a way, read from the gates of their gardens. */
export function drivesOn(way: string, box: Parameters<typeof homePlans.near>[0]) {
  const dropped: Record<'west' | 'east', Vec2[]> = { west: [], east: [] }
  for (const p of homePlans.near(box)) {
    if (p.way.id !== way) continue
    const front = p.garden?.path?.[0][1]
    if (front === undefined) continue
    for (const [a, b] of p.garden!.gates) {
      if (b - a < 1.9) continue
      const [q, r] = [a, b].map((u) => stationOn(way, toWorld(p.frame, [u, front])))
      if (!q || !r) continue
      dropped[q.r > 0 ? 'east' : 'west'].push([Math.min(q.s, r.s), Math.max(q.s, r.s)])
    }
  }
  return dropped
}

/** Upright boards from one map point to another. */
export function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}

export type Bed = [Vec2, Vec2, Vec2, Vec2]
/**
 * Kerbed bed with low evergreens. The first corner and the last lie on the pavement behind it, so
 * that side has no kerb of its own.
 */
export function plantedBed(k: Kit, corners: Bed, high = 0.52, sides = 3) {
  // The ground faces up when its corners run from the east to the south.
  const turn = corners.reduce((sum, [x, z], i) => {
    const [u, v] = corners[(i + 1) % 4]
    return sum + x * v - z * u
  }, 0)
  terrain(k, () => {
    k.convexGround(turn > 0 ? corners : [...corners].reverse(), 0.115, 'soil:#77604c')
    corners.slice(0, sides).forEach((a, i) => {
      const b = corners[(i + 1) % 4],
        w = length(a, b),
        n = Math.max(1, Math.round(w / 0.9))
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * w) / n, 0.055, 0, w / n - 0.012, 0.19, 0.14, j % 2 ? '#a7a299' : '#9e998f')
      })
    })
  })
  const green = foliage('#5d7a3a'),
    dark = foliage('#46613a')
  const [a, b, c, d] = corners
  const mix = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  // Rows across the bed, from the kerb to the pavement.
  const across = (length(a, b) + length(c, d)) / 2,
    rows = Math.max(1, Math.round((across - 0.3) / 0.75))
  let i = 0
  for (let row = 0; row < rows; row++) {
    const t = (row + 0.5) / rows,
      [p, q] = [mix(a, b, t), mix(d, c, t)],
      long = length(p, q),
      n = Math.max(1, Math.floor((long - 0.3) / 0.8))
    for (let j = 0; j < n; j++) {
      // Out of line, so that they close up as they do in the pictures.
      const shift = (((i * 5) % 7) - 3) * 0.045
      const [x, z] = mix(p, q, (0.15 + ((long - 0.3) * (j + 0.5 + shift)) / n) / long)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(
          k,
          [x, 0.09, z],
          0.88 + ((i * 3) % 4) * 0.07,
          high * (0.82 + ((i * 7) % 5) * 0.11),
          (i * 5) % 7 < 4 ? green : dark,
          {
            size: 0.27,
            cards: 44,
            seed: i * 1.3 + x,
          }
        )
      )
      i++
    }
  }
}

/** Black bollards with a red band under the cap. */
export function bollards(k: Kit, list: Vec2[]) {
  for (const [x, z] of list)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.36, 0, 0.082, 0.1, 0.84, black, 10)
        k.cyl(0, 0.84, 0, 0.084, 0.084, 0.13, '#b8322c', 10)
        k.cyl(0, 0.94, 0, 0.1, 0.1, 0.09, black, 10)
        k.cyl(0, 1, 0, 0.055, 0.095, 0.05, black, 10)
      })
    )
}

export type Sign = { at: Vec2; yaw: number; kind: 'no entry' | 'cycles' | 'width' }
/** A small bicycle of discs and rods in the local XY plane. */
function cycle(k: Kit, x: number, y: number, size: number, ground: string) {
  const ink = '#f3f4f4'
  for (const s of [-1, 1]) {
    k.cyl(x + s * 0.3 * size, y, 0, 0.21 * size, 0.21 * size, 0.004, ink, 16, Math.PI / 2)
    k.cyl(x + s * 0.3 * size, y, 0.003, 0.155 * size, 0.155 * size, 0.004, ground, 16, Math.PI / 2)
  }
  const bar = (a: Vec2, b: Vec2) =>
    k.rod(x + a[0] * size, y + a[1] * size, 0.006, x + b[0] * size, y + b[1] * size, 0.006, 0.02 * size, ink, 4)
  bar([-0.3, 0], [-0.12, 0.3])
  bar([-0.12, 0.3], [0.2, 0.3])
  bar([0.2, 0.3], [-0.02, 0])
  bar([-0.02, 0], [-0.3, 0])
  bar([-0.02, 0], [-0.15, 0.38])
  bar([0.3, 0], [0.17, 0.42])
  bar([0.17, 0.42], [0.05, 0.44])
}
/** Signs on grey posts. Each faces its local +Z. */
export function streetSigns(k: Kit, list: Sign[]) {
  for (const { at, yaw, kind } of list) {
    const [x, z] = at
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        const top = kind === 'width' ? 2.95 : 2.72
        k.cyl(0, top / 2 - 0.05, 0, 0.038, 0.038, top + 0.1, steel, 8)
        if (kind === 'cycles') {
          const blue = 'enamel:#1f5fae'
          k.box(0, 2.4, 0.046, 0.66, 0.46, 0.012, board)
          k.box(0, 2.4, 0.053, 0.62, 0.42, 0.006, blue)
          k.at(0, 0, 0.058, 0, () => {
            k.box(-0.21, 2.36, 0, 0.045, 0.2, 0.004, '#f3f4f4')
            k.tri([-0.29, 2.44, 0.002], [-0.13, 2.44, 0.002], [-0.21, 2.55, 0.002], '#f3f4f4')
            cycle(k, 0.1, 2.43, 0.34, blue)
            k.box(0.1, 2.31, 0, 0.03, 0.07, 0.004, '#f3f4f4')
            k.tri([0.15, 2.28, 0.002], [0.05, 2.28, 0.002], [0.1, 2.215, 0.002], '#f3f4f4')
          })
          return
        }
        // The back of the plate is grey.
        k.cyl(0, 2.62, 0.036, 0.3, 0.3, 0.008, steel, 24, Math.PI / 2)
        k.cyl(0, 2.62, 0.047, 0.3, 0.3, 0.012, '#c0262b', 24, Math.PI / 2)
        if (kind === 'no entry') k.box(0, 2.62, 0.055, 0.46, 0.1, 0.006, '#f3f4f4')
        else {
          k.cyl(0, 2.62, 0.051, 0.235, 0.235, 0.012, '#f3f4f4', 24, Math.PI / 2)
          k.sign(0, 2.62, 0.059, 0.24, 0.12, '6\'-6"', 'transparent', '#1f2022', 0, {
            border: false,
            height: 0.95,
            weight: 700,
            font: 'Arial, sans-serif',
            pixelsPerMetre: 640,
          })
          for (const s of [-1, 1])
            k.tri(
              [s * 0.2, 2.67, 0.058],
              [s * 0.2, 2.57, 0.058],
              [s * 0.145, 2.62, 0.058],
              '#1f2022'
            )
        }
      })
    )
  }
}

/** Contraflow mark on the road, 2.9 m long: a bicycle with an arrow, both read from behind local +Z. */
export function cycleLane(k: Kit, [x, z]: Vec2, yaw: number) {
  const ink = 'marking:#d6d4cb'
  const quad = (points: Vec2[]) => k.convexGround(points, -0.002, ink)
  const bar = ([a, b]: Vec2, [c, d]: Vec2) => {
    const l = Math.hypot(c - a, d - b),
      [u, v] = [(-(d - b) / l) * 0.03, ((c - a) / l) * 0.03]
    quad([
      [a + u, b + v],
      [c + u, d + v],
      [c - u, d - v],
      [a - u, b - v],
    ])
  }
  k.at(x, 0, z, yaw, () => {
    for (const s of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const at = (j: number, r: number): Vec2 => [
          s * 0.36 + r * Math.cos((j * Math.PI) / 6),
          0.9 + 1.25 * r * Math.sin((j * Math.PI) / 6),
        ]
        quad([at(i, 0.27), at(i + 1, 0.27), at(i + 1, 0.21), at(i, 0.21)])
      }
    bar([-0.36, 0.9], [-0.14, 0.42])
    bar([-0.14, 0.42], [0.22, 0.42])
    bar([0.22, 0.42], [0, 0.9])
    bar([0, 0.9], [-0.18, 0.32])
    bar([0.36, 0.9], [0.2, 0.26])
    bar([0.2, 0.26], [0.06, 0.24])
    quad([
      [-0.07, -0.95],
      [-0.07, 0],
      [0.07, 0],
      [0.07, -0.95],
    ])
    quad([
      [0, -1.7],
      [-0.28, -0.95],
      [0.28, -0.95],
    ])
  })
}

/** Low garden wall with a pier at either end and a flat coping, on sloping ground. */
export function pierWall(k: Kit, a: Vec2, b: Vec2, high: number, colour: string) {
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    if (w > 1) {
      k.box(w / 2, high / 2, 0, w - 0.4, high, 0.2, colour)
      k.box(w / 2, high + 0.025, 0, w - 0.4, 0.05, 0.25, 'stone:#a79f92')
    }
    for (const x of w > 1 ? [0.16, w - 0.16] : [w / 2]) {
      const wide = w > 1 ? 0.32 : w
      k.box(x, (high + 0.16) / 2, 0, wide, high + 0.16, 0.32, colour)
      k.box(x, high + 0.19, 0, wide + 0.06, 0.06, 0.38, 'stone:#a79f92')
    }
  })
}
