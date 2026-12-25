import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import {
  along,
  band,
  boards,
  casement,
  clip,
  cream,
  dressing,
  face,
  fascia,
  flat,
  glass,
  gutter,
  hardwood,
  hips,
  lantern,
  lead,
  masonry,
  offset,
  opening,
  panel,
  point,
  porthole,
  slates,
  slot,
  stone,
  sweep,
} from '../regional/fisherParts'
import {
  cloisterWall,
  datum,
  frame,
  lodge,
  pairs,
  passage,
  pierCentre,
  pierHalf,
  piers,
  posts,
  toMap,
} from '../regional/fisherPlan'
import type { BuildingDetail } from './types'

// Fisher Building of St John’s College, by Saunders Boston, completed 1987. Two
// tiers of low slate roof over a cloister towards the lawn, and white towers
// above Bin Brook.
// Architect, date, cloister, entrance and brook side, photographed 2017:
// https://manchesterhistory.net/architecture/1980/fisherbuilding.html
// Lawn front, 2000: https://www.cambridge2000.com/cambridge2000/html/0007/P7281902.html
// West side, 15 and 16 September 2018, David Smith: https://www.geograph.org.uk/photo/5970125
// and https://www.geograph.org.uk/photo/5972183
// Roofs and levels follow the Environment Agency 1 m surface. The walls to the
// north-west, the north tower and everything towards the Cripps Building were
// not photographed. Their windows are estimates, as are all sizes read from pictures.
const roach = 'portland:#c9cbc9'
const eave = 14.42, // Upper roof over the hall
  over = 0.5,
  sill = 12.68, // Top of the stone below the clerestory
  high = 12.76, // Lower roofs meet the clerestory
  low = 10.45, // Cloister eaves
  soffit = 10.05,
  tower = 17,
  lobby = 16.2

/** Stepped hardwood boards below the slates, with a dark gutter on top. */
function eaves(k: Kit, line: Vec2[], y: number, out: number, closed = false, depth = 0.4) {
  const n = 4,
    step = depth / n
  sweep(
    k,
    line,
    y,
    [
      [out - 0.06, 0.05],
      [out + 0.05, 0.05],
      [out + 0.05, -0.05],
      [out, -0.05],
    ],
    gutter,
    closed
  )
  const section: Vec2[] = [[out, -0.05]]
  for (let i = 1; i <= n; i++) {
    const at = out - (i - 1) * 0.045
    section.push([at, -step * i], [at - 0.045, -step * i])
  }
  sweep(k, line, y, section, fascia, closed)
  sweep(
    k,
    line,
    y - depth,
    [
      [out - n * 0.045, 0],
      [0, 0],
    ],
    boards,
    closed
  )
}
const string = (k: Kit, line: Vec2[], y: number, closed = false) =>
  sweep(
    k,
    line,
    y,
    [
      [-0.12, 0.17],
      [0.07, 0.15],
      [0.07, 0.02],
      [0, -0.03],
    ],
    dressing,
    closed
  )
const coping = (k: Kit, ring: Vec2[], y: number) =>
  sweep(
    k,
    ring,
    y,
    [
      [-0.28, -0.3],
      [-0.28, 0],
      [0.05, 0],
      [0.05, -0.12],
      [0, -0.12],
    ],
    dressing,
    true
  )

