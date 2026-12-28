import type { Vec2 } from '../../geo'
import { historicBrick } from '../brickRepair'
import type { Kit } from '../kit'
import {
  aedicule,
  bright,
  courtRubbed,
  crown,
  deck,
  dullLead,
  dusky,
  girdle,
  modillions,
  oriel,
  panel,
  parapet,
  pilaster,
  pipe,
  roof,
  sash,
  string,
  tripartite,
  venetian,
  wavy,
} from './cloughHall'
import {
  arc,
  fanlight,
  iron,
  lead,
  pane,
  panes,
  red,
  ribbon,
  roundDormer,
  rubbed,
  side,
  sides,
  stack,
  tile,
  wall,
  white,
} from './newnhamLibrary'

// The residential ranges of Clough Hall. The garden front follows the view
// of 9 April 2011 on Cambridge 2000, the court front the views of 20 May 2017
// and 16 October 2018 on Geograph. Roofs follow the 1 m surface model.
const eaves = 7.15,
  crest = 12.2,
  spine = -4.3,
  back = -8.4,
  storey = 3.78,
  head = 10.25,
  rail = 10.95
const ridgeTile = 'slate:#c9745c'

// Columns of windows with a dormer over each, between two pavilions.
function gardenRange(k: Kit, a: Vec2, b: Vec2, base: number) {
  wall(k, a, b, base, eaves, red, (w) => {
    k.box(0, 0.3, 0.02, w, 0.6 - 2 * base, 0.1, rubbed)
    for (let i = -1; i < 2; i++) {
      const x = i * 3.35
      sash(k, x, 0.95, 1.24, 2.1, { flat: true })
      sash(k, x, 4.35, 1.24, 2.05, { flat: true })
    }
    for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) pipe(k, x, base, eaves - 0.75)
  })
  string(k, [a, b], storey)
  modillions(k, a, b, eaves + 0.05)
  const mid = (a[0] + b[0]) / 2
  for (let i = -1; i < 2; i++)
    roundDormer(k, mid + i * 3.35, (a[1] + b[1]) / 2 - 0.5, 7.75, 9.5, 1.55, i ? 2.3 : 2.5)
}

// One of the two outer pavilions. Three storeys of three-part windows
// between paired pilasters, with a parapet and a carved gable.
function pavilion(
  k: Kit,
  x0: number,
  x1: number,
  z: number,
  base: number,
  wide: number,
  narrow: number,
  gable: [w: number, tall: number, round: boolean]
) {
  const a: Vec2 = [x0, z],
    b: Vec2 = [x1, z],
    west: Vec2 = [x0, spine],
    east: Vec2 = [x1, spine]
  const stages: Vec2[] = [
    [0.55, storey - 0.12],
    [storey + 0.1, eaves - 0.16],
    [eaves + 0.08, head - 0.3],
  ]
  wall(k, a, b, base, head, red, (w) => {
    k.box(0, 0.27, 0.03, w, 0.54 - 2 * base, 0.16, rubbed)
    tripartite(k, 0, wide, narrow, [
      [0.85, 2.15],
      [4.4, 2.05],
      [7.75, 1.85],
    ])
    // Round the corner by a centimetre, clear of the face of the return wall.
    for (const s of sides) pilaster(k, s * (w / 2 - 0.288), 0.6, stages)
    aedicule(k, 0, head + 0.05, ...gable)
  })
  for (const [p, q, n] of [
    [west, a, -1],
    [b, east, 1],
  ] as [Vec2, Vec2, number][])
    wall(k, p, q, base, head, red, (w) => {
      k.box(0, 0.27, 0.03, w, 0.54 - 2 * base, 0.16, rubbed)
      const near = (-n * w) / 2
      // Pilasters stand close to the corner on the garden side.
      pilaster(k, near + n * 0.4, 0.55, stages)
      pilaster(k, near + n * 1.55, 0.55, stages)
    })
  const round: Vec2[] = [west, a, b, east]
  string(k, round, storey)
  string(k, round, eaves)
  crown(k, round, head)
  const half = (x1 - x0) / 2
  parapet(k, a, b, head, rail, [-half + 0.28, half - 0.28])
  parapet(k, west, a, head, rail, [(z - spine) / 2 - 1.1])
  parapet(k, b, east, head, rail, [-(z - spine) / 2 + 1.1, -(z - spine) / 2 + 3.4])
  roof(
    k,
    'z',
    spine - 0.4,
    z - 0.25,
    [
      [x0 + 0.28, 10],
      [(x0 + x1) / 2, 12.05],
      [x1 - 0.28, 10],
    ],
    { floor: 9.6, caps: [tile, tile] }
  )
}

