import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { terrain } from '../kit'
import { foundationLevel } from '../foundations'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import {
  ashlar,
  belfryRag,
  both,
  buttress,
  capPier,
  corbelTable,
  corners,
  dressed,
  face,
  flat,
  lancet,
  lancetHole,
  lead,
  mould,
  outline,
  parapet,
  patch,
  pipe,
  pipeTint,
  quoins,
  rag,
  ribbon,
  rose,
  sheet,
  side,
  slope,
  string,
  tile,
  traceried,
  traceriedHole,
  wall,
  weatherStone,
  type Hole,
  type Lancet,
  type Point,
  type Traceried,
} from '../regional/jesusChapelWork'
import { alongWall, feet, southWall, transeptEast } from '../regional/jesusChapelPlan'
import type { BuildingDetail } from './types'

// Jesus College Chapel, the church of the priory of St Radegund of about 1140
// to 1245. The belfry was added about 1500. The east front and the steep roof
// of the chancel are by A. W. N. Pugin, 1846–9. The nave and the transepts
// were refaced in pale ashlar in the 20th century.
// https://www.geograph.org.uk/photo/168873 (24 April 2006, east front)
// https://www.geograph.org.uk/photo/1057669 (6 October 2002, from the north-east)
// https://cambridge2000.com/cambridge2000/html/0011/PB292877.html (2000, chancel and vestry)
// https://cambridge2000.com/cambridge2000/html/0009/P9172544.html (2000, tower and cloister side)
// https://commons.wikimedia.org/wiki/File:Cambridge._Jesus_College,_Bird's_Eye_View_(3611517396).jpg (south side)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// Heights come from the public laser survey. The survey, the plan of 1897 and
// the Royal Commission give the south transept a width of 9.2 m. The mapped
// outline is 4 m wider there, and that strip is planted as a bed.
const ridge = 16.5,
  axis = -555.75,
  pitch = 1.55
const roofAt = (z: number) => ridge - pitch * Math.abs(z - axis)
const red = 'brick:#b09a8e',
  southRag = 'rubble:#eef0ec'
/** Sill string that runs round the chancel. */
const sill = 3.2

const pointed = (xs: number[], o: Omit<Lancet, 'x'>): Lancet[] => xs.map((x) => ({ x, ...o }))

/** A wall with lancets and a few plain openings. */
function lancetWall(
  k: Kit,
  w: number,
  base: number,
  top: Vec2[],
  tint: string,
  lights: Lancet[],
  more: Hole[] = []
) {
  wall(k, w, base, top, tint, [...lights.map(lancetHole), ...more])
  for (const o of lights) lancet(k, o, tint)
}

function eastFront(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  side(k, site, a, b, (w, base) => {
    const m = a[1] - axis,
      brow = (x: number) => ridge + 0.32 - pitch * Math.abs(x - m),
      edge = 0.62,
      lights = [
        ...pointed([m - 2.65, m + 2.65], { sill: sill + 0.14, h: 5.8, w: 0.74, figured: true }),
        ...pointed([m], { sill: sill + 0.14, h: 6.45, w: 0.74, figured: true }),
      ],
      eye = 12.15,
      gable: Vec2[] = [
        [0, 10],
        [edge, 10],
        [edge, brow(edge)],
        [m, brow(m)],
        [w - edge, brow(w - edge)],
        [w - edge, 10],
        [w, 10],
      ]
    // Ochre brick under the windows, on a stone plinth.
    wall(k, w, base, flat(w, sill), patch)
    k.box(w / 2, (base + 0.62) / 2, 0.03, w, 0.62 - base, 0.14, weatherStone)
    k.box(w / 2, 0.66, 0.02, w, 0.1, 0.2, dressed, 0.4)
    const slit: Lancet = { x: m, sill: 14.2, h: 0.75, w: 0.17, jamb: 0.13 }
    wall(k, w, sill, gable, rag, [
      ...lights.map(lancetHole),
      { x: m, w: 2 * (0.68 + 0.34), low: eye - 1.02, high: eye + 1.02 },
      lancetHole(slit),
    ])
    for (const o of [...lights, slit]) lancet(k, o, rag)
    rose(k, m, eye, 0.68, rag)
    string(k, 0.4, w - 0.4, sill, 0.1)
    // Coping on both slopes, returned over the roof behind it.
    const run = Math.hypot(1, pitch)
    for (const s of both) {
      const reach = m - edge + 0.12,
        turn = -s * Math.atan(pitch)
      k.box(
        m + (s * reach) / 2,
        brow(m) - (pitch * reach) / 2 - 0.02,
        -0.14,
        reach * run + 0.12,
        0.13,
        0.52,
        weatherStone,
        0,
        0,
        turn
      )
      k.box(
        m + (s * reach) / 2,
        brow(m) - (pitch * reach) / 2 - 0.16,
        0,
        reach * run,
        0.14,
        0.1,
        dressed,
        0,
        0,
        turn
      )
    }
    // Foliated cross on a tapering stem.
    const top = brow(m)
    k.cyl(m, top + 0.16, -0.1, 0.13, 0.24, 0.42, dressed, 8)
    k.box(m, top + 0.72, -0.1, 0.11, 0.86, 0.11, dressed)
    k.box(m, top + 0.86, -0.1, 0.52, 0.12, 0.1, dressed)
    for (const [x, y] of [
      [-0.27, 0.86],
      [0.27, 0.86],
      [0, 1.17],
      [0, 0.52],
    ])
      k.ball(m + x, top + y, -0.1, 0.105, 0.105, 0.075, dressed)
    for (const s of both) {
      const x = s < 0 ? 0 : w
      k.cyl(x, (base + 9.7) / 2, 0, 0.13, 0.13, 9.7 - base, dressed, 8)
      k.cyl(x, 9.75, 0, 0.21, 0.13, 0.2, dressed, 8)
      k.box(x - s * 0.27, (base + 9.9) / 2, -0.03, 0.54, 9.9 - base, 0.12, dressed)
    }
    // Angle buttresses at both ends, two stages each.
    for (const f of feet.east)
      buttress(k, alongWall(w, f), f.wide, base, [
        [0.72, f.out, 0.12],
        [2.95, 1.12, 0.75],
        [8.15, 0.66, 0.95],
      ])
  })
}