function paint(k: Kit, site: Feature) {
  const level = foundationLevel(site)
  const street = k.scope === 'district'
  /** Foot of a wall below the ground outside it. */
  const foot = (a: Vec2, b: Vec2) =>
    datum + level + (street ? wallProfile(toMap(a), toMap(b), level, -0.12).base : -0.12)
  const ground = (p: Vec2) => datum + (street ? terrainHeight(...toMap(p)) : level)
  const plain = (a: Vec2, b: Vec2, from: number | undefined, to: number, tint = stone) =>
    along(k, a, b, (w) => masonry(k, w, from ?? foot(a, b), to, tint))
  const pipe = (p: Vec2, a: Vec2, b: Vec2, from: number, to: number) =>
    along(k, a, b, (w) => {
      const x = (p === a ? -1 : 1) * (w / 2 - 0.1)
      k.box(x, (from + to) / 2, 0.055, 0.1, to - from, 0.09, gutter)
      k.box(x, to - 0.12, 0.08, 0.2, 0.24, 0.16, gutter)
      k.box(x - Math.sign(x) * 0.16, (from + to) / 2, 0.02, 0.1, to - from, 0.06, dressing)
    })

  // The hall, which looks south, and the long range behind the cloister.
  const south: Vec2[] = [
      [25.2, -1.8],
      [22.71, -4.38],
      [15.24, -4.59],
      [15.38, -8.6],
    ],
    mid: Vec2 = [18.98, -4.485],
    letters: Vec2 = [6.85, -4.674],
    entry: Vec2[] = [
      [8.12, -8.65],
      [8.02, -5.6],
      [3.85, -2.3],
      [1.61, -2.3],
    ],
    rest: Vec2[] = [
      [0.87, -1.2],
      [3.7, -1.2],
      [3.7, 1.8],
      [6.25, 5.2],
      [6.25, 18.7],
      [22, 18.7],
      [22, 5.2],
      [25.2, 1.8],
      [25.2, 1.45],
    ]
  for (const [a, b] of [
    [south[0], south[1]],
    [south[1], mid],
    [mid, south[2]],
  ])
    along(k, a, b, (w) => {
      const o = opening(0, 1.9, 8.25, 10.5, 0.2)
      masonry(k, w, foot(a, b), sill, stone, [o])
      casement(k, o)
    })
  pipe(south[1], south[0], south[1], ground([22.9, -4.8]), 13.9)
  pipe(mid, south[1], mid, ground([19, -5]), 13.9)
  pipe(south[2], mid, south[2], ground([15.6, -5]), 13.9)
  // Link to New Court. The college path runs through below it.
  for (const [a, b] of [
    [south[2], south[3]],
    [entry[0], entry[1]],
  ])
    along(k, a, b, (w) => {
      const len = Math.abs(b[1] - a[1])
      const x = (v: number) => (Math.abs(v - a[1]) / len - 0.5) * w
      const [l, r] = [x(passage.south), x(passage.north)].sort((p, q) => p - q)
      const base = foot(a, b)
      masonry(k, w, base, sill, stone, [opening((l + r) / 2, r - l, base, soffit + 0.05, 0.3)], '#d9d4c6')
    })
  flat(
    k,
    [
      [passage.east, passage.south],
      [passage.west, passage.south],
      [passage.west, passage.north],
      [passage.east, passage.north],
    ],
    soffit + 0.05,
    boards,
    -1
  )
  plain([passage.west, passage.north], [passage.east, passage.north], undefined, soffit + 0.05)
  pipe(entry[1], entry[0], entry[1], ground([7.6, -6]), 13.9)
  // The canted wall over the entrance comes to the ground on its left.
  plain(entry[1], letters, undefined, sill)
  plain(letters, entry[2], soffit, sill)
  plain(entry[2], entry[3], soffit, sill)
  for (const [i, y] of [10.4, 11.4, 11.6].entries()) plain(rest[i], rest[i + 1], y, sill)
  plain(rest[6], rest[7], 11.4, sill)
  plain(rest[7], [25.2, 1.45], 11.2, sill)
  for (const line of [south, entry, rest]) string(k, line, sill)
  const lit = (a: Vec2, b: Vec2, lights: number, side?: number) =>
    along(k, a, b, (w) => band(k, w, sill + 0.17, eave - 0.38, lights, side))
  lit(south[0], south[1], 4)
  lit(south[1], mid, 4)
  lit(mid, south[2], 4)
  lit(south[2], south[3], 5)
  lit(entry[0], entry[1], 4)
  lit(entry[1], entry[2], 5, 0.62)
  lit(entry[2], entry[3], 4, 0.06)
  lit(rest[0], rest[1], 4, 0.06)
  lit(rest[1], rest[2], 4)
  lit(rest[2], rest[3], 5)
  lit(rest[3], rest[4], 21, 0.4)
  lit(rest[4], rest[5], 20, 0.6)
  lit(rest[5], rest[6], 21, 0.4)
  lit(rest[6], rest[7], 5)
  for (const line of [south, entry, rest]) eaves(k, line, eave, over)

  // Upper slates. The hall is a long octagon under the ridge of the range.
  const s = offset(south, over),
    e = offset(entry, over)
  const south0 = (u: number) => s[1][1] + ((s[2][1] - s[1][1]) * (u - s[1][0])) / (s[2][0] - s[1][0])
  const canted = (u: number) => e[1][1] + ((e[2][1] - e[1][1]) * (u - e[1][0])) / (e[2][0] - e[1][0])
  const nose = 3.7 - over
  let cut = 6.4
  for (let i = 0; i < 4; i++) cut += (south0(cut) - canted(cut)) / ((e[2][1] - e[1][1]) / (e[2][0] - e[1][0]))
  const back = offset(rest, over)
  hips(
    k,
    [
      [25.7, 2],
      [25.7, s[0][1] - 0.2],
      s[1],
      [cut, south0(cut)],
      [nose, canted(nose)],
      back[2],
      [back[3][0] - 0.1, 5.15],
      [22.4, 5.15],
    ],
    eave,
    [0.36, 0.37, 0.37, 0.36, 0.36, 0.36, 0.37, 0.36]
  )
  hips(
    k,
    [
      [22.5, s[1][1]],
      [cut, south0(cut)],
      [5.75, canted(5.75)],
      [5.75, 19.2],
      [22.5, 19.2],
    ],
    eave,
    [0.37, 0.36, 0.33, 0.37, 0.33]
  )
  const [left, right] = [e[1][0], 15.86]
  hips(
    k,
    [
      [right, -1],
      [right, -8.68],
      [left, -8.68],
      [left, -1],
    ],
    eave,
    [0.32, 0, 0.32, 0]
  )
  // Valley between the canted eaves and the link.
  const [turn, start]: [Vec2, Vec2] = [e[1], [cut, south0(cut)]]
  const [n, m]: [Vec2, Vec2] = [
    [turn[0], start[1] + 0.8],
    [turn[0] + (0.8 * 0.37) / 0.32, start[1] + 0.8],
  ]
  const rise = eave + 0.8 * 0.37
  face(k, [point(turn, eave), point(start, eave), point(n, rise)], [0, 1, 0], slates)
  face(k, [point(turn, eave), point(n, rise), point(m, rise)], [0, 1, 0], slates)
  // Flat roof of the short bridge between the hall and the round-windowed octagon.
  flat(
    k,
    [
      [0.7, -2.8],
      [0.7, -0.7],
      [4, -0.7],
      [4, -2.8],
    ],
    eave + 0.02,
    lead
  )
  lantern(k, [14, 0.1], [15.9, 18, 18.4], [1.95, 1.5], 8, 'metal:#62676a')
  lantern(k, [14.1, 13.3], [16.2, 17.55, 18.15], [1.4, 1.36])
  lantern(k, [9.5, 3.4], [14.9, 16.15, 16.6], [0.82, 0.78])
  // Louvred gablet on the east slope.
  const vent = 5
  for (const side of [-1, 1])
    face(
      k,
      [
        point([vent - 0.12, 0.1 + side * 1.05], 15),
        point([vent - 0.12, 0.1], 15.78),
        point([7.1, 0.1], 15.78),
        point([5.1, 0.1 + side * 1.05], 15),
      ],
      [0, 1, 0],
      slates
    )
  along(k, [vent, -0.85], [vent, 1.05], () => {
    k.tri([-0.95, 15.02, 0], [0.95, 15.02, 0], [0, 15.72, 0], '#a7a69c')
    for (let i = 0; i < 5; i++) panel(k, 0, 15.1 + i * 0.1, 0.01, 1.6 * (0.9 - i * 0.17), 0.035, '#6f6e66')
  })

  // Lower slates all round. They run on below the walls that they meet.
  const pitch = (high - low) / 6.7
  const east = (p: Vec2) => low + pitch * (p[0] + 0.45),
    north = (p: Vec2) => high - pitch * (p[1] - 18.7),
    west = (p: Vec2) => high - 0.365 * (p[0] - 22)
  const lay = (ring: Vec2[], h: (p: Vec2) => number) =>
    face(
      k,
      ring.map((p) => point(p, h(p))),
      [0, 1, 0],
      slates
    )
  lay(
    [
      [-0.45, -1.2],
      [-0.45, 28.7],
      [4.3, 28.7],
      [4.3, -1.2],
    ],
    east
  )
  const hip: Vec2 = [4.3, 20.65]
  lay([[4.3, -1.2], hip, [6.25, 18.7], [6.25, -1.2]], east)
  const bankLine = (p: Vec2) => (p[0] - 22.47) * 8.12 + (p[1] - 22.15) * 9.12
  const nw: Vec2 = [23.99, 20.69]
  for (const [a, b, v] of [
    [4.3, 7.51, 22.04],
    [7.51, 12.18, 21],
    [12.18, 24, 22.1],
  ]) {
    const ring: Vec2[] = [
      [b, v],
      [a, v],
      [a, 18.7],
      [b, 18.7],
    ]
    // The three lines are the two hips and the wall over the brook.
    let part = clip(ring, (p) => 24.95 - p[0] - p[1])
    part = clip(part, (p) => p[0] - p[1] - 3.3)
    part = clip(part, bankLine)
    lay(part, north)
  }
  lay([[31.9, 14], [31.9, 5.6], [22, 1.6], [22, 18.7], nw], west)
  // They run on into the corner between the hall and the second tower.
  lay(
    [
      [26.7, 1.45],
      [22, 1.45],
      [22, 1.6],
      [26.7, 3.55],
    ],
    west
  )
  for (const [a, b] of [
    [hip, [6.25, 18.7]],
    [nw, [22, 18.7]],
  ] as Vec2[][])
    k.rod(...point(a, north(a) + 0.01), ...point(b, high + 0.01), 0.05, lead, 5)
  // Lead where the slates meet the clerestory.
  sweep(
    k,
    rest.slice(2, 8),
    0,
    [
      [0.02, high + 0.12],
      [0.16, high - 0.02],
    ],
    lead
  )

  cloister(k, east)
  entrance(k, ground, letters)
  lodgeWalls(k, foot, ground)

  // Walls over the brook and towards the Cripps Building.
  const [a, b, c]: Vec2[] = [
    [22.47, 22.05],
    [31.59, 14],
    [31.49, 6.5],
  ]
  along(k, a, b, (w) => {
    const holes = [-0.6, 2, 4.6].map((x) => opening(x, 1.3, 7.7, 8.75, 0.18))
    masonry(k, w, foot(a, b), 9, stone, holes)
    for (const o of holes) casement(k, o)
  })
  face(
    k,
    [point(b, 9), point(a, 9), point(a, north(a)), point(nw, north(nw)), point(b, west(b))],
    [-0.4, 0, -0.6],
    stone
  )
  along(k, b, c, (w) => {
    const holes = [-2.4, 0, 2.4].map((x) => opening(x, 1.3, 7.7, 8.75, 0.18))
    masonry(k, w, foot(b, c), west(b), stone, holes)
    for (const o of holes) casement(k, o)
  })
  eaves(k, [[31.62, 14.05], c], 9.33, 0.3, false, 0.32)
  const quiet: Vec2[] = [[5.15, 21.96], [7.51, 21.96], [7.54, 20.84], [12.22, 21], [12.18, 22.03], a]
  quiet.slice(1).forEach((q, i) => {
    const p = quiet[i],
      y = Math.min(north(p), north(q)) - 0.05
    plain(p, q, undefined, y)
    face(
      k,
      [point(p, y), point(q, y), point(q, north(q) + 0.02), point(p, north(p) + 0.02)],
      [p[1] - q[1], 0, p[0] - q[0]],
      stone
    )
  })

  towers(k, foot, ground)
  octagon(k, foot)
}