// Garden door under a white oriel of two storeys, between brick piers.
function middle(k: Kit, p: Vec2[], base: number) {
  const [a, b, c, d, e, f, g, h] = p.slice(11, 19)
  const face: Vec2 = [(c[0] + f[0]) / 2, (c[1] + f[1]) / 2]
  const stages: Vec2[] = [
    [0.5, storey - 0.12],
    [storey + 0.1, eaves - 0.16],
    [eaves + 0.08, head - 0.3],
  ]
  wall(k, b, g, base, head, red, (w) => {
    const door = face[0] - (b[0] + g[0]) / 2
    k.box(0, 0.25, 0.03, w, 0.5 - 2 * base, 0.16, rubbed)
    for (const s of sides) {
      pilaster(k, s * (w / 2 - 0.33), 0.6, stages, 0.16)
      pilaster(k, s * (w / 2 - 1.05), 0.4, stages, 0.1)
    }
    k.at(door, 0, 0.02, 0, () => {
      k.box(0, 1.28, 0.02, 1.86, 2.8, 0.1, rubbed)
      k.box(0, 1.06, 0.07, 1.34, 2.16, 0.12, white)
      for (const s of sides) {
        k.box(s * 0.29, 0.6, 0.14, 0.42, 0.75, 0.03, '#e4e1d8')
        k.box(s * 0.29, 1.52, 0.14, 0.42, 0.78, 0.03, pane)
        k.box(s * 0.29, 1.52, 0.16, 0.03, 0.78, 0.03, white)
        k.box(s * 0.29, 1.52, 0.16, 0.42, 0.03, 0.03, white)
      }
      k.box(0, 1.06, 0.145, 0.03, 2.1, 0.03, '#b9b5aa')
      k.box(0.09, 1.02, 0.17, 0.05, 0.1, 0.06, '#7c7364')
      fanlight(k, 0, 2.16, 1.34, 5, 0.09, 0.05)
      ribbon(k, arc(0, 2.16, 0.82, 0.82, 0, Math.PI, 10), 0.06, 0.2, 0.14, rubbed)
      k.box(0, 0.02, 0.35, 1.7, 0.12, 0.6, 'flags:#cfc6b2')
    })
    aedicule(k, door, head + 0.05, 2.5, 3.05, true)
  })
  wall(k, a, b, base, head, red, (w) => pilaster(k, w / 2 - 0.3, 0.5, stages))
  wall(k, g, h, base, head, red, (w) => pilaster(k, -w / 2 + 0.3, 0.5, stages))
  // The upper walls stand on the roof of the range behind.
  const top: Vec2[] = [[a[0], spine], b, g, [h[0], spine]]
  wall(k, top[0], a, eaves, head, red)
  wall(k, h, top[3], eaves, head, red)
  string(k, [a, b, g, h], storey)
  string(k, [a, b, g, h], eaves)
  crown(k, top, head)
  parapet(k, top[0], b, head, rail, [2.4])
  parapet(k, g, top[3], head, rail, [-2.4])
  parapet(k, b, g, head, rail - 0.12, [-2.5, -1.75, 1.75, 2.5])
  roof(
    k,
    'z',
    spine - 0.4,
    b[1] - 0.25,
    [
      [a[0] + 0.25, 10],
      [(a[0] + h[0]) / 2, 12.05],
      [h[0] - 0.25, 10],
    ],
    { floor: 9.6, caps: [tile, tile] }
  )
  oriel(
    k,
    [c, d, e, f],
    [
      { foot: 3.6, sill: 4.45, head: 6.45, top: 6.95 },
      { foot: 6.95, sill: 7.6, head: 9.45, top: 9.85 },
    ],
    1,
    [2, 4, 2]
  )
}

// Five equal bays to the avenue, each with its own wavy gable. The first
// is the most easterly, on the left as one looks at the front.
const bays = 5,
  valley = 10.32,
  courtPipe = 'enamel:#5f666a'