/** One side of the chancel east of the vestry, with its close lancets. */
function lancets(k: Kit, site: Feature, a: Vec2, b: Vec2, xs: number[], h: number, east: 'left' | 'right') {
  side(k, site, a, b, (w, base) => {
    const from = east === 'left' ? 0.4 : 1.0,
      to = w - (east === 'left' ? 0.75 : 0.4),
      foot = sill + (east === 'left' ? 0.14 : 0.42)
    wall(k, w, base, flat(w, sill), 'rubble:#dedccb')
    k.box(w / 2, (base + 0.5) / 2, 0.03, w, 0.5 - base, 0.14, weatherStone)
    lancetWall(k, w, sill, flat(w, 10), rag, pointed(xs, { sill: foot, h, w: 0.56 }))
    string(k, 0, w, sill, 0.1)
    corbelTable(k, from, to, 9.46)
    parapet(k, 9.92, flat(w, 10.72), dressed)
    string(k, 0, w, 9.98, 0.26)
    const [outer, inner] = east === 'left' ? feet.chancelNorth : feet.chancelSouth,
      x = alongWall(w, outer),
      end = alongWall(w, inner)
    buttress(k, x, outer.wide, base, [
      [0.72, outer.out, 0.12],
      [2.95, 1.12, 0.75],
      [8.15, 0.66, 0.95],
    ])
    buttress(k, end, inner.wide, base, [
      [2.95, inner.out, 0.5],
      [8.6, 0.42, 0.7],
    ])
    k.box(east === 'left' ? 0.27 : w - 0.27, (base + 9.9) / 2, -0.03, 0.54, 9.9 - base, 0.12, dressed)
    // Caps over the corner and at the west end of the parapet.
    capPier(k, x + (east === 'left' ? -0.06 : 0.06), -0.42, 0.95, 1.02, 9.9, 11.25, 0.95, Math.PI / 2)
    capPier(k, end, -0.3, 0.66, 0.8, 9.9, 11.3, 0.75)
  })
}