function cloister(k: Kit, roof: (p: Vec2) => number) {
  // Rough-faced wall, turning towards the lawn once in each bay.
  const street = k.scope === 'district'
  const floor = (p: Vec2) => (street ? terrainHeight(...toMap(p)) : 1) + datum
  const wall = cloisterWall.slice(4)
  for (let i = 1; i < wall.length; i++) {
    const [a, b] = [wall[i - 1], wall[i]],
      base = Math.min(floor(a), floor(b)) - 0.15
    along(k, a, b, (w) => {
      const y = (floor(a) + floor(b)) / 2
      const facet = i % 3 === 2 && i < 10
      const o = opening(-0.15, 0.78, y + 0.92, y + 2.05, 0.1)
      masonry(k, w, base, soffit, roach, facet ? [o] : [])
      if (facet) {
        casement(k, o, 1, { margin: false })
        k.tri([0.14, o.sill, 0.012], [0.21, o.sill, 0.012], [0.21, y + 0.42, 0.004], '#6d675b')
      }
      // Seat of hardwood boards on steel brackets.
      if (!facet && w > 1.5) {
        const long = Math.min(3.3, w - 0.35)
        for (let j = 0; j < 4; j++) k.box(0, y + 0.44, 0.13 + j * 0.1, long, 0.035, 0.085, hardwood)
        for (const h of [0.66, 0.77]) k.box(0, y + h, 0.075, long, 0.09, 0.035, hardwood, -0.15)
        for (let j = 0; j < 3; j++) k.box((j - 1) * long * 0.42, y + 0.36, 0.22, 0.05, 0.13, 0.42, gutter)
      }
    })
  }
  // Boarded ceiling. The gaps between the boards run at 45 degrees like the piers.
  const ring: Vec2[] = [
    [-0.28, -2.4],
    [-0.28, 28.6],
    [4.3, 28.6],
    [4.3, 22.1],
    [5.2, 22.1],
    [5.2, -2.4],
  ]
  flat(k, ring, soffit, boards, -1)
  for (let t = -7.4; t < 28.5; t += 0.24) {
    const [from, to] = [Math.max(-0.28, -2.4 - t - 0.28), Math.min(t + 5.2 > 22.1 ? 4.3 : 5.2, 28.6 - t)]
    if (to - from < 0.1) continue
    const at = (u: number, side: number) => point([u, t + u + side], soffit - 0.006)
    face(k, [at(from, 0), at(to, 0), at(to, 0.03), at(from, 0.03)], [0, -1, 0], '#3a261d')
  }
  // Deep boarded beams between the wall and each pair of piers.
  for (const v of pairs) {
    along(k, [4.4, v + 0.45], [1.75, v + 0.2], (w) => k.box(0, soffit - 0.12, -0.2, w, 0.24, 0.42, boards))
    // Daylight from the shaft above the piers.
    const d = 0.62
    flat(
      k,
      [
        [pierCentre - d, v],
        [pierCentre, v + d],
        [pierCentre + d, v],
        [pierCentre, v - d],
      ],
      soffit - 0.02,
      '#f4f1e6',
      -1
    )
  }
  eaves(
    k,
    [
      [0, -0.55],
      [0, 28.7],
    ],
    low,
    0.45,
    false,
    0.4
  )
  // The north end closes with boards against the Cripps Building.
  face(
    k,
    [
      point([-0.45, 28.7], soffit),
      point([4.3, 28.7], soffit),
      point([4.3, 28.7], roof([4.3, 0])),
      point([-0.45, 28.7], low),
    ],
    [0, 0, -1],
    fascia
  )
  const side = roof([4.3, 0])
  face(
    k,
    [point([4.3, 28.7], soffit), point([4.3, 22], soffit), point([4.3, 22], side), point([4.3, 28.7], side)],
    [-1, 0, 0],
    fascia
  )
  const solid = (q: Vec2[], top: number, tint: string) =>
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      const flip = (q[1][0] - q[0][0]) * (q[2][1] - q[1][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[1][0]) > 0
      const [p, r] = flip ? [b, a] : [a, b]
      along(k, p, r, (w) => {
        const base = Math.min(floor(p), floor(r)) - 0.15
        panel(k, 0, (base + top) / 2, 0, w, top - base, tint)
        // Beds of the large blocks.
        for (let y = floor(p) + 0.45; y < top - 0.1; y += 0.45) panel(k, 0, y, 0.003, w, 0.012, '#aaa292')
      })
    })
  for (const v of pairs) {
    for (const q of piers(v)) solid(q, soffit, stone)
    // Hopper and rainwater pipe in the gap on the corner.
    const base = floor([0, v])
    k.box(-(pierCentre - 0.78), (base + low - 0.5) / 2, -v, 0.09, low - 0.5 - base, 0.09, gutter)
    k.box(-(pierCentre - 0.86), low - 0.62, -v, 0.3, 0.26, 0.3, 'metal:#7f8587', 0, Math.PI / 4)
    skylight(k, [pierCentre, v], pierHalf, roof([-0.1, 0]) - 0.1, 11.75)
  }
  for (const q of posts) solid(q, soffit, stone)
  // One of the same roof lights shows in the survey on the slope over the brook.
  skylight(k, [29, 12.3], 1, 9.7, 11.85)
}