function courtFront(k: Kit, x0: number, x1: number, z0: number, z1: number, base: number) {
  const a: Vec2 = [x1, z1],
    b: Vec2 = [x0, z0]
  wall(k, a, b, base, valley, historicBrick.clough, (w) => {
    const bay = w / bays
    k.box(0, 0.25, 0.02, w, 0.5 - 2 * base, 0.1, rubbed)
    for (let i = 0; i < bays; i++) {
      const x = (i - 2) * bay
      wavy(k, x, valley, { half: bay / 2, rise: 2.42, brick: historicBrick.clough })
      if (i) pipe(k, x - bay / 2, base, 8.75, courtPipe)
      if (i === 2) {
        entrance(k, x)
        continue
      }
      for (const s of sides) {
        const u = x + s * 0.89
        // Number the columns from the left, reserving 4 and 5 for the stair.
        // Chadwick's May 2017 view has two pale rooms, one cream and one blue.
        const col = 2 * i + (s > 0 ? 1 : 0)
        sash(k, u, 0.72, 1.32, 2.36, { court: { seed: col, curtain: col === 8 ? 'parted' : 'open' } })
        sash(k, u, 4.55, 1.32, 2.14, { court: { seed: 10 + col, curtain: col === 2 ? 'drawn' : 'open' } })
        sash(k, u, 8, 1.32, 1.92, { court: { seed: 20 + col, curtain: col === 9 ? 'drawn' : 'none' } })
      }
    }
    pipe(k, -2 * bay, base, 6.2, courtPipe)
    // Blind plaque between the two eastern bays.
    k.cyl(-1.5 * bay - 0.33, 2.75, 0.02, 0.31, 0.31, 0.06, '#8d8f8c', 20, Math.PI / 2)
    k.cyl(-1.5 * bay - 0.33, 2.75, 0.045, 0.26, 0.26, 0.04, '#7d827f', 20, Math.PI / 2)
  })
  wall(k, [x1, back], a, base, valley + 0.2, historicBrick.clough)
  wall(k, b, [x0, back], base, valley + 0.2, historicBrick.clough)
  for (const [p, q] of [
    [[x1, spine], a],
    [b, [x0, spine]],
  ] as [Vec2, Vec2][])
    side(k, p, q, (w) => k.box(0, valley + 0.24, -0.12, w, 0.1, 0.42, dusky))
  const bay = (x1 - x0) / bays,
    section: Vec2[] = [[x0 + 0.1, 10.1]]
  for (let i = 0; i < bays; i++) section.push([x0 + (i + 0.5) * bay, 11.25], [x0 + (i + 1) * bay, 10.1])
  section[section.length - 1][0] = x1 - 0.1
  roof(k, 'z', Math.min(z0, z1) + 0.4, spine - 0.8, section)
  for (let i = 0; i < bays; i++) k.box(x0 + (i + 0.5) * bay, 11.27, (z0 - 6) / 2, 0.22, 0.1, -z0 - 6, ridgeTile)
}
// Frontispiece of the middle bay, all in rubbed brick.
function entrance(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.55, 0.02, 3.1, 3.1, 0.14, courtRubbed)
    k.box(0, 1.15, 0.1, 1.42, 2.36, 0.1, white)
    k.box(0, 1.52, 0.16, 1.08, 1.4, 0.03, pane)
    for (let i = 1; i < 4; i++) k.box(1.08 * (i / 4 - 0.5), 1.52, 0.18, 0.035, 1.4, 0.03, white)
    for (let j = 1; j < 4; j++) k.box(0, 0.82 + (1.4 * j) / 4, 0.18, 1.08, 0.035, 0.03, white)
    k.box(0, 0.44, 0.16, 1.02, 0.5, 0.03, '#e4e1d8')
    k.box(-0.46, 1.02, 0.2, 0.05, 0.14, 0.07, '#7c7364')
    k.box(0, 0.02, 0.3, 1.7, 0.09, 0.44, 'flags:#cfc6b2')
    for (const s of sides) {
      panes(k, s * 1.12, 1.15, 0.36, 1.1, 1, 3, { cill: false, frame: 0.06, z: 0.09 })
      k.box(s * 1.12, 0.6, 0.1, 0.5, 0.8, 0.05, bright)
      k.box(s * 0.82, 1.3, 0.12, 0.12, 2.5, 0.1, bright)
      k.box(s * 1.45, 1.3, 0.12, 0.16, 2.5, 0.1, bright)
    }
    k.box(0, 2.62, 0.1, 3.1, 0.18, 0.2, courtRubbed)
    k.box(0, 2.8, 0.16, 3.4, 0.12, 0.42, dullLead)
    k.box(0, 2.88, 0.14, 3.24, 0.04, 0.4, lead)
    // Landing window of the stair, half a storey above the others.
    k.box(0, 4.35, 0.03, 3.1, 2.8, 0.12, courtRubbed)
    k.at(0, 0, 0.09, 0, () => venetian(k, 0, 3.62, 1.32, 4.72, 1.14, 0.36))
    k.box(0, 3.54, 0.12, 3.24, 0.12, 0.24, dullLead)
    for (const s of sides) {
      for (const u of [0.8, 1.46]) {
        k.box(s * u, 4.42, 0.12, 0.19, 1.66, 0.12, courtRubbed)
        k.box(s * u, 5.3, 0.13, 0.28, 0.16, 0.18, bright)
      }
      ribbon(k, arc(s * 1.13, 5.48, 0.26, 0.17, Math.PI, 2 * Math.PI, 4), 0.12, 0.09, 0.1, bright)
    }
    ribbon(k, arc(0, 4.72, 0.75, 0.75, 0, Math.PI, 10), 0.08, 0.16, 0.12, courtRubbed)
    k.box(0, 5.62, 0.14, 3.34, 0.14, 0.36, bright)
    k.box(0, 5.5, 0.1, 3.16, 0.12, 0.2, courtRubbed)
    k.tri([-0.95, 5.7, 0.12], [0.95, 5.7, 0.12], [0, 6.34, 0.12], courtRubbed)
    // Pale flashing follows the two outer slopes of the little pediment.
    for (const s of sides) {
      ribbon(
        k,
        [
          [s * 1.05, 5.72],
          [0, 6.44],
        ],
        0.1,
        0.13,
        0.36,
        bright
      )
      ribbon(
        k,
        [
          [s * 1.1, 5.78],
          [0, 6.54],
        ],
        0.12,
        0.045,
        0.4,
        lead
      )
    }
    // Iron lantern on its bracket.
    k.box(0, 3.34, 0.3, 0.04, 0.04, 0.5, iron)
    k.cyl(0, 3.06, 0.52, 0.17, 0.11, 0.36, 'glass:#87969f', 6)
    k.cyl(0, 3.3, 0.52, 0.03, 0.2, 0.14, iron, 6)
    k.cyl(0, 2.86, 0.52, 0.12, 0.05, 0.06, iron, 6)
    for (let i = 0; i < 6; i++) {
      const t = (i * Math.PI) / 3
      k.rod(
        0.11 * Math.sin(t),
        2.88,
        0.52 + 0.11 * Math.cos(t),
        0.17 * Math.sin(t),
        3.24,
        0.52 + 0.17 * Math.cos(t),
        0.012,
        iron,
        4
      )
    }
    // Upper window with an arched hood and a scalloped apron.
    k.box(0, 8.62, 0.02, 3.1, 1.6, 0.1, courtRubbed)
    k.at(0, 0, 0.08, 0, () => venetian(k, 0, 7.98, 1.16, 9.16, 1.1, 0.34))
    k.box(0, 7.9, 0.12, 3.24, 0.12, 0.24, dullLead)
    k.box(0, 7.5, 0.03, 2.9, 0.62, 0.12, courtRubbed)
    for (let i = -2; i < 3; i++)
      k.cyl(i * 0.58, 7.22, 0.03, i % 2 ? 0.2 : 0.28, i % 2 ? 0.2 : 0.28, 0.12, courtRubbed, 12, Math.PI / 2)
    for (const s of sides) k.box(s * 1.14, 9.46, 0.1, 0.9, 0.12, 0.3, bright)
    ribbon(k, arc(0, 9.16, 0.68, 0.68, 0, Math.PI, 10), 0.06, 0.16, 0.12, courtRubbed)
    ribbon(k, arc(0, 9.18, 0.84, 0.84, 0.3, Math.PI - 0.3, 10), 0.12, 0.13, 0.32, bright)
  })
}