/** Lean-to roofs of the organ chamber and the vestry, and the walls below. */
function vestry(k: Kit, site: Feature, p: Vec2[]) {
  const eave = 4.9,
    wallTop = 9,
    [, , , , , , n, ne, inner, e, back] = p,
    west = 457.5
  // East wall of the organ chamber under its sloping verge.
  side(k, site, n, ne, (w, base) => {
    const top: Vec2[] = [
      [0, wallTop + 0.05],
      [w, eave + 0.1],
    ]
    lancetWall(k, w, base, top, rag, pointed([2.3], { sill: 2.1, h: 3.2, w: 0.56 }))
    string(k, 0, w, 2, 0.09)
    const turn = Math.atan2(top[1][1] - top[0][1], w)
    k.box(
      w / 2,
      (top[0][1] + top[1][1]) / 2 + 0.03,
      0.02,
      Math.hypot(w, wallTop - eave) + 0.15,
      0.12,
      0.42,
      weatherStone,
      0,
      0,
      turn
    )
    const [f] = feet.organEast
    buttress(k, alongWall(w, f), f.wide, base, [
      [1.95, f.out, 0.5],
      [3.7, 0.5, 0.7],
    ])
  })
  side(k, site, ne, inner, (w, base) => {
    lancetWall(k, w, base, flat(w, eave), rag, pointed([3.75], { sill: 2.1, h: 2, w: 0.32, jamb: 0.18 }))
    string(k, 0, w, 2, 0.09)
    const [f] = feet.organNorth
    buttress(k, alongWall(w, f), f.wide, base, [
      [1.95, f.out, 0.5],
      [3.7, 0.5, 0.7],
    ])
    k.box(w / 2 - 0.05, eave - 0.02, 0.14, w + 0.2, 0.12, 0.13, pipeTint)
    k.cyl(w - 0.14, (base + eave) / 2, 0.12, 0.05, 0.05, eave - base, pipeTint, 8)
  })
  side(k, site, inner, e, (w, base) => {
    lancetWall(k, w, base, flat(w, eave), rag, pointed([1.75], { sill: 2.1, h: 2.05, w: 0.5, jamb: 0.2 }))
    string(k, 0, w, 2, 0.09)
    const [f] = feet.vestryEast
    buttress(k, alongWall(w, f), f.wide, base, [
      [1.95, f.out, 0.45],
      [3.6, 0.45, 0.6],
    ])
    k.box(w / 2 + 0.05, eave - 0.02, 0.14, w + 0.05, 0.12, 0.13, pipeTint)
  })
  // The end towards the range, a half gable with one small light.
  const end: Vec2 = [west, back[1] + ((e[1] - back[1]) * (west - back[0])) / (e[0] - back[0])]
  side(k, site, e, end, (w, base) => {
    const top: Vec2[] = [
      [0, eave + 0.32],
      [w, 8.6 + 0.32],
    ]
    lancetWall(k, w, base, top, rag, pointed([1.6], { sill: 4.05, h: 1.25, w: 0.26, jamb: 0.15 }))
    string(k, 0, w, 2, 0.09)
    k.box(
      w / 2,
      (top[0][1] + top[1][1]) / 2 + 0.03,
      -0.14,
      Math.hypot(w, 3.7) + 0.1,
      0.11,
      0.42,
      weatherStone,
      0,
      0,
      Math.atan2(3.7, w)
    )
    const [f] = feet.vestryNorth
    buttress(k, alongWall(w, f), f.wide, base, [
      [1.95, f.out, 0.45],
      [3.6, 0.45, 0.6],
    ])
  })
  // Both lean-tos meet in a valley that climbs to the corner of the transept.
  const valley: Point = [west, 8.6, -561.05]
  slope(
    k,
    [
      [ne[0] + 0.1, eave - 0.06, ne[1] - 0.12],
      [inner[0] - 0.02, eave - 0.06, inner[1] - 0.12],
      valley,
      [west, wallTop, n[1]],
      [n[0] + 0.1, wallTop, n[1]],
    ],
    tile
  )
  slope(
    k,
    [
      [inner[0] + 0.12, eave - 0.06, inner[1]],
      [e[0] + 0.12, eave - 0.06, e[1] + 0.05],
      [west, 8.6, e[1] + 0.05],
      valley,
    ],
    tile
  )
  k.rod(inner[0], eave + 0.02, inner[1] - 0.05, ...valley, 0.07, lead, 6)
  k.box(west + 0.03, 8.64, (e[1] + valley[2]) / 2, 0.1, 0.2, Math.abs(e[1] - valley[2]), lead)
}

/** Transepts and nave share two- and three-storey walls of pale ashlar. */
type Low = {
  windows?: Traceried[]
  pipes?: number[]
  /** Finish of the raised parapet. */
  crest?: string
  top?: number
  foot?: number
  below?: string
  /** Lower string, broken into level pieces. */
  drip?: [from: number, to: number, y: number][]
}
function ashlarSide(
  k: Kit,
  w: number,
  base: number,
  { windows = [], pipes = [], crest = ashlar, top = 11.1, foot = 10.1, below = ashlar, drip = [] }: Low,
  more: Hole[] = []
) {
  const holes = windows.map(traceriedHole)
  if (below !== ashlar) {
    wall(k, w, base, flat(w, 3.6), below, more)
    wall(k, w, 3.6, flat(w, foot), ashlar, holes)
  } else wall(k, w, base, flat(w, foot), ashlar, [...holes, ...more])
  for (const o of windows) traceried(k, o, ashlar)
  string(k, 0, w, foot, 0.11, ashlar)
  parapet(k, foot, flat(w, top), crest, 10)
  for (const [a, b, y] of drip) string(k, a, b, y, 0.08, ashlar)
  for (const x of pipes) pipe(k, x, 3.7, foot - 0.36)
}

/** Remains of the round arches of about 1150 beside the later windows. */
function norman(k: Kit, x: number, from: number, to: number, half: number, part = [-1, 1]) {
  const p = outline({ half, spring: to - half, rise: half }, from, 0, 5),
    middle = p.length >> 1
  k.at(x, 0, 0, 0, () => {
    if (part.includes(-1)) ribbon(k, p.slice(0, middle + 1), 0.2, 0.018, 'portland:#f6f0e2')
    if (part.includes(1)) ribbon(k, p.slice(middle), 0.2, 0.018, 'portland:#f6f0e2')
  })
}

