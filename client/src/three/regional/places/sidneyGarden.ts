import { city, type Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { nearest, occupies } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { raisedFootway } from '../footways'
import { signal } from '../parkStreetGround'
import { eastWall } from '../parkStreetPlan'
import { hedge, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import {
  border,
  cabinet,
  lampPost,
  lawnHedge,
  limitPost,
  overLane,
  signalPost,
  southHedge,
} from './plans/sidneyGarden'

// The setting of Jesus Lane between Park Street and the garden gate of Sidney Sussex College.
// The wall itself, w4273267, belongs to the centre. The houses opposite have files of their own.
//
// Trees over the wall, signals and pavements from the east, 20 September 2023:
// https://www.geograph.org.uk/photo/7602071
// The bend with the signal by the wall, 10 February 2018 and 28 May 2018:
// https://www.geograph.org.uk/photo/5777125 https://www.geograph.org.uk/photo/5936336
// Trees at both ends of the squash court, 29 April 2017:
// https://www.geograph.org.uk/photo/5504233
// Conifers west of it, 24 February 2015: https://www.geograph.org.uk/photo/4360423
// The garden border with its gold and dark evergreens, seen from the lawn, 6 March 2009:
// https://www.geograph.org.uk/photo/1193806
// The lawn, 4 December 2016 and 3 February 2017:
// https://www.geograph.org.uk/photo/5225034 https://www.geograph.org.uk/photo/5275128
//
// Estimates: every size and kind of shrub, the hedges, which the survey shows as low bands
// round the lawn, and the height of the lamp.
type P = [number, number, number]
type Face = { corners: [P, P, P]; uv: [Vec2, Vec2, Vec2] }
const lane = region.roads.find((f) => f.id === 'w53580498')!,
  park = region.roads.find((f) => f.id === 'w3992990')!
const york = 'pavement:#cbc5b9'
const low = -0.036

/** The flags of one length of raised pavement, as the street painter lays them. */
function flagsOf(way: typeof lane, index: number, side: 1 | -1) {
  const faces: Face[] = []
  raisedFootway(way, index, side, roadSection(way, index), {
    tri(a, b, c, finish, uv) {
      if (finish.startsWith('pavement') && uv) faces.push({ corners: [a, b, c], uv: uv as Face['uv'] })
    },
  })
  return faces
}

// The painter measures its courses at the two ends of a length. Where a mitre at the
// junction carries the back edge far past the kerb, the joints then lean by half a slab.
// Lay the same faces again with every corner measured along the street.
function squareFlags(k: Kit, way: typeof lane, index: number, side: 1 | -1, finish: string) {
  const [a, b] = [way.points[index], way.points[index + 1]],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [s, t] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  terrain(k, () => {
    for (const { corners } of flagsOf(way, index, side)) {
      const [p, q, r] = corners.map(([x, y, z]): P => [x, y + 0.005, z])
      const uv = corners.map(([x, , z]): Vec2 => {
        const across = side * ((x - a[0]) * -t + (z - a[1]) * s)
        return [(x - a[0]) * s + (z - a[1]) * t, across - 3.12 - 0.021]
      })
      k.tri(p, q, r, finish, uv)
    }
  })
}

/** Back edge of the raised pavement with its height and courses. */
function backEdge(way: typeof lane, index: number, side: 1 | -1) {
  return flagsOf(way, index, side)
    .filter((_, i) => i % 2 === 0)
    .map(({ corners, uv }) => ({ a: corners[1], b: corners[2], u: uv[1], v: uv[2] }))
}

/** Metres from a point to the face of a garden wall, and the way to it. */
type Reach = (p: Vec2) => { gap: number; to: Vec2 }
const gardenWall = city.walls.find((f) => f.id === 'w4273267')!.points.slice(9, 25)
/** Where the wall turns away from the lane, at the corner of Malcolm Street. */
const wallEnd = 286.4
const towardsWall: Reach = ([x, z]) => {
  let best = Infinity,
    foot: Vec2 = [x, z]
  gardenWall.slice(1).forEach((b, i) => {
    const a = gardenWall[i],
      d = nearest(x, z, a, b)
    if (d >= best) return
    const [u, v] = [b[0] - a[0], b[1] - a[1]],
      t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v)))
    best = d
    foot = [a[0] + t * u, a[1] + t * v]
  })
  const d = Math.sqrt(best) || 1
  return { gap: d - 0.1, to: [(foot[0] - x) / d, (foot[1] - z) / d] }
}