// Three-storey links beside the court front, with one low flat room each.
function courtLink(k: Kit, x0: number, x1: number, front: Vec2[], base: number) {
  const w = x1 - x0
  wall(k, [x1, back], [x0, back], base, 8.3, red, () => {
    for (const s of sides) {
      const u = s * w * 0.23
      sash(k, u, 4.55, 1.5, 1.6, { cols: 6, rows: 3, mid: false })
      sash(k, u, 7.02, 1.5, 1.02, { cols: 6, rows: 2, mid: false, flat: true, trim: false })
    }
  })
  girdle(
    k,
    [
      [x1, back],
      [x0, back],
    ],
    8.28,
    0.12,
    0.32,
    'enamel:#4c4a45'
  )
  for (let i = 1; i < front.length; i++)
    wall(k, front[i - 1], front[i], base, 2.72, red, (d) => {
      if (d < 2) return
      const n = d > 5 ? 2 : 1
      for (let j = 0; j < n; j++) sash(k, d * ((j + 0.5) / n - 0.5), 1.05, 1.2, 1.3, { rows: 3 })
    })
  girdle(k, front, 2.76, 0.14, 0.12, dusky)
  deck(k, x0, x1, Math.min(...front.map((p) => p[1])) + 0.05, back, 2.8)
}

// One end of a wing towards the avenue: a string at second-floor level and
// two unequal gables. `lights` give x, sill, width, height and columns.
type Light = [x: number, low: number, w: number, h: number, cols: number]
function wingEnd(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  low: number,
  shoulders: number,
  gables: [x: number, half: number, rise: number, foot: number][],
  lights: Light[],
  pipes: number[]
) {
  wall(k, a, b, base, shoulders, red, (w) => {
    for (const [x, y, u, h, cols] of lights)
      if (y > low) sash(k, x, y, u, h, { cols, rows: h > 1.5 ? 4 : h > 0.9 ? 3 : 2 })
    for (const x of pipes) pipe(k, x, Math.max(base, low), shoulders - 0.7)
    for (const [x, half, rise, foot] of gables) {
      if (foot > shoulders) k.box(x, (shoulders + foot) / 2, -0.17, 2 * half, foot - shoulders, 0.34, red)
      wavy(k, x, foot, { half, rise, broad: half > 2.9, plaque: true })
    }
    k.box(0, shoulders + 0.03, -0.14, w, 0.08, 0.4, dusky)
  })
}