/** Doorway of about 1500: a four-centred arch in a square head. */
function doorway(k: Kit, x: number, base: number, clear = 1.3) {
  const head = { half: clear / 2, spring: 1.75, rise: 0.42, round: 'four' as const },
    top = 2.62,
    line = (g: number) => outline(head, base, g, 5)
  k.at(x, 0, 0, 0, () => {
    mould(k, [line(0.24), line(0.14), line(0.05), line(0)], [0.03, 0.03, -0.12, -0.32], dressed)
    corners(k, 0, line(0.24), top, dressed, 0.02)
    k.box(0, 1.1, -0.34, clear + 0.1, 2.3, 0.05, 'matte:#4b3a2b')
    for (let i = -3; i <= 3; i++) k.box((i * clear) / 7.4, 1.08, -0.31, 0.02, 2.15, 0.02, '#352a20')
    for (const y of [0.45, 1.55]) k.box(0, y, -0.3, clear, 0.06, 0.02, '#2a2622')
    const r = clear / 2 + 0.24
    k.box(0, top + 0.06, 0.04, 2 * r + 0.24, 0.12, 0.18, weatherStone)
    for (const s of both) k.box(s * (r + 0.07), top - 0.22, 0.04, 0.12, 0.5, 0.14, weatherStone)
    k.box(0, base / 2 + 0.03, 0.14, clear + 0.5, 0.1 - base, 0.6, weatherStone)
  })
}
const doorHole = (x: number, base: number, clear = 1.3): Hole => ({ x, w: clear + 0.48, low: base, high: 2.62 })

const three = (x: number): Traceried => ({ x, sill: 4.25, h: 2.4, w: 1.75, lights: 3, rise: 0.62 })
const four = (x: number, more: Partial<Traceried> = {}): Traceried => ({
  x,
  sill: 4.3,
  h: 3.55,
  w: 2.1,
  lights: 4,
  rise: 0.78,
  ...more,
})

function northTransept(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  side(k, site, a, b, (w, base) => {
    const door = 7.2
    ashlarSide(k, w, base, { windows: [three(2.9), three(6.45)], pipes: [4.75], below: 'portland:#ded5c2' }, [
      doorHole(door, base),
    ])
    doorway(k, door, base)
    norman(k, 1.2, 4.2, 6.35, 0.55)
    norman(k, 4.75, 4.2, 6.1, 0.42)
    norman(k, 8.05, 4.2, 6.3, 0.72, [1])
    // Flat buttress at the corner of the range.
    k.box(0.42, 6.35, 0.06, 0.84, 5.3, 0.16, ashlar)
    k.box(0.42, 9.04, 0.05, 0.9, 0.16, 0.24, ashlar, 0.6)
  })
  // Upper part of the other side, over the vestry roof.
  const c: Vec2 = [457.55, -561.4],
    d: Vec2 = [457.55, -570.1]
  k.at(c[0], 0, c[1], Math.PI / 2, () => {
    const w = c[1] - d[1]
    wall(k, w, 8.3, flat(w, 10.1), 'portland:#cbbfa6')
    string(k, 0, w, 10.1, 0.11)
    parapet(k, 10.1, flat(w, 11.05), belfryRag, 10)
    quoins(k, w, -1, 8.6, 10)
  })
  lowRoof(k, [a[0], c[0]], [-570.2, -561], 11.42, 10.85, 'z')
  // The end wall over the roof of the range next door.
  for (const [p, q, turn] of [
    [c[0], a[0], Math.PI],
    [a[0], c[0], 0],
  ] as const)
    k.at(p, 0, turn ? -570.2 : -569.9, turn, () => {
      const w = Math.abs(p - q)
      const tint = turn ? belfryRag : lead
      face(k, [0, 10, 0], [w, 10, 0], [w, 11.05, 0], tint)
      face(k, [0, 10, 0], [w, 11.05, 0], [0, 11.05, 0], tint)
      face(k, [0, 11.05, 0], [w, 11.05, 0], [w / 2, 11.62, 0], tint)
      if (turn)
        for (const s of both)
          k.box(
            w / 2 + (s * w) / 4,
            11.36,
            -0.15,
            Math.hypot(w / 2, 0.57) + 0.05,
            0.1,
            0.44,
            weatherStone,
            0,
            0,
            -s * Math.atan2(0.57, w / 2)
          )
    })
}

/** Low lead roof with rolls, along one axis of the map. */
function lowRoof(k: Kit, x: Vec2, z: Vec2, top: number, eave: number, along: 'x' | 'z') {
  const at = (u: number, t: number, y: number): Point =>
    along === 'x'
      ? [x[0] + (x[1] - x[0]) * u, y, z[0] + (z[1] - z[0]) * t]
      : [x[0] + (x[1] - x[0]) * t, y, z[0] + (z[1] - z[0]) * u]
  const long = Math.abs(along === 'x' ? x[1] - x[0] : z[1] - z[0]),
    n = Math.round(long / 0.75)
  for (const t of [0, 1]) {
    slope(k, [at(0, t, eave), at(1, t, eave), at(1, 0.5, top), at(0, 0.5, top)], lead)
    for (let i = 1; i < n; i++)
      k.rod(...at(i / n, t, eave + 0.015), ...at(i / n, 0.5, top + 0.015), 0.028, '#8b9094', 5)
  }
  k.rod(...at(0, 0.5, top + 0.02), ...at(1, 0.5, top + 0.02), 0.06, '#8b9094', 6)
}