/** White square box on its corner with a glazed pyramid. */
function skylight(k: Kit, [u, v]: Vec2, r: number, from: number, to: number) {
  const ring: Vec2[] = [
    [u, v - r],
    [u - r, v],
    [u, v + r],
    [u + r, v],
  ]
  ring.forEach((a, i) =>
    along(k, a, ring[(i + 1) % 4], (w) => panel(k, 0, (from + to) / 2, 0, w, to - from, stone))
  )
  sweep(
    k,
    ring,
    to,
    [
      [-0.12, 0.07],
      [0.05, 0.07],
      [0.05, -0.05],
      [0, -0.05],
    ],
    'metal:#8f9698',
    true
  )
  k.cyl(-u, to + 0.3, -v, 0.02, r - 0.08, 0.5, 'glass:#4f5b61', 4)
  ring.forEach(([a, b]) => {
    const t = 0.94
    k.rod(-(u + (a - u) * t), to + 0.07, -(v + (b - v) * t), -u, to + 0.56, -v, 0.028, 'metal:#b9bdbd', 5)
  })
}

function entrance(k: Kit, ground: (p: Vec2) => number, letters: Vec2) {
  const [, , , door, jamb] = cloisterWall
  const panelStart: Vec2 = cloisterWall[1],
    panelEnd: Vec2 = cloisterWall[2]
  const y = ground([5.5, -2.6]),
    base = y - 0.3
  along(k, letters, panelStart, (w) => {
    masonry(k, w, base, soffit, stone)
    const cut = { font: 'Optima,Candara,"Gill Sans",sans-serif', weight: 400, height: 0.86, tracking: 0.07 }
    // Cut into the stone in two lines, 2017 photograph.
    k.sign(-0.12, y + 1.62, 0.012, 1.55, 0.42, 'FISHER', 'transparent', '#8d8571', 0, cut)
    k.sign(-0.05, y + 1.08, 0.012, 1.85, 0.42, 'BUILDING', 'transparent', '#8d8571', 0, cut)
  })
  along(k, panelStart, panelEnd, (w) => {
    masonry(k, w, base, soffit, stone)
    for (let i = 0; i < 3; i++) slot(k, (i - 1) * 0.3 - 0.08, y + 0.32, y + 1.9)
  })
  // Eight-sided post beside the doors.
  k.cyl(-5.58, (base + soffit) / 2, 2.5, 0.17, 0.17, soffit - base, stone, 8, 0, Math.PI / 8)
  along(k, panelEnd, door, (w) => {
    panel(k, 0, (base + soffit) / 2, -0.02, w, soffit - base, boards)
    const leaf = 0.88,
      top = y + 2.06
    k.box(0, top + 0.05, 0.03, 2 * leaf + 0.24, 0.1, 0.14, hardwood)
    for (const e of [-1, 1]) {
      k.box(e * (leaf + 0.07), y + 1.03, 0.03, 0.12, 2.1, 0.14, hardwood)
      k.box(e * (leaf / 2 + 0.004), y + 1.04, 0.01, leaf - 0.012, 2.03, 0.06, 'matte:#6b3e2d')
      k.box(e * (leaf / 2), y + 0.12, 0.045, leaf - 0.03, 0.2, 0.012, 'metal:#a9adad')
      // Slanted lights that make a diamond across both leaves.
      const [inner, outer] = [e * 0.12, e * 0.74]
      for (const s of [-1, 1]) {
        const at = (x: number, d: number): [number, number, number] => [x, y + 1.16 + s * d, 0.045]
        const ring = [at(inner, 0.62), at(outer, 0.1), at(outer, 0.34), at(inner, 0.86)]
        const order = e > 0 === s > 0 ? ring : [...ring].reverse()
        face(k, order, [0, 0, 1], glass)
        k.rod(inner, y + 1.16 + s * 0.6, 0.05, outer, y + 1.16 + s * 0.08, 0.05, 0.014, boards, 4)
        k.rod(inner, y + 1.16 + s * 0.88, 0.05, outer, y + 1.16 + s * 0.36, 0.05, 0.014, boards, 4)
      }
      const grip = e * 0.09,
        steel = 'metal:#c3c7c8'
      k.rod(grip, y + 0.75, 0.11, grip, y + 1.35, 0.11, 0.016, steel, 6)
      for (const h of [0.75, 1.35])
        k.rod(grip, y + h, 0.11, grip + e * 0.12, y + h + (h > 1 ? 0.07 : -0.07), 0.04, 0.014, steel, 6)
    }
  })
  along(k, door, jamb, (w) => {
    masonry(k, w, base, soffit, stone)
    for (let i = 0; i < 3; i++) slot(k, (i - 1) * 0.3, y + 0.32, y + 1.9)
  })

  // Low slate canopy from the canted wall to the octagon.
  const front = -4.75,
    head = -2.3,
    up = 11.08
  face(
    k,
    [
      point([7.25, front - 0.1], low),
      point([-1.05, front - 0.1], low),
      point([1.75, head], up),
      point([3.85, head], up),
    ],
    [0, 1, 0],
    slates
  )
  k.rod(...point([7.2, front - 0.1], low + 0.03), ...point([3.8, head], up + 0.02), 0.07, lead, 6)
  k.rod(...point([-1, front - 0.1], low + 0.03), ...point([1.7, head], up + 0.02), 0.07, lead, 6)
  k.rod(...point([3.8, head - 0.03], up + 0.02), ...point([1.6, head - 0.03], up + 0.02), 0.06, lead, 6)
  eaves(
    k,
    [
      [7.25, front],
      [-1.2, front],
    ],
    low,
    0.1,
    false,
    0.42
  )
  const ceiling: Vec2[] = [
    [7.1, front],
    [-0.9, front],
    [-0.9, -1.4],
    [5.6, -1.4],
    [7.1, -2.4],
  ]
  flat(k, ceiling, soffit - 0.012, boards, -1)
  for (let v = front + 0.15; v < -1.5; v += 0.16)
    face(
      k,
      [
        point([6.9, v], soffit - 0.018),
        point([-0.8, v], soffit - 0.018),
        point([-0.8, v + 0.025], soffit - 0.018),
        point([6.9, v + 0.025], soffit - 0.018),
      ],
      [0, -1, 0],
      '#3a261d'
    )
  k.box(0.62, (ground([-0.5, -4.9]) + soffit) / 2, 4.72, 0.1, soffit - ground([-0.5, -4.9]), 0.1, gutter)
}