// The plans of the two wings mirror each other across the court.
export function ranges(k: Kit, p: Vec2[], base: number) {
  gardenRange(k, p[10], p[11], base)
  gardenRange(k, p[18], p[19], base)
  pavilion(k, p[8][0], p[9][0], p[8][1], base, 1.75, 0.68, [2.6, 2.9, true])
  pavilion(k, p[20][0], p[21][0], p[20][1], base, 1.72, 0.66, [3.5, 4.1, false])
  middle(k, p, base)
  // One roof runs behind the pavilions from wing to wing.
  const west = p[61][0]
  roof(
    k,
    'x',
    west - 2,
    p[21][0] - 0.1,
    [
      [back - 0.35, 8.25],
      [spine, crest],
      [0.42, eaves + 0.12],
    ],
    { floor: 6.9, caps: [tile, red] }
  )
  k.box((west + p[21][0]) / 2, crest + 0.03, spine, p[21][0] - west - 0.6, 0.12, 0.24, ridgeTile)

  const x0 = 2.05,
    x1 = 26.35
  const lerp = (x: number) => p[60][1] + ((x - p[60][0]) * (p[59][1] - p[60][1])) / (p[59][0] - p[60][0])
  courtFront(k, x0, x1, lerp(x0), p[59][1], base)
  courtLink(k, west, x0, [[x0, lerp(x0)], p[61], [west, back]], base)
  courtLink(k, x1, p[56][0], [[p[56][0], back], p[56], p[57], p[58], [x1, p[59][1]]], base)
  // Tall ribbed stacks.
  for (const [x, z, top] of [
    [2.55, -7.9, 14.9],
    [7.1, -7.7, 15.2],
    [21.4, -7.7, 15.2],
    [25.9, -7.9, 14.9],
    [-6.1, -5.2, 14.9],
    [35.1, -4.75, 14.9],
    [11.9, -5, 14.6],
    [39.35, -4.75, 14.9],
    [-14.6, -17.2, 15],
    [-13.9, -8.9, 15],
    [-9.6, -12, 15],
    [41.2, -16.6, 15],
    [41.4, -9.4, 15],
  ])
    stack(k, x, z, 9.4, top, 1.32, 0.98)
}