function nave(k: Kit, site: Feature, north: [Vec2, Vec2], south: [Vec2, Vec2]) {
  side(k, site, ...north, (w, base) => {
    const door = 5.05
    ashlarSide(
      k,
      w,
      base,
      {
        windows: [four(3.5), four(7.35)],
        pipes: [5.4, 9.7],
        below: 'portland:#ded5c2',
        drip: [
          [0, 8.35, 8.4],
          [8.35, w, 8],
        ],
      },
      [doorHole(door, base)]
    )
    doorway(k, door, base)
  })
  side(k, site, ...south, (w, base) => {
    const door = 1.35
    ashlarSide(
      k,
      w,
      base,
      {
        windows: [four(3.4, { sill: 4.15 }), four(7.15, { sill: 4.15 })],
        crest: red,
        drip: [
          [0, 1.4, 7.75],
          [1.4, w - 0.9, 8.15],
        ],
      },
      [doorHole(door, base, 1.15)]
    )
    doorway(k, door, base, 1.15)
    string(k, door + 0.9, w - 0.9, sill + 0.5, 0.08, ashlar)
    pipe(k, 5.3, base, 9.75)
    // Tall buttress against the corner of the transept.
    const [f] = feet.nave
    buttress(
      k,
      alongWall(w, f),
      f.wide,
      base,
      [
        [0.7, f.out, 0.1],
        [4.4, 1.3, 1],
        [8.6, 0.8, 1.2],
      ],
      ashlar
    )
  })
  lowRoof(k, [438.05, 447.95], [north[0][1] + 0.3, south[0][1] - 0.3], 11.55, 10.8, 'x')
  // Close the end towards the lower roof of the lodge.
  k.at(438.05, 0, -561, -Math.PI / 2, () => {
    sheet(k, [0, 10, 0], [9.4, 10, 0], [9.4, 10.8, 0], [0, 10.8, 0], lead)
    k.tri([0.3, 10.8, 0], [9.1, 10.8, 0], [4.7, 11.55, 0], lead)
  })
}

function southTransept(k: Kit, site: Feature, p: Vec2[]) {
  const east = transeptEast,
    [a, b] = [p[0], p[1]],
    c: Vec2 = [east, b[1] + 0.13],
    d: Vec2 = [east + 0.05, -551.3]
  side(k, site, a, b, (w, base) => {
    ashlarSide(k, w, base, { windows: [three(2.7), three(6.35)], top: 11.15 })
    string(k, 0, w, 1.05, 0.09)
    k.box(w / 2, (base + 1) / 2, 0.01, w, 1 - base, 0.1, 'portland:#cfc4ab')
    quoins(k, w, -1, 1.2, 10, ashlar)
    pipe(k, 0.6, base, 9.75)
  })
  side(k, site, b, c, (w, base) => {
    const line: Vec2[] = [
        [0, 11.15],
        [w / 2, 12.15],
        [w, 11.15],
      ],
      window: Traceried = {
        x: w / 2,
        sill: 2.95,
        h: 6.75,
        w: 3.5,
        lights: 5,
        rise: 1.25,
        transom: 2.85,
        jamb: 0.3,
      }
    wall(k, w, base, flat(w, 10.1), ashlar, [traceriedHole(window)])
    traceried(k, window, ashlar)
    string(k, 0, w, 1.05, 0.09)
    k.box(w / 2, (base + 1) / 2, 0.01, w, 1 - base, 0.1, 'portland:#cfc4ab')
    string(k, 0, w, 10.35, 0.11, ashlar)
    parapet(k, 10.1, line, ashlar, 10)
    // Angle buttresses that stop below the string.
    for (const f of feet.transept)
      buttress(
        k,
        alongWall(w, f),
        f.wide,
        base,
        [
          [1, f.out, 0.15],
          [5.2, 0.62, 0.8],
          [8.8, 0.32, 0.6],
        ],
        ashlar
      )
    k.box(w / 2, 12.3, -0.16, 0.34, 0.4, 0.34, ashlar)
  })
  side(k, site, c, d, (w, base) => {
    ashlarSide(k, w, base, { windows: [three(2.9), three(6.3)], top: 11.15 })
    string(k, 0, w, 1.05, 0.09)
    // Line of the blocked arch into the lost south chapel.
    k.at(w / 2 - 0.1, 0, 0, 0, () =>
      ribbon(k, outline({ half: 3.55, spring: 4.4, rise: 4.1 }, base, 0, 6), 0.3, 0.016, 'portland:#d3c8ae')
    )
  })
  lowRoof(k, [a[0] + 0.3, east - 0.3], [-551.4, b[1] - 0.3], 11.72, 10.85, 'z')
  // Planted bed between the transept and the chancel path.
  const from = east + 0.1,
    to = p[2][0] - 0.06,
    [z0, z1] = [d[1] + 0.05, p[2][1] - 0.08]
  terrain(k, () => {
    k.convexGround(
      [
        [from, z0],
        [from, z1],
        [to, z1],
        [to, z0],
      ],
      0.14,
      '#4f4234'
    )
    k.box(to, 0.16, (z0 + z1) / 2, 0.16, 0.4, z1 - z0, dressed)
    k.box((from + to) / 2, 0.16, z1, to - from + 0.16, 0.4, 0.16, dressed)
  })
  const greens = ['#5f7b3c', '#6f8248', '#53703a', '#7b8450']
  for (let i = 0; i < 9; i++) {
    const u = from + 0.75 + ((i * 1.37) % 2.4),
      v = z0 + 0.8 + (i * (z1 - z0 - 1.6)) / 8,
      floor = k.scope === 'building' ? 0 : walkHeight(u, v) - foundationLevel(site)
    leafyShrub(
      k,
      [u, floor + 0.12, v],
      1.15 + 0.2 * (i % 3),
      0.7 + 0.25 * ((i * 5) % 4),
      foliage(greens[i % 4]),
      { seed: i + 3 }
    )
  }
}