function lodgeWalls(k: Kit, foot: (a: Vec2, b: Vec2) => number, ground: (p: Vec2) => number) {
  const top = 14.8
  lodge.forEach((a, i) => {
    const b = lodge[(i + 1) % lodge.length]
    along(k, a, b, (w) => {
      masonry(k, w, foot(a, b), top - 0.1, stone)
      const y = ground(a)
      if (i === 0) porthole(k, -0.3, y + 1.3, 0.6)
      if (i === 3) {
        // Round window high on the lawn side, over a long narrow light.
        porthole(k, 0.1, 11.75, 0.52, 0.07)
        panel(k, 0.1, (y + 10) / 2 + 0.1, 0.008, 0.13, 10 - y - 0.1, '#26282a')
        k.box(0.1, 10.02, 0.05, 0.2, 0.2, 0.1, '#cfc9ba')
      }
      // Small lamps below the coping.
      if (w > 1.7 && i !== 4) {
        k.box(0.1, 13.3, 0.07, 0.2, 0.22, 0.14, '#c9c4b7')
        k.box(0.1, 13.9, 0.008, 0.018, 1.2, 0.016, '#8f8a7e')
      }
      for (const e of [-1, 1]) k.box(e * (w / 2 - 0.03), (y + top) / 2, 0.004, 0.06, top - y, 0.02, dressing)
    })
  })
  flat(k, lodge, top - 0.25, 'metal:#767b7d')
  coping(k, lodge, top)
  lantern(k, [-0.7, -2.4], [14.5, 15.2, 15.7], [1.05, 0.85], 4, 'metal:#9a9f9e')
}