// West wing. A tiled roof with a lead flat rises between the gables.
export function westWing(k: Kit, p: Vec2[], base: number) {
  const w = p[66][0],
    e = p[64][0],
    n = p[65][1],
    s = p[6][1]
  // North end to the avenue, from the 2018 and 2017 views.
  wingEnd(
    k,
    p[64],
    p[65],
    base,
    -1,
    8.7,
    [
      [-4.25, 3.1, 3.1, 8.7],
      [3.15, 4.2, 4.4, 8.7],
    ],
    [
      [-6.1, 7.15, 0.62, 1.05, 2],
      [-4.2, 7.1, 1.3, 1.75, 4],
      [-2.35, 7.1, 0.95, 1.3, 3],
      [-6.1, 4.3, 0.6, 1.25, 2],
      [-4.2, 4, 1.32, 1.7, 4],
      [-2.35, 3.55, 0.95, 1.55, 3],
      [-6.1, 1.5, 0.6, 0.62, 2],
      [-4.1, 1, 1.32, 1.15, 4],
      [0.1, 7.35, 0.98, 1.35, 3],
      [0.2, 2.35, 0.98, 1.6, 3],
      [3.6, 0.95, 1.3, 1.1, 4],
    ],
    [-1.12]
  )
  const line = [p[63], p[64], p[65], p[66]]
  string(k, line, 6.62)
  // North part of the east side, with a gable to the court.
  wall(k, p[63], p[64], base, 8.7, red, (d) => {
    for (const [x, y, u, h] of [
      [1.9, 7.05, 0.8, 1.2],
      [0.9, 7.05, 0.8, 1.2],
      [-1.6, 7.05, 1.25, 1.1],
      [1.9, 4.35, 0.78, 1.35],
      [0.95, 4.35, 0.78, 1.35],
      [0, 4.35, 0.78, 1.35],
      [-2, 4.1, 1.2, 1.2],
      [-0.6, 0.95, 0.85, 1.65],
      [0.6, 0.95, 0.85, 1.65],
    ])
      sash(k, x, y, u, h, { cols: u > 1 ? 4 : 2, rows: 3 })
    k.box(0, 8.73, -0.14, d, 0.08, 0.4, dusky)
    wavy(k, 0, 8.7, { half: 3.1, rise: 3.7, broad: true })
    pipe(k, 1.45, base, 5.6)
    pipe(k, -d / 2 + 0.25, base, 7.9)
  })
  wall(k, p[62], p[63], base, 8.7, red)
  // South part of the east side under a low eave, with a wide dormer.
  wall(k, p[61], p[62], base, 6.5, red, () => {
    sash(k, 0, 3.95, 1.15, 1.7)
    sash(k, 0, 0.95, 1.15, 1.7)
  })
  wall(k, [p[61][0], back], p[61], 2.6, 6.5, red, () => sash(k, 0.6, 3.95, 1.15, 1.7))
  dormer(k, p[61][0] + 0.35, -12.2, 1)

  // West side. A white cornice at the north end, then a brick projection.
  wall(k, p[65], p[66], base, 7.4, red, (d) => {
    sash(k, 0.6, 3.75, 1.45, 2.2, { cols: 4 })
    sash(k, 0.6, 0.7, 1.45, 1.6, { cols: 4 })
    pipe(k, -d / 2 + 0.4, base, 6.6)
    k.box(0, 0.3, 0.02, d, 0.6 - 2 * base, 0.1, rubbed)
  })
  modillions(k, p[65], p[66], 7.35)
  k.at(p[65][0], 0, (p[65][1] + p[66][1]) / 2, -Math.PI / 2, () =>
    roundDormer(k, 0.4, -0.45, 7.75, 9.55, 1.6, 2.6)
  )
  const a = p[67],
    b = p[68],
    stages: Vec2[] = [
      [0.5, storey - 0.12],
      [storey + 0.1, eaves - 0.16],
      [eaves + 0.08, head - 0.3],
    ]
  wall(k, a, b, base, head, red, (d) => {
    for (const x of [-d / 2 + 0.35, -d / 2 + 1.1, 0, d / 2 - 1.1, d / 2 - 0.35]) pilaster(k, x, 0.5, stages)
    k.box(0, 0.25, 0.03, d, 0.5 - 2 * base, 0.16, rubbed)
    k.at(0, 0, 0.015, 0, () => wavy(k, 0, head + 0.65, { half: 3.2, rise: 2.7, broad: true }))
    for (const s of sides) sash(k, s * 2.45, 0.8, 1.5, 1.9)
  })
  for (const s of sides) {
    const z = (a[1] + b[1]) / 2 + s * 2.45,
      x = a[0]
    oriel(
      k,
      [
        [x, z - 1.3],
        [x - 0.72, z - 0.72],
        [x - 0.72, z + 0.72],
        [x, z + 1.3],
      ],
      [
        { foot: 3.4, sill: 4.3, head: 6.3, top: 6.85 },
        { foot: 6.85, sill: 7.5, head: 9.3, top: 9.7 },
      ],
      1,
      [2, 4, 2]
    )
  }
  const north: [Vec2, Vec2] = [p[66], p[67]],
    south: [Vec2, Vec2] = [b, [w + 0.4, b[1]]]
  wall(k, ...north, base, head, red, () => {
    sash(k, 0, 4.1, 0.6, 2, { cols: 2 })
    sash(k, 0, 7.7, 0.6, 1.7, { cols: 2 })
  })
  wall(k, [w, p[66][1]], [w - 0.02, p[66][1] - 0.02], 7, head, red)
  wall(k, ...south, base, head, red)
  const round: Vec2[] = [p[66], a, b, [w + 0.4, b[1]]]
  string(k, round, storey)
  string(k, round, eaves)
  crown(k, [[w + 1.6, p[66][1]], a, b, [w + 1.6, b[1]]], head)
  wall(k, [w + 1.7, p[66][1]], p[66], 7.4, head, red)
  wall(k, [w + 0.4, b[1]], [w + 1.7, b[1]], 7.4, head, red)
  parapet(k, a, b, head, rail, [-4.5, 4.5])
  parapet(k, [w + 1.7, p[66][1]], a, head, rail)
  parapet(k, b, [w + 1.7, b[1]], head, rail)
  roof(
    k,
    'x',
    a[0] + 0.25,
    w + 5.6,
    [
      [a[1] + 0.25, 10],
      [(a[1] + b[1]) / 2, 12.45],
      [b[1] - 0.25, 10],
    ],
    { floor: 9.6, caps: [tile, tile] }
  )

  // South part and the low bay at the corner.
  wall(k, p[0], p[1], base, 7.4, red, (d) => {
    sash(k, 0, 0.9, 1.25, 1.95)
    sash(k, 0, 4.35, 1.25, 1.95)
    pipe(k, d / 2 - 0.3, base, 6.6)
  })
  modillions(k, [w, b[1]], p[1], 7.35)
  const corner: Vec2[] = [p[1], p[7]]
  wall(k, [p[1][0], s], [p[7][0], s], base, 8.4, red, (d) => {
    for (const x of [-0.3, 2.3, 4.2]) {
      sash(k, x, 4.35, 1.2, 1.95)
      sash(k, x, 7.45, 1.2, 1.5)
      sash(k, x, 0.9, 1.2, 2)
    }
    sash(k, -3.2, 4.75, 1.4, 1.65)
    k.box(0, 0.3, 0.02, d, 0.6 - 2 * base, 0.1, rubbed)
    panel(
      k,
      [
        [-d / 2, 7.4, 0.012],
        [-d / 2 + 2.6, 7.4, 0.012],
        [-d / 2 + 2.6, 10.2, 0.012],
        [-d / 2, 7.9, 0.012],
      ],
      red,
      [0, 0, 1]
    )
    k.box(1.3, 9.3, -0.17, d - 2.6, 1.8, 0.34, red)
    wavy(k, -0.13, 10.2, { half: 2.62, rise: 2.7 })
    wavy(k, 4.75, 10.2, { half: 2.26, rise: 2.5 })
  })
  string(k, corner, storey)
  const bay = p.slice(2, 7)
  for (let i = 1; i < bay.length; i++)
    side(k, bay[i - 1], bay[i], (d) => {
      k.box(0, (base + 0.9) / 2, -0.09, d, 0.9 - base, 0.18, rubbed)
      k.box(0, 3.3, -0.09, d, 0.8, 0.18, white)
      panes(k, 0, 0.9, d, 2.05, d > 0.8 ? 2 : 2, 4, { rail: 0.5, cill: false, frame: 0.08 })
    })
  girdle(k, bay, 3.72, 0.14, 0.16, white)
  girdle(k, bay, 0.88, 0.1, 0.1, dusky)
  const tip: [number, number, number] = [(p[2][0] + p[6][0]) / 2, 4.5, s + 0.05]
  for (let i = 1; i < bay.length; i++)
    panel(k, [[bay[i - 1][0], 3.78, bay[i - 1][1]], [bay[i][0], 3.78, bay[i][1]], tip], lead, [0, 1, 0])

  // Main roof: steep sides with a lead flat, two ridges at the south end.
  const slope: Vec2[] = [
    [w - 0.42, 7.5],
    [w + 5.05, 12.4],
    [e - 4.5, 12.4],
    [e - 0.6, 7.6],
  ]
  roof(k, 'z', n + 3.6, back - 0.2, slope, { floor: 7, caps: [tile, tile] })
  roof(
    k,
    'z',
    back - 0.3,
    s - 0.25,
    [
      [w - 0.42, 7.5],
      [w + 5.3, 12.1],
      [w + 7.9, 10.4],
      [w + 10.3, 11.8],
      [p[8][0] + 1.6, 10.2],
    ],
    { floor: 7, caps: [tile, red] }
  )
  // Short roofs behind the two northern gables and the court gable.
  const gable = (x: number, half: number, y: number, ridge: number) =>
    roof(
      k,
      'z',
      n + 0.3,
      n + 6,
      [
        [x - half, y],
        [x, ridge],
        [x + half, y],
      ],
      { floor: 7 }
    )
  gable((e + w) / 2 + 4.25, 3.1, 8.6, 11.3)
  roof(
    k,
    'z',
    n + 0.3,
    n + 6,
    [
      [w - 0.42, 7.5],
      [(e + w) / 2 - 3.15, 12.4],
      [(e + w) / 2 + 1.1, 8.6],
    ],
    { floor: 7, caps: [red, undefined] }
  )
  // Boarded soffit under the tiles on the court side.
  k.box(p[61][0] + 0.2, 6.4, (p[62][1] + back) / 2, 0.48, 0.07, back - p[62][1], '#5d5348')
  roof(
    k,
    'x',
    e - 5,
    e - 0.3,
    [
      [n + 0.4, 8.6],
      [(n + p[63][1]) / 2, 11.9],
      [p[63][1] - 0.4, 8.6],
    ],
    { floor: 7 }
  )
  wall(k, [e, p[63][1]], [e - 2.4, p[63][1]], 6.4, 8.7, red)
  roof(
    k,
    'x',
    e - 5,
    p[61][0] + 0.45,
    [
      [p[62][1] - 0.2, 8.55],
      [p[62][1] + 0.05, 8.6],
    ],
    { floor: 6.4, caps: [undefined, tile] }
  )
  // Lower eave over the dormer.
  panel(
    k,
    [
      [p[61][0] + 0.42, 6.42, p[62][1]],
      [p[61][0] + 0.42, 6.42, back + 0.6],
      [e - 2.3, 9.75, back + 0.6],
      [e - 2.3, 9.75, p[62][1]],
    ],
    tile,
    [0.5, 0.8, 0]
  )
}