/** South side of the chancel, beside the transept: two windows of about 1500
 * in the blocked arches of the 13th century. */
function southChancel(k: Kit, site: Feature, from: Vec2, to: Vec2) {
  side(k, site, from, to, (w, base) => {
    const m = [2.55, 7.1],
      windows = m.map((x): Traceried => ({ x, sill: 4.3, h: 2.9, w: 1.8, lights: 3, rise: 0.66 }))
    wall(k, w, base, flat(w, 9.5), southRag, windows.map(traceriedHole))
    for (const o of windows) traceried(k, o, southRag)
    for (const x of m)
      k.at(x, 0, 0, 0, () =>
        ribbon(k, outline({ half: 2.02, spring: 5.2, rise: 2.8 }, 1.2, 0, 6), 0.24, 0.02, dressed)
      )
    k.cyl((m[0] + m[1]) / 2, 3.2, 0, 0.26, 0.26, 4, dressed, 8)
    k.box((m[0] + m[1]) / 2, 5.25, 0.02, 0.62, 0.2, 0.5, dressed)
    k.box(w / 2, (base + 0.6) / 2, 0.02, w, 0.6 - base, 0.12, weatherStone)
    pipe(k, 4.82, base, 9)
    k.box(w / 2, 9.42, 0.2, w, 0.12, 0.13, pipeTint)
  })
}