function towers(k: Kit, foot: (a: Vec2, b: Vec2) => number, ground: (p: Vec2) => number) {
  const south: Vec2[] = [
    [30.6, -1.8],
    [30.6, -5.9],
    [29.9, -6.67],
    [26.9, -6.67],
    [26.2, -5.8],
    [26.2, -1.8],
  ]
  // The second tower mirrors it. Only the survey shows it.
  const north: Vec2[] = [
    [31.49, 6.53],
    [33, 5.13],
    [33.05, 1.5],
    [26.6, 1.5],
    [26.6, 5.3],
    [27.9, 6.55],
  ]
  for (const ring of [south, north]) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      const lit = ring === south ? i === 2 : i === 5
      along(k, a, b, (w) => {
        const holes = lit
          ? [
              opening(0, 1.3, 14.3, 15.75, 0.18),
              opening(0, 1.3, ring === south ? 10.5 : 11, 12.2, 0.18),
              ...(ring === south ? [opening(0, 1.3, 7.8, 8.85, 0.18)] : []),
            ]
          : []
        masonry(k, w, foot(a, b), tower - 0.1, stone, holes)
        holes.forEach((o, j) => casement(k, o, 2, { panels: j === 1 }))
      })
    })
    flat(k, ring, tower - 0.28, 'metal:#767b7d')
    coping(k, ring, tower)
  }
  lantern(k, [28.4, -4.2], [16.7, 17.6, 17.95], [1.15, 0.72], 8, slates)
  lantern(k, [29.8, 3.9], [16.7, 17.75, 18.15], [1.15, 0.72], 8, slates)

  // Landings between the towers, glazed where they show.
  const roof = 'metal:#767b7d'
  const rects: Vec2[][] = [
    [
      [34, -1.8],
      [25.2, -1.8],
      [25.2, 1.5],
      [34, 1.5],
    ],
    [
      [32, -5.4],
      [30.5, -5.4],
      [30.5, -1.7],
      [32, -1.7],
    ],
    [
      [34.4, 0.5],
      [32.9, 0.5],
      [32.9, 3.37],
      [34.4, 2.4],
    ],
  ]
  for (const r of rects) flat(k, r, lobby, roof)
  const landing = (a: Vec2, b: Vec2, floors: number[], red: boolean) =>
    along(k, a, b, (w) => {
      const base = foot(a, b),
        y = ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
      panel(k, 0, (base + lobby) / 2, -0.05, w, lobby - base, 'glass:#1f282d')
      k.box(0, lobby - 0.2, 0, w + 0.1, 0.42, 0.16, fascia)
      for (const f of floors) {
        k.box(0, f - 0.16, 0.02, w, 0.32, 0.14, cream)
        // Red safety panels stand on the landings.
        if (red) k.box(0, f + 0.42, 0, w - 0.08, 0.84, 0.05, 'matte:#6e1b1e')
        k.box(0, f + 0.9, 0, w, 0.07, 0.1, hardwood)
      }
      for (const e of [-1, 0, 1])
        k.box(e * (w / 2 - 0.04), (y + lobby) / 2, 0.01, 0.07, lobby - y, 0.1, hardwood)
    })
  landing([31.78, -5.35], [30.6, -5.35], [9.9, 13.4], true)
  landing([26.2, -1.85], [25.2, -1.85], [11.45], false)
  landing([33.05, 3.26], [34.09, 2.49], [9.9, 13.4], false)
  along(k, [25.2, 1.45], [26.6, 1.45], (w) => masonry(k, w, 10.4, lobby, stone))
}