// Wide tile-cheeked dormer that breaks the eave on the court side. `turn`
// is 1 for a face to the east and -1 for one to the west.
function dormer(k: Kit, x: number, z: number, turn: number) {
  k.at(x, 0, z, (turn * Math.PI) / 2, () => {
    k.box(0, 7.55, -1.1, 2, 2.3, 2.2, tile)
    k.box(0, 7.55, -0.035, 1.96, 2.26, 0.1, white)
    sash(k, 0, 6.62, 1.8, 1.88, { cols: 4, flat: true, trim: false })
    k.box(0, 6.5, 0.06, 2.06, 0.12, 0.2, white)
    roof(
      k,
      'z',
      -3.4,
      0.4,
      [
        [-1.3, 8.6],
        [0, 9.35],
        [1.3, 8.6],
      ],
      { floor: 8.6, caps: [undefined, tile] }
    )
    k.box(0, 8.58, -0.4, 2.6, 0.08, 1.5, white)
  })
}

// East wing. Above the buttery on the avenue side, with two gables there
// and two more over the roof terrace.
export function eastWing(k: Kit, p: Vec2[], base: number) {
  const w = p[53][0],
    inner = p[55][0],
    e = p[52][0],
    n = p[53][1],
    s = -4.1
  const centre = (w + e) / 2
  // Local x runs west here, as one looks south from the avenue.
  wingEnd(
    k,
    [e, p[52][1]],
    p[53],
    base,
    3.9,
    8.35,
    [
      [centre - 42.2, 2.6, 2.7, 10],
      [centre - 37, 2.6, 2.7, 10],
    ],
    [
      [centre - 42.3, 7.25, 1.05, 1.5, 4],
      [centre - 37.75, 7.25, 0.95, 1.5, 4],
      [centre - 36.45, 7.25, 0.95, 1.5, 4],
      [centre - 32.6, 7.1, 0.8, 1, 2],
      [centre - 44.2, 4.35, 0.8, 1.15, 3],
      [centre - 42.5, 4.35, 0.8, 1.15, 3],
      [centre - 40.8, 4.35, 0.8, 1.15, 3],
      [centre - 38.2, 4.35, 0.8, 1.15, 3],
      [centre - 36.5, 4.35, 0.8, 1.15, 3],
      [centre - 34.4, 4.35, 0.8, 1.15, 3],
      [centre - 32.4, 4.35, 0.8, 1.15, 3],
    ],
    [centre - 39.6]
  )
  side(k, [e, n], [w, n], () => k.box(centre - 39.6, 10.02, -0.1, 0.5, 0.12, 0.44, dusky))
  string(k, [[e, p[52][1]], p[53], p[54]], 6.62)
  // West side to the court, the mirror of the other wing.
  wall(k, p[53], p[54], base, 8.7, red, (d) => {
    for (const [x, y, u, h] of [
      [-1.6, 7.05, 0.8, 1.2],
      [-0.6, 7.05, 0.8, 1.2],
      [1.5, 7.05, 1.2, 1.1],
      [-1.7, 4.35, 0.78, 1.35],
      [-0.75, 4.35, 0.78, 1.35],
      [1.5, 4.2, 1.2, 1.35],
      [-0.9, 0.95, 0.85, 1.65],
      [0.9, 0.95, 0.85, 1.65],
    ])
      sash(k, x, y, u, h, { cols: u > 1 ? 4 : 2, rows: 3 })
    wavy(k, 0, 8.7, { half: d / 2, rise: 3.5, broad: true })
    pipe(k, d / 2 - 0.25, base, 7.9)
  })
  wall(k, p[54], p[55], base, 8.7, red)
  wall(k, p[55], [inner, back], base, 6.5, red, () => {
    sash(k, 1.6, 3.95, 1.15, 1.7)
    sash(k, -1.8, 3.95, 1.15, 1.7)
  })
  dormer(k, inner - 0.35, -12.4, -1)
  roof(
    k,
    'x',
    w + 0.3,
    w + 6,
    [
      [n + 0.3, 8.6],
      [(n + p[54][1]) / 2, 11.3],
      [p[54][1] - 0.2, 8.6],
    ],
    { floor: 7, caps: [undefined, undefined] }
  )
  wall(k, [w + 2.6, p[54][1]], [inner, p[54][1]], 6.4, 8.7, red)
  k.box(inner - 0.2, 6.4, (p[55][1] + back) / 2, 0.48, 0.07, back - p[55][1], '#5d5348')
  k.box(e + 0.16, 7.72, (n + s) / 2, 0.42, 0.07, s - n - 0.6, '#5d5348')
  // Two ridges run through the wing, with a flat between them.
  roof(
    k,
    'z',
    n + 0.3,
    s - 0.25,
    [
      [inner - 0.42, 6.42],
      [37.1, 12.05],
      [39.45, 10.35],
      [41.9, 12.1],
      [e + 0.35, 7.75],
    ],
    { floor: 6.4, caps: [red, red] }
  )
  deck(k, 38.2, 40.9, -16.6, -9, 12.42)
  for (const [z, t] of [
    [-16.6, -1],
    [-9, 1],
  ])
    panel(
      k,
      [
        [37.2, 10.2, z],
        [41.8, 10.2, z],
        [40.9, 12.42, z],
        [38.2, 12.42, z],
      ],
      tile,
      [0, 0, t]
    )
  for (const [x, u, t] of [
    [38.2, 37.2, -1],
    [40.9, 41.8, 1],
  ])
    panel(
      k,
      [
        [x, 12.42, -16.6],
        [x, 12.42, -9],
        [u, 12, -9],
        [u, 12, -16.6],
      ],
      tile,
      [t, 1, 0]
    )
  // Wall over the roof terrace.
  const edge = p[21][0]
  wall(k, [edge - 0.2, s], [e, s], 6.7, 8.2, red, (d) => {
    const left = -d / 2 - edge + 0.2
    k.box(left + 39.3, 9.25, -0.17, 8.9, 2.1, 0.34, red)
    for (const x of [37.1, 41.8]) {
      sash(k, left + x, 7.35, 1.3, 1.95)
      wavy(k, left + x, 10.25, { half: 2.2, rise: 2.65, broad: true, plaque: false })
    }
    k.box(left + 39.3, 10.27, -0.14, 9, 0.09, 0.42, dusky)
    k.box(0, 7.02, 0.03, d, 0.16, 0.1, rubbed)
  })
  // East side above the flat roof of the kitchens.
  wall(k, [e, s], [e, p[52][1]], base, 7.8, red, (d) => {
    for (let i = 0; i < 5; i++) k.box(d * ((i + 0.5) / 5 - 0.5), 7.75, 0.1, 0.4, 0.1, 0.3, dusky)
  })
  for (const z of [-18.4, -13.2])
    k.at(e - 1.6, 0, z, Math.PI / 2, () => {
      k.box(0, 9.6, -0.6, 1.8, 1.7, 1.5, tile)
      k.box(0, 9.6, 0.14, 1.4, 1.2, 0.05, 'glass:#354153')
      k.box(0, 10.5, -0.5, 2.1, 0.12, 1.9, lead)
    })
}