/** Crossing tower: pale lower stage, belfry of brown rubble and battlements. */
function tower(k: Kit) {
  const [x0, x1, z0, z1] = [447.85, 457.45, -561, -551.4],
    belfry = 17.5,
    crown = 22.65,
    low = 23.4,
    high = 24.22,
    w = x1 - x0
  const faces: [x: number, z: number, yaw: number, name: string][] = [
    [x0, z1, 0, 'S'],
    [x1, z1, Math.PI / 2, 'E'],
    [x1, z0, Math.PI, 'N'],
    [x0, z0, -Math.PI / 2, 'W'],
  ]
  for (const [x, z, yaw, name] of faces)
    k.at(x, 0, z, yaw, () => {
      const m = w / 2,
        pale = 'portland:#dfd7c4'
      // A small round-headed light opens on each low roof.
      const slit = { x: m, w: 0.66, low: 12.15, high: 13.55 }
      wall(k, w, 8.4, flat(w, belfry), pale, name === 'E' ? [] : [slit])
      if (name !== 'E')
        k.at(m, 0, 0, 0, () => {
          const head = { half: 0.17, spring: 13.02, rise: 0.17 }
          const line = (g: number) => outline(head, 12.2, g, 4)
          mould(k, [line(0.16), line(0)], [0.01, -0.3], dressed)
          corners(k, 0, line(0.16), 13.55, pale)
          k.box(0, 12.8, -0.3, 0.36, 1.3, 0.03, '#24282a')
          k.box(0, 12.17, -0.05, 0.7, 0.08, 0.3, dressed)
          // Crease of the steep roof that stood here in the Middle Ages.
          const crease = name === 'W' ? 16.7 : 16.3
          for (const s of both)
            ribbon(
              k,
              [
                [0, crease],
                [s * 4.1, crease - 5.3],
              ],
              0.09,
              0.02,
              'portland:#c9bc9f'
            )
        })
      // The shafted angles are ashlar, with rubble patches between.
      for (const s of both) {
        const u = s < 0 ? 0 : w
        k.cyl(u, (8.4 + belfry) / 2, 0, 0.13, 0.13, belfry - 8.4, dressed, 8)
      }
      // Iron ties of the lower stage.
      if (name === 'N' || name === 'W') {
        const u = name === 'W' ? 0.75 : w - 0.75
        for (const s of both) k.box(u, 15.5, 0.03, 0.05, 0.95, 0.04, '#33312f', 0, 0, s * 0.32)
      }

      k.box(m, belfry, 0.02, w + 0.24, 0.2, 0.3, weatherStone)
      k.box(m, belfry + 0.14, 0, w + 0.1, 0.14, 0.2, dressed, 0.4)
      const inset = 0.05,
        light: Traceried = {
          x: m,
          sill: 18.55,
          h: 3.35,
          w: 2.3,
          lights: 3,
          rise: 1.55,
          belfry: true,
          jamb: 0.28,
        }
      k.at(0, 0, -inset, 0, () => {
        wall(k, w, belfry, flat(w, crown), belfryRag, [traceriedHole(light)])
        traceried(k, light, belfryRag)
        for (const s of both) quoins(k, s < 0 ? inset : w - inset, -s, belfry + 0.2, crown)
        // Anchors with curled arms on either side of the window.
        for (const s of both) {
          const u = m + s * 2.75,
            v = s < 0 ? 19.75 : 20.1
          k.box(u, v, 0.03, 0.05, 0.85, 0.04, '#33312f')
          for (const t of both) {
            k.box(u + t * 0.13, v + 0.42, 0.03, 0.05, 0.3, 0.04, '#33312f', 0, 0, t * 0.95)
            k.box(u + t * 0.27, v + 0.42, 0.03, 0.05, 0.16, 0.04, '#33312f', 0, 0, -t * 0.4)
          }
        }
        if (name === 'N')
          for (const u of [1.35, w - 1.05]) {
            pipe(k, u, belfry + 0.1, 22.1)
            k.cyl(u, 14.4, 0.16, 0.055, 0.055, 6, pipeTint, 8)
          }
      })
      // White clock dial under the western window.
      if (name === 'W') {
        k.box(m + 0.1, 17.95, 0.17, 0.98, 0.98, 0.07, '#ecebe6')
        k.box(m + 0.1, 17.95, 0.212, 0.86, 0.86, 0.01, '#f6f5f1')
        for (let i = 0; i < 12; i++) {
          const t = (i * Math.PI) / 6
          k.box(
            m + 0.1 + 0.36 * Math.sin(t),
            17.95 + 0.36 * Math.cos(t),
            0.22,
            0.025,
            i % 3 ? 0.06 : 0.1,
            0.01,
            '#26282a',
            0,
            0,
            -t
          )
        }
        k.box(m + 0.02, 18.02, 0.225, 0.03, 0.24, 0.01, '#26282a', 0, 0, 0.85)
        k.box(m + 0.22, 18.02, 0.225, 0.025, 0.34, 0.01, '#26282a', 0, 0, -1)
      }
      // A steel ladder climbs from the transept roof to the louvres.
      if (name === 'N') {
        const [u, v, y, t] = [m - 0.75, m - 0.1, 11.6, 18.5]
        for (const s of both) k.rod(u + s * 0.2, y, 0.75, v + s * 0.2, t, 0.14, 0.028, '#3d4348', 5)
        for (let i = 1; i < 17; i++) {
          const f = i / 17
          k.box(u + (v - u) * f, y + (t - y) * f, 0.75 - 0.61 * f, 0.4, 0.025, 0.025, '#3d4348')
        }
      }

      k.box(m, crown, 0.03, w + 0.26, 0.17, 0.3, dressed)
      k.box(m, crown + 0.11, 0.02, w + 0.16, 0.08, 0.26, weatherStone)
      // Five merlons a side. The corner stones belong to two sides.
      const thick = 0.4,
        cut = name === 'N' || name === 'S' ? 0 : thick,
        run = w - 2 * cut
      k.box(m, (crown + low) / 2, -thick / 2 + 0.02, run, low - crown, thick, ashlar)
      const wide = 1.28,
        gap = (w - 5 * wide) / 4
      for (let i = 0; i < 5; i++) {
        const l = Math.max(cut, i * (wide + gap)),
          r = Math.min(w - cut, i * (wide + gap) + wide)
        k.box((l + r) / 2, (low + high) / 2 - 0.05, -thick / 2 + 0.02, r - l, high - low, thick, ashlar)
        k.box(
          (l + r) / 2,
          high - 0.02,
          -thick / 2 + 0.02,
          r - l + (cut ? 0.06 : 0.1),
          0.12,
          thick + 0.12,
          weatherStone
        )
        if (i < 4)
          k.box(r + gap / 2, low + 0.03, -thick / 2 + 0.02, gap + 0.02, 0.09, thick + 0.12, weatherStone)
      }
      // Carved beast and lead spout on each corner.
      k.at(0, crown - 0.08, 0, -Math.PI / 4, () => {
        k.box(0, 0, 0.22, 0.24, 0.26, 0.56, weatherStone, 0.12)
        k.ball(0, 0.03, 0.52, 0.16, 0.16, 0.18, weatherStone)
        for (const s of both) k.box(s * 0.1, 0.18, 0.46, 0.05, 0.12, 0.05, weatherStone)
        k.box(0, -0.06, 0.98, 0.09, 0.05, 0.72, pipeTint, 0.1)
      })
    })
  // Lead cap behind the battlements.
  const mid: Point = [(x0 + x1) / 2, 23.75, (z0 + z1) / 2],
    q = 0.35,
    ring: Point[] = [
      [x0 + q, 22.95, z0 + q],
      [x0 + q, 22.95, z1 - q],
      [x1 - q, 22.95, z1 - q],
      [x1 - q, 22.95, z0 + q],
    ]
  ring.forEach((p, i) => slope(k, [p, ring[(i + 1) % 4], mid], lead))
  // Weathercock of the 18th century on scrolled ironwork.
  k.cyl(mid[0], 25.1, mid[2], 0.03, 0.05, 2.9, '#2d2f31', 6)
  for (let i = 0; i < 4; i++)
    k.at(mid[0], 24.2, mid[2], (i * Math.PI) / 2, () => k.rod(0.5, -0.35, 0, 0.03, 0.75, 0, 0.02, '#2d2f31', 5))
  k.at(mid[0], 26.6, mid[2], 0.7, () => {
    const gilt = 'metal:#c79a3c'
    k.ball(0, -0.42, 0, 0.09, 0.09, 0.09, gilt)
    k.ball(0, 0, 0, 0.27, 0.16, 0.05, gilt)
    k.ball(0.25, 0.17, 0, 0.1, 0.11, 0.045, gilt)
    k.box(0.37, 0.17, 0, 0.1, 0.04, 0.03, gilt)
    k.box(-0.3, 0.17, 0, 0.26, 0.24, 0.025, gilt, 0, 0, 0.5)
  })
}