/** Two storeys of white stone in the brook, a band of lights and a shallow slate cap. */
function octagon(k: Kit, foot: (a: Vec2, b: Vec2) => number) {
  const ring: Vec2[] = [
    [40.04, -6.81],
    [37.3, -8.71],
    [33.78, -8.77],
    [31.72, -6.71],
    [31.72, 0.4],
    [34.09, 2.49],
    [36.45, 2.42],
    [39.71, -1.06],
  ]
  const head = 14.48,
    cap = 16.37
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    if (i === 3 || i === 4) {
      // Behind the stair towers. The first metre shows beside the red landings.
      if (i === 3) along(k, a, [a[0], -5.3], (w) => masonry(k, w, foot(a, a), cap - 0.4, stone))
      return along(k, a, b, (w) => masonry(k, w, lobby - 0.9, cap - 0.4, stone))
    }
    along(k, a, b, (w) => {
      const base = foot(a, b)
      const oriel = i === 7
      const wide = i === 5 ? 1 : 1.35
      const lowest = opening(0, wide, 7.4, 8.9, 0.18),
        first = opening(0, wide, 10.6, 12.35, 0.18)
      const holes = oriel ? [lowest] : [lowest, first]
      masonry(k, w, base, head, stone, holes)
      for (const o of holes) casement(k, o, 2, { panels: o === first })
      band(k, w, head + 0.17, cap - 0.38, Math.max(3, Math.round((w - 0.7) / 0.66)))
      // Twin ribs with a sunk channel at each corner.
      for (const e of [-1, 1])
        for (const d of [0.07, 0.26])
          k.box(e * (w / 2 - d), (base + head) / 2, 0.02, 0.09, head - base, 0.05, dressing)
      if (oriel) prow(k)
    })
  })
  string(k, ring, head, true)
  // The foot spreads where it stands in the water.
  sweep(
    k,
    ring,
    7,
    [
      [0, 0.06],
      [0.07, 0.03],
      [0.07, -0.08],
      [0.04, -0.12],
      [0.12, -0.45],
      [0.34, -0.85],
    ],
    dressing,
    true
  )
  eaves(k, ring, cap, 0.55, true)
  hips(
    k,
    offset(ring, 0.55, true),
    cap,
    ring.map(() => 0.29)
  )
  lantern(k, [35.9, -3.2], [17, 17.75, 18.05], [1.05, 0.95], 8, slates)
}