// Only the buildings beside the two streets can stand behind their pavements.
let beside: typeof region.buildings | undefined
function houses() {
  const line = [...lane.points, ...park.points],
    [xs, zs] = [0, 1].map((axis) => line.map((p) => p[axis]))
  const [west, east, north, south] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]
  return region.buildings.filter(
    ({ points }) =>
      points.some(([x]) => x > west - 40) &&
      points.some(([x]) => x < east + 40) &&
      points.some(([, z]) => z > north - 40) &&
      points.some(([, z]) => z < south + 40)
  )
}

/** The same towards the houses, square to one length of the street and no further than a pace. */
function towardsHouses(way: typeof lane, index: number, side: 1 | -1): Reach {
  const [a, b] = [way.points[index], way.points[index + 1]],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    to: Vec2 = [(-side * (b[1] - a[1])) / d, (side * (b[0] - a[0])) / d]
  return ([x, z]) => {
    let gap = 0
    // The garden wall further up Park Street has flags of its own.
    if (way === park && z < eastWall.house[1] + 0.2) return { gap, to }
    beside ??= houses()
    while (gap < fall && !beside.some((f) => occupies(x + to[0] * gap, z + to[1] * gap, f))) gap += 0.05
    return { gap: gap < 0.1 ? 0 : gap, to }
  }
}

// Grass showed between the pavement and the wall. Photographs have flags up to the
// brickwork. They fall to the level of the ground within a pace, like the forecourts opposite.
const bed = -0.003,
  fall = 0.6
/** Flags from the back of the raised pavement across a gap, down to the given level. */
function flagsBehind(k: Kit, way: typeof lane, index: number, side: 1 | -1, reach: Reach, foot: number) {
  for (const { a, b, u, v } of backEdge(way, index, side)) {
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.6))
    const row = Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n,
        x = a[0] + (b[0] - a[0]) * t,
        z = a[2] + (b[2] - a[2]) * t
      const { gap, to } = reach([x, z]),
        wide = x > wallEnd ? 0 : Math.max(0, Math.min(3, gap))
      const at = (d: number, y: number): [P, Vec2] => [
        [x + to[0] * d, y, z + to[1] * d],
        [u[0] + (v[0] - u[0]) * t, u[1] + d],
      ]
      return {
        wide,
        line: [at(-0.03, a[1] + (b[1] - a[1]) * t - 0.004), at(Math.min(fall, wide), foot), at(wide, foot)],
      }
    })
    terrain(k, () => {
      for (let i = 1; i <= n; i++) {
        const [{ wide, line }, next] = [row[i - 1], row[i]]
        if (!wide && !next.wide) continue
        for (const j of [0, 1]) {
          const [p, q, r, s] = [line[j], line[j + 1], next.line[j + 1], next.line[j]]
          for (const f of [
            [p, q, r],
            [p, r, s],
          ]) {
            const [[c, l], [d, m], [e, o]] = f
            const area = (d[0] - c[0]) * (e[2] - c[2]) - (d[2] - c[2]) * (e[0] - c[0])
            if (Math.abs(area) < 1e-4) continue
            if (area > 0) k.tri(c, e, d, york, [l, o, m])
            else k.tri(c, d, e, york, [l, m, o])
          }
        }
      }
    })
  }
}

/** Paving under the ribs of Wesley House, where grass showed in the hollows of its front. */
function underRibs(k: Kit) {
  const [a, b]: Vec2[] = [
      [259.85, -522.92],
      [285.6, -520.79],
    ],
    n = 16
  const at = (i: number, back: number): P => [
    a[0] + ((b[0] - a[0]) * i) / n + back * 0.082,
    low - 0.008,
    a[1] + ((b[1] - a[1]) * i) / n - back,
  ]
  terrain(k, () => {
    for (let i = 0; i < n; i++) {
      k.tri(at(i, -0.1), at(i + 1, -0.1), at(i + 1, 0.45), york)
      k.tri(at(i, -0.1), at(i + 1, 0.45), at(i, 0.45), york)
    }
  })
}