/** Stair turret between the tower and the north transept. */
function turret(k: Kit) {
  k.at(457.75, 0, -561.3, Math.PI / 8, () => {
    k.cyl(0, 10, 0, 0.88, 0.88, 5.2, 'portland:#d6cab0', 8)
    k.cyl(0, 12.6, 0, 1, 0.94, 0.16, dressed, 8)
    k.cyl(0, 12.98, 0, 0.34, 0.98, 0.6, 'stone:#a89f83', 8)
    k.ball(0, 13.36, 0, 0.13, 0.16, 0.13, dressed)
  })
}

function chancelRoof(k: Kit) {
  const [w, m, e] = [457.4, 466.6, 477.25],
    south = -551.05
  for (const s of both) {
    // Behind the parapet in the east. West of it the slates run on over the wall.
    const inner = axis + s * 4.32,
      outer = s < 0 ? -560.75 : south + 0.22
    slope(
      k,
      [
        [m, roofAt(inner), inner],
        [e, roofAt(inner), inner],
        [e, ridge, axis],
        [m, ridge, axis],
      ],
      tile
    )
    slope(
      k,
      [
        [w, roofAt(outer), outer],
        [m, roofAt(outer), outer],
        [m, ridge, axis],
        [w, ridge, axis],
      ],
      tile
    )
    const wallLine = axis + s * 4.66
    k.box(
      (m + e) / 2,
      roofAt(inner) - 0.02,
      (inner + wallLine) / 2,
      e - m,
      0.05,
      Math.abs(wallLine - inner) + 0.1,
      lead
    )
    // Return of the parapet where the slates run on.
    k.box(m + 0.12, 10.1, axis + s * 4.5, 0.24, 1.1, 0.5, dressed)
  }
  // Crested ridge tiles.
  k.box((w + e) / 2, ridge + 0.02, axis, e - w, 0.12, 0.2, 'slate:#7b746f')
  for (let x = w + 0.3; x < e - 0.5; x += 0.42) k.box(x, ridge + 0.16, axis, 0.06, 0.2, 0.05, '#6b6662')
}

export default {
  id: 'w161063775',
  name: 'Jesus College Chapel',
  partOf: 'w161063724',
  view: [497, -575.5, 473, -560.4, 8],
  wall: rag,
  mass: (k, site) => {
    const p = site.points
    // The south wall of the chancel runs on behind the bed to the transept.
    const { west, middle } = southWall
    eastFront(k, site, p[4], p[5])
    lancets(k, site, p[5], p[6], [2.05, 3.8, 5.55, 7.3, 9.05], 5.7, 'left')
    lancets(k, site, middle, p[4], [1.95, 4.15, 6.3, 8.5], 5.4, 'right')
    southChancel(k, site, west, middle)
    vestry(k, site, p)
    northTransept(k, site, p[10], p[11])
    nave(k, site, [p[11], p[12]], [p[13], p[0]])
    southTransept(k, site, p)
    chancelRoof(k)
    turret(k)
    tower(k)
    return true
  },
} satisfies BuildingDetail