/** Pointed stone oriel on the first floor of the side to the wood. */
function prow(k: Kit) {
  const half = 1.15,
    out = 0.85,
    w = Math.hypot(half, out),
    [from, to] = [9.75, 12.95]
  for (const e of [-1, 1])
    k.at((e * half) / 2, 0, out / 2, e * Math.atan2(out, half), () => {
      const o = opening(0, 0.8, 10.6, 12.35, 0.12)
      masonry(k, w, from, to, stone, [o])
      casement(k, o)
      k.box(0, to + 0.02, -0.02, w + 0.06, 0.12, 0.14, dressing)
      k.box(0, from + 0.02, -0.02, w + 0.04, 0.1, 0.12, dressing)
    })
  // Shallow corbel below and lead above.
  const [foot, narrow] = [from - 0.5, half * 0.7]
  face(
    k,
    [
      [-narrow, foot, 0],
      [narrow, foot, 0],
      [0, from, out],
    ],
    [0, -1, 1],
    stone
  )
  for (const e of [-1, 1]) {
    face(
      k,
      [
        [0, from, out],
        [e * half, from, 0],
        [e * narrow, foot, 0],
      ],
      [e, -1, 1],
      stone
    )
    face(
      k,
      [
        [0, to + 0.06, out],
        [e * half, to + 0.06, 0],
        [0, to + 0.45, 0],
      ],
      [e, 1, 1],
      lead
    )
  }
}

const model: BuildingDetail = {
  id: 'w158913929',
  name: 'Fisher Building, St John’s College',
  aliases: ['Fisher Building', 'Palmerston Room', 'Boys Smith Room'],
  view: [-172, -560.4, -195.6, -586.2, 3.4],
  mass(k, site) {
    k.at(frame.x, -datum - foundationLevel(site), frame.z, frame.yaw, () => paint(k, site))
    return true
  },
}
export default model