/** Slender black column with a flat lantern, and the boxes on it at first-floor height. */
function lamp(k: Kit) {
  const [x, z] = lampPost.at,
    black = 'enamel:#1b1d1f'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, lampPost.yaw, () => {
      k.cyl(0, 0.7, 0, 0.09, 0.1, 1.7, black, 10)
      k.cyl(0, 5.1, 0, 0.045, 0.07, 7.4, black, 10)
      k.box(0, 8.78, 0.22, 0.07, 0.06, 0.5, black, -0.08)
      k.box(0, 8.82, 0.66, 0.24, 0.08, 0.6, '#3c4042', -0.08)
      k.box(0, 8.77, 0.66, 0.18, 0.02, 0.46, '#e8e4d2', -0.08)
      k.box(0.12, 5.1, 0, 0.14, 0.34, 0.16, '#b9b8ae')
      k.box(0, 5.75, 0.06, 0.16, 0.16, 0.14, '#2a2d2e')
    })
  )
}

/** Black post with the limit of 20 on both sides, then the grey cabinet west of it. */
function limit(k: Kit) {
  const [x, z] = limitPost.at
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, limitPost.yaw, () => {
      k.cyl(0, 1.55, 0, 0.042, 0.042, 3.1, 'enamel:#1b1d1f', 10)
      for (const turn of [0, Math.PI])
        k.at(0, 2.8, 0, turn, () => {
          k.cyl(0, 0, 0.05, 0.225, 0.225, 0.012, '#b3231f', 24, Math.PI / 2)
          k.cyl(0, 0, 0.0535, 0.17, 0.17, 0.012, '#eceae2', 24, Math.PI / 2)
          k.sign(0, 0, 0.062, 0.3, 0.17, '20', 'transparent', '#1f2022', 0, {
            border: false,
            height: 1.05,
            weight: 700,
            font: 'Arial, sans-serif',
            pixelsPerMetre: 720,
          })
        })
    })
  )
  const [u, v] = cabinet.at
  terrain(k, () =>
    k.at(u, 0, v, cabinet.yaw, () => {
      k.box(0, 0.58, 0, 0.72, 1.3, 0.34, 'matte:#c3c2b8')
      k.box(0, 1.24, 0, 0.76, 0.04, 0.38, 'matte:#b3b2a9')
      k.box(0, 0.62, 0.172, 0.012, 1.1, 0.006, '#77776f')
      k.box(0.08, 0.7, 0.175, 0.03, 0.12, 0.01, '#4c4d4b')
    })
  )
}

const gold = '#6d8939',
  dark = '#42602a',
  pale = '#69903f',
  bright = '#5c8a35'

export default {
  *paint(k) {
    // The mitres lean most over the last length of Park Street and the first of the lane.
    squareFlags(k, park, park.points.length - 2, 1, 'flags:#cfc8bb')
    squareFlags(k, park, park.points.length - 2, -1, york)
    squareFlags(k, lane, 0, -1, york)
    squareFlags(k, lane, 0, 1, york)
    yield
    for (let i = 0; i < 6; i++) flagsBehind(k, lane, i, 1, towardsWall, bed)
    yield
    // The flags in front of the houses lie a little lower, just over the ground.
    for (let i = 0; i < 6; i++) flagsBehind(k, lane, i, -1, towardsHouses(lane, i, -1), low)
    flagsBehind(k, park, park.points.length - 2, -1, towardsHouses(park, park.points.length - 2, -1), low)
    underRibs(k)
    yield
    const { at, yaw } = signalPost
    rigid(k, k.ground(...at), () => k.at(at[0], 0.03, at[1], yaw, () => signal(k, 'metal:#8f9698')))
    lamp(k)
    limit(k)
    // Both stand close to the wall, so their crowns are drawn leaf by leaf.
    for (const [i, tree] of overLane.entries()) {
      yield
      broadTree(k, {
        ...tree,
        clear: tree.h * 0.2,
        tints: ['#7f9c5c', '#6f8c4f', '#8aa562', '#5f7c46'],
        bark: '#6b5f51',
        limbs: i ? 18 : 26,
        sprays: i ? 76 : 100,
        size: i ? 0.95 : 1.15,
        stems: 3,
      })
    }
    yield
    hedge(k, lawnHedge, 1.5, 0.9, dark)
    hedge(k, southHedge, 1.3, 0.9, '#55743f')
    yield
    for (const [i, [x, z, size]] of border.entries()) shrub(k, x, z, size, [dark, gold, bright, pale][i % 4])
  },
} satisfies Place
