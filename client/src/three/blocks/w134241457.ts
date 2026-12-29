import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { coat, face, panel, sheet, type Point } from '../regional/homeFinish'
import {
  board,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { gravelUV, pave } from '../regional/placeParts'
import {
  chapelBins,
  chapelBoards,
  chapelDrive,
  chapelFence,
  chapelPoint,
  chapelPorch,
  chapelRails,
  hallPoint,
} from '../regional/sturtonHallsPlan'
import { floodlight, gableCoping, lid, pair } from '../regional/sturtonParts'
import { bin } from '../regional/tenisonTerraces'
import { fence } from '../regional/vineryWalls'
import { radialStock } from './radialStock'
import type { BuildingDetail } from './types'

// Cambridge Islamic College at 58 Sturton Street, built as a Methodist chapel
// and opened in 1954 in place of one bombed in 1941. Buff brick, a low porch
// between splayed cream jambs, and a stepped gable with one round-headed window.
// Seen on: https://www.geograph.org.uk/photo/5359491 (19 April 2017).
// West porch, boards and rails, N Chadwick, 14 April 2019 (CC BY-SA 2.0).
// https://www.geograph.org.uk/photo/6654631
// History: https://capturingcambridge.org/sturton-town/sturton-street/primitive-methodist-chapel/
// The front and the south side follow the photograph. The survey gives eaves at
// 4.75 m and the ridge at 6.85 m. The north side and the east gable repeat them
// as an estimate, and so does the kind of roof tile.
const brick = coat('gault:#b9ac99:#ab9f90:0.62'),
  tiles = coat('concrete:#4c4a48')
const mossy = '#6b614c',
  cream = '#dcc6ae',
  white = '#eceae2',
  iron = '#1d1c1c'
const wide = 7.9,
  back = -20.6,
  body = -chapelPorch.deep,
  /** The parapets of the two gables stand this far behind their faces. */
  thick = 0.36,
  eaves = 4.75,
  peak = 6.85,
  shoulder = 5.72,
  kneeler = 6.05,
  top = 7.6
const porch: Vec2 = [chapelPorch.from, chapelPorch.to],
  centre = 3.95
const bricks = (y = 99): [number, typeof brick][] => [
  [y, brick],
  [100, brick],
]

/** Stepped gable of a front that runs from X 0 to 7.9. Its middle stands forward by `out`. */
function gable(k: Kit, s: Site, z: number, low: number, out: number, ops: Opening[], paint: () => void) {
  const [l, r] = porch,
    w = r - l
  const line: Vec2[] = [
    [0, kneeler],
    [0.3, kneeler],
    [w / 2, top],
    [w - 0.3, kneeler],
    [w, kneeler],
  ]
  wall(k, s, [0, z], [l, z], { tops: shoulder, bands: bricks() })
  wall(k, s, [r, z], [wide, z], { tops: shoulder, bands: bricks(), phase: r })
  wall(
    k,
    s,
    [l, z + out],
    [r, z + out],
    { tops: line, bands: bricks(kneeler), ops, base: low, phase: l },
    paint
  )
  // Cheeks of the middle part and the backs of the parapets over the roof.
  for (const [a, b, y, from] of [
    [z + out, z, low, shoulder],
    [z + out, z - thick, shoulder, kneeler],
  ]) {
    if (a - b < 0.01) continue
    wall(k, s, [r, a], [r, b], { tops: from, bands: bricks(), base: y })
    wall(k, s, [l, b], [l, a], { tops: from, bands: bricks(), base: y })
  }
  const rear = z - thick
  wall(k, s, [l, rear], [0, rear], { tops: shoulder, bands: bricks(), base: eaves - 0.1 })
  wall(k, s, [wide, rear], [r, rear], { tops: shoulder, bands: bricks(), base: eaves - 0.1 })
  wall(k, s, [r, rear], [l, rear], { tops: line, bands: bricks(kneeler), base: eaves })
  for (const x of [0, wide]) {
    const ends: Vec2[] = x
      ? [
          [x, z],
          [x, rear],
        ]
      : [
          [x, rear],
          [x, z],
        ]
    // They stand on the side walls, which end at the eaves.
    wall(k, s, ends[0], ends[1], { tops: shoulder, bands: bricks(), base: eaves })
  }
  const deep = thick + out + 0.16,
    mid = z + (out - thick) / 2
  gableCoping(
    k,
    line.map(([x, y]): Vec2 => [x + l, y]),
    mid,
    0.15,
    deep,
    mossy
  )
  k.box(l - 0.05, kneeler + 0.075, mid, 0.12, 0.15, deep, mossy)
  k.box(r + 0.05, kneeler + 0.075, mid, 0.12, 0.15, deep, mossy)
  // Second course of the coping, set back under the first.
  gableCoping(
    k,
    line.map(([x, y]): Vec2 => [x + l, y - 0.07]),
    mid,
    0.07,
    deep - 0.08,
    '#8f8266'
  )
  for (const x of [l / 2, (r + wide) / 2]) {
    const c = x < centre ? x - 0.04 : x + 0.04
    k.box(c, shoulder + 0.07, z - thick / 2, 1.06, 0.14, thick + 0.18, mossy)
    k.box(c, shoulder - 0.03, z - thick / 2, 1.02, 0.07, thick + 0.1, '#8f8266')
  }
}

/** Round-headed window in white, set in a step of the brickwork. */
function roundWindow(k: Kit, { x, w, low, top }: Opening) {
  const r = w / 2 - 0.075,
    spring = top - w / 2,
    n = 14,
    z = -0.075
  panel(k, x - w / 2, x + w / 2, low, top, z, brick, 1)
  const at = (i: number, radius: number, d: number): Point => {
    const t = Math.PI * (i / n)
    return [x + radius * Math.cos(t), spring + radius * Math.sin(t), d]
  }
  // The jointed arch projects a little beyond the reveal. Keep the
  // semicircle clear above the springing apart from the centre bar.
  const arc = (radius: number) =>
    Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const [u, y] = at(n - i, radius, 0)
      return [u, y]
    })
  radialStock(k, arc(w / 2), arc(w / 2 + 0.117), coat('gault:#968976:#9f9586:0.57').tint, {
    front: 0.018,
    back: z,
    rim: 0,
  })
  const pane = 'glass:#73828e'
  sheet(k, x - r, x + r, low, spring, z + 0.01, pane)
  for (let i = 0; i < n; i++) {
    k.tri([x, spring, z + 0.01], at(i, r, z + 0.01), at(i + 1, r, z + 0.01), pane)
    const [a, b, c, d] = [
      at(i, r - 0.07, z + 0.06),
      at(i, r, z + 0.06),
      at(i + 1, r, z + 0.06),
      at(i + 1, r - 0.07, z + 0.06),
    ]
    k.tri(a, b, c, white)
    k.tri(a, c, d, white)
    for (const [e, f, by] of [
      [b, c, 1],
      [d, a, -1],
    ] as [Point, Point, number][]) {
      const [g, h]: Point[] = [
        [f[0], f[1], z],
        [e[0], e[1], z],
      ]
      k.tri(e, h, g, by > 0 ? white : '#c9c7bd')
      k.tri(e, g, f, by > 0 ? white : '#c9c7bd')
    }
  }
  for (const s of [-1, 1])
    k.box(x + s * (r - 0.035), (low + spring) / 2, z + 0.03, 0.07, spring - low, 0.06, white)
  k.box(x, (low + top - 0.1) / 2, z + 0.03, 0.035, top - low - 0.16, 0.035, white)
  for (let y = spring; y > low + 0.1; y -= 0.47) k.box(x, y, z + 0.028, 2 * r - 0.1, 0.03, 0.033, white)
}

function front(k: Kit, s: Site) {
  const [l, r] = porch
  const floor = s.grade(centre, 0.3) + 0.04
  const at = (x: number) => x - l
  const small = [-1.9, 1.9].map((d) => opening(at(centre + d), 0.54, 1.24, 2.22, 0.14))
  // The underside of the hood is almost level with the heads of the
  // flanking lights. Both have a small opening light above a tall pane.
  const way = opening(at(centre), 2.12, floor, 2.28, 0.62)
  wall(k, s, [l, 0], [r, 0], { tops: 3, bands: bricks(), ops: [...small, way] }, () => {
    for (const o of small) {
      lights(k, o, { frame: '#cec3ac', parts: 2, transom: o.top - 0.29, glass: 'glass:#9b9686' })
      k.box(o.x, o.low - 0.035, -0.022, o.w + 0.1, 0.07, 0.254, '#564d40')
    }
    // Rounded jambs run in from the face of the wall to the doors.
    const n = 8
    const paint = coat('render:' + cream)
    for (const t of [-1, 1]) {
      const arc = Array.from({ length: n + 1 }, (_, i): Vec2 => {
        const a = (i / n) * (Math.PI / 2)
        return [way.x + t * (1.06 - 0.38 * Math.sin(a)), 0.03 - 0.6 * (1 - Math.cos(a))]
      })
      const line = t < 0 ? arc : arc.slice().reverse()
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        const u = i * 0.09,
          light = (p: Vec2) => 1 + 0.35 * p[1]
        face(
          k,
          [
            [a[0], floor, a[1]],
            [b[0], floor, b[1]],
            [b[0], way.top, b[1]],
            [a[0], way.top, a[1]],
          ],
          paint,
          [
            [u - 0.09, floor],
            [u, floor],
            [u, way.top],
            [u - 0.09, way.top],
          ],
          [light(a), light(b), light(b), light(a)]
        )
      }
      // Joints of the cast blocks.
      for (const y of [0.85, 1.65]) k.box(way.x + t * 1.0, floor + y, 0.012, 0.09, 0.012, 0.02, '#b7a18b')
    }
    const leaves: Opening = { ...way, w: 1.38, low: floor + 0.02, top: way.top - 0.065 }
    pair(k, leaves, '#f6efe6', '#dcd0c0')
    // Timber lining and planted stops, just inside the curved jambs.
    k.box(way.x, leaves.top + 0.032, -0.542, 1.38, 0.066, 0.154, '#b5a18c')
    k.box(way.x, leaves.top - 0.008, -0.458, 1.36, 0.05, 0.028, '#dfcdb1')
    for (const s of [-1, 1]) {
      k.box(way.x + s * 0.648, (leaves.top + floor) / 2, -0.512, 0.066, leaves.top - floor, 0.11, '#e1cfb8')
      const x = leaves.x + (s * leaves.w) / 4
      const mid = (leaves.low + 0.79 + leaves.top - 0.2) / 2
      const height = leaves.top - leaves.low - 0.99
      const z = -leaves.deep + 0.073
      k.box(x, mid, z, 0.423, height, 0.022, '#ebe2d8')
      for (const side of [-1, 1]) {
        k.box(x + side * 0.218, mid, z + 0.018, 0.036, height, 0.029, white)
        k.box(x, mid + (side * height) / 2, z + 0.018, 0.47, 0.034, 0.029, white)
      }
    }
    // Pale plaque outside the right-hand window. Its text is illegible.
    const plaque = r - l - 0.405
    k.box(plaque, 1.49, 0.018, 0.53, 0.404, 0.046, 'honedStone:#998c7b')
    k.box(plaque, 1.49, 0.053, 0.51, 0.386, 0.027, 'honedStone:#fffcf5')
    for (const side of [-1, 1])
      for (const end of [-1, 1])
        k.cyl(
          plaque + 0.222 * side,
          1.49 + end * 0.159,
          0.069,
          0.011,
          0.011,
          0.012,
          'metal:#74675a',
          6,
          Math.PI / 2
        )
    k.box(way.x, floor, -0.2, 2.1, 0.06, 0.75, '#8c867b')
    // Slab over the doors with a dark edge, and the lamp below it.
    k.box(way.x, way.top + 0.095, 0.02, 2.36, 0.19, 0.66, 'enamel:#586679')
    k.box(way.x, way.top + 0.197, 0.02, 2.4, 0.024, 0.7, 'metal:#8a8e8e')
    k.ball(way.x - 0.2, way.top - 0.019, 0.1, 0.17, 0.06, 0.1, '#d9c7a8')
    k.box(way.x + 1.42, 2.02, 0.06, 0.12, 0.28, 0.12, '#f0eee6')
    k.box(way.x + 1.42, 1.87, 0.06, 0.12, 0.08, 0.12, '#2b2928')
    floodlight(k, 0.35, 2.66, 0)
  })
  wall(k, s, [r, 0], [r, body], { tops: 3, bands: bricks(), phase: 0.3 }, () => {
    k.box(0.12, 2.86, 0.05, 0.14, 0.12, 0.1, iron)
  })
  wall(k, s, [l, body], [l, 0], { tops: 3, bands: bricks(), phase: 0.3 })
  // Parapet with a heavy mossy coping.
  k.box(centre, 3.1, 0.0, r - l + 0.36, 0.2, 0.42, mossy)
  for (const x of [l, r]) k.box(x + (x < centre ? 0.01 : -0.01), 3.1, body / 2, 0.38, 0.2, -body, mossy)
  k.box(centre, 2.98, 0.03, r - l + 0.12, 0.05, 0.1, '#8f8266')
  lid(
    k,
    [
      [l, 0],
      [r, 0],
      [r, body + 0.1],
      [l, body + 0.1],
    ],
    3.04,
    coat('felt:#5a5b5a')
  )

  const round = opening(centre - l, 1, 3.02, 5.3, 0.075)
  gable(k, s, body, 2.95, 0.1, [{ ...round, round: true }], () => {
    roundWindow(k, round)
    // Iron cross and the conduit beside the south shoulder.
    k.box(round.x, 6.32, 0.03, 0.055, 0.58, 0.045, iron)
    k.box(round.x, 6.42, 0.03, 0.3, 0.055, 0.045, iron)
    for (const [x, y] of [
      [0, 6.62],
      [0, 6.03],
      [-0.16, 6.42],
      [0.16, 6.42],
    ])
      k.box(round.x + x, y, 0.03, x ? 0.03 : 0.09, x ? 0.09 : 0.03, 0.05, iron)
  })
  k.at(0, 0, body, 0, () => {
    const g = s.grade(7.4, body + 0.4)
    pipe(k, 7.02, 3.2, 5.9, 0.03, iron, 0.022)
    pipe(k, 7.22, 3.72, 4.85, 0.03, iron, 0.018)
    pipe(k, 7.3, 2.9, 3.72, 0.03, iron, 0.018)
    k.box(7.32, 3.74, 0.04, 1.2, 0.035, 0.035, iron)
    k.box(7.3, 3.66, 0.04, 1.16, 0.03, 0.03, iron)
    pipe(k, 0.62, 3.2, 4.65, 0.03, iron, 0.018)
    // Two cameras and a flood light on the shoulders.
    for (const [x, y] of [
      [0.6, 4.68],
      [7.24, 4.92],
    ]) {
      k.box(x, y, 0.09, 0.05, 0.05, 0.18, iron)
      k.box(x + (x < 4 ? -0.12 : 0.1), y, 0.18, 0.26, 0.09, 0.1, '#e4e3dd', 0, 0.4)
    }
    floodlight(k, 7.62, 3.64, 0)
    // Rainwater pipe of the porch roof.
    k.box(7.12, 2.52, 0.13, 0.24, 0.2, 0.2, white)
    pipe(k, 7.12, g + 0.08, 2.5, 0.12, white, 0.055)
    k.box(7.16, g + 0.12, 0.28, 0.36, 0.24, 0.3, '#6f6353')
  })
}

function sides(k: Kit, s: Site) {
  const long = body - back
  const at = [2.75, 5.45, 8.2, 10.85, 13.65]
  for (const south of [true, false]) {
    const [p, q]: Vec2[] = south
      ? [
          [wide, body],
          [wide, back],
        ]
      : [
          [0, back],
          [0, body],
        ]
    const ops = at.map((d) => opening(south ? d : long - d, 0.86, 0.6, 4.12, 0.12))
    wall(k, s, p, q, { tops: eaves, bands: bricks(), ops, phase: wide }, (w) => {
      for (const o of ops) {
        panel(k, o.x - o.w / 2, o.x + o.w / 2, o.low, 1.56, -0.12, brick, 0, 0.86)
        const pane = { ...o, low: 1.55 }
        lights(k, pane, { frame: white, parts: 2, bars: 5, glass: 'glass:#414c52' })
        k.box(o.x, 1.53, -0.03, o.w, 0.06, 0.18, '#6a5a45')
      }
      if (south) {
        k.box(15.3, 1.55, 0.02, 0.34, 0.62, 0.04, '#b9bcb8')
        k.box(10.9 - 1.3, 0.62, 0.02, 0.2, 0.42, 0.04, '#a3a49e')
        k.cyl(w - 1.4, 2.3, 0.08, 0.11, 0.11, 0.1, '#ecebe4', 12, Math.PI / 2)
      }
      for (const x of south ? [0.1, w - 0.1] : [w - 0.1, 0.1])
        pipe(k, x, s.foot(p, q) + 0.1, eaves - 0.15, 0.07, white, 0.04)
    })
    const [a, b]: Vec2[] = south
      ? [
          [wide, body - thick],
          [wide, back + thick],
        ]
      : [
          [0, back + thick],
          [0, body - thick],
        ]
    pitch(k, s, a, b, {
      eaves,
      run: wide / 2,
      rise: peak - eaves,
      out: 0.16,
      paint: tiles,
      trim: '#d9d8d1',
      gutter: white,
    })
  }
  ridge(k, [centre, peak, body - thick], [centre, peak, back + thick], '#45423f', 0.1)
  k.box(centre, peak + 0.2, -15.6, 0.5, 0.42, 0.5, '#8b8d8c')
  k.box(centre, peak + 0.43, -15.6, 0.64, 0.06, 0.64, '#6e7070')
}

function entranceRail(k: Kit, width: number, joined: boolean) {
  const paint = 'enamel:#252526'
  const count = Math.round(width / 0.15)
  for (const y of [0.18, 0.82]) k.box(width / 2, y, 0, width, 0.032, 0.042, paint)
  // One post at the right angle beside No. 60. The shorter iron bars
  // have a collar and a four-sided spear point above the top rail.
  for (let i = joined ? 1 : 0; i <= count; i++) {
    const x = (width * i) / count
    const post = !i || i === count
    const w = post ? 0.075 : 0.022
    const y = post ? 1.04 : 0.985
    k.box(x, y / 2, 0, w, y, w, paint)
    k.box(x, y - 0.057, 0, w + 0.038, 0.036, w + 0.038, paint)
    // Flared foot and shoulders of the spear, with a taller cap on each post.
    const shoulder = post ? 0.074 : 0.05
    k.cyl(x, y - 0.017, 0, shoulder, w * 0.48, 0.042, paint, 4)
    k.cyl(x, y + 0.066, 0, 0.002, shoulder, 0.126, paint, 4)
    if (post) k.box(x, 0.842, 0, 0.103, 0.064, 0.1, paint)
  }
}

/** Two boards in the April 2019 view. Only the name is legible. */
function nameBoard(k: Kit) {
  const frame = 'matte:#77422c'
  const edge = 'metal:#6d6a61'
  for (const s of [-1, 1]) {
    k.box(s * 0.526, 1.017, -0.041, 0.088, 2.2, 0.093, frame)
    k.box(s * 0.466, 1.73, 0.046, 0.01, 0.692, 0.008, edge)
    k.box(0, 1.73 + s * 0.346, 0.046, 0.942, 0.01, 0.008, edge)
  }
  k.box(0, 1.73, 0.013, 1.05, 0.8, 0.063, '#e5e2dd')
  // One opaque face lets the letters filter down with distance. A plain
  // roundel indicates the seal's position without reproducing its artwork.
  board(
    k,
    0,
    1.73,
    0.051,
    0.918,
    0.68,
    (c, width, height) => {
      c.fillStyle = '#e5e2dd'
      c.fillRect(0, 0, width, height)
      c.scale(width / 320, height / 236)
      c.fillStyle = c.strokeStyle = '#504e4c'
      c.lineWidth = 3
      for (const radius of [35, 42]) {
        c.beginPath()
        c.arc(88, 108, radius, 0, 2 * Math.PI)
        c.stroke()
      }
      c.textAlign = 'left'
      c.font = '500 22px Georgia, serif'
      for (const [i, line] of ['CAMBRIDGE', 'ISLAMIC', 'COLLEGE'].entries())
        c.fillText(line, 142, 83 + 25 * i, 145)
      c.fillRect(39, 169, 242, 1.6)
    },
    { scale: 360 }
  )
}

/** Gravel, a narrow grass verge under the rails and the flagged walk to the hall. */
function forecourt(k: Kit, s: Site) {
  const near = ([u, d]: Vec2): Vec2 => [u, -d]
  const fenceLine = chapelFence.map(near)
  const hall = (u: number, d: number) => s.local(hallPoint(u, d))
  const { left, right, front } = chapelDrive
  // Cut the pale crossing out of the gravel. It ends at the back of
  // the public footway, leaving the kerb and parked vehicles in place.
  const apron = -front - 0.09
  const pavement = 13.8
  // The short return at No. 60 stands in grass. Share the ragged edge
  // between this strip and the gravel, clear of the pale drive crossing.
  const [garden] = chapelRails[0][0]
  const verge: Vec2[] = [
    [garden, pavement],
    [garden, apron - 0.07],
    [garden + 0.38, apron + 0.05],
    [left - 0.56, apron - 0.04],
    [left - 0.2, apron - 0.01],
    [left, apron],
  ]
  pave(k, [...verge, [left, pavement]], 0.026, 'grass:#77804b')
  pave(
    k,
    [
      [-0.3, 1.05],
      [-0.3, pavement],
      ...verge,
      [right, apron],
      [right, pavement],
      [12.15, pavement],
      // Loose edge of the turning area against the lawn by the hall path.
      [12.15, 1.58],
      [11.63, 1.47],
      [11.3, 1.53],
      [10.17, 1.27],
      [9.6, 1.05],
    ],
    0.026,
    'looseGravel:#bdab98',
    gravelUV
  )
  for (const [x, d] of chapelBoards) rigid(k, k.ground(x, -d), () => k.at(x, 0, -d, 0, () => nameBoard(k)))
  terrain(k, () => {
    chapelRails.forEach(([a, b], i) => onEdge(k, near(a), near(b), (width) => entranceRail(k, width, i === 1)))
    const lay = (ring: Vec2[], y: number, finish: string) => k.convexGround(ring, y, finish)
    const slabs = 'flags:#b3aea2'
    lay(
      [
        [left, apron],
        [left, pavement],
        [right, pavement],
        [right, apron],
      ],
      0.032,
      slabs
    )
    // The path crosses the front of the porch and follows the south side to the blue door.
    lay(
      [
        [0, 0],
        [0, 1.05],
        [9.6, 1.05],
        [9.6, 0],
      ],
      0.032,
      slabs
    )
    lay(
      [
        [6.9, -2.1],
        [6.9, 0],
        [9.6, 0],
        [9.6, -2.1],
      ],
      0.032,
      slabs
    )
    const door = hall(-1.7, 1.9),
      far = hall(-0.1, 1.9),
      wall = hall(0, 0)
    lay(
      [
        [8.5, -2.1],
        [8.5, door[1]],
        [9.6, door[1]],
        [9.6, -2.1],
      ],
      0.032,
      slabs
    )
    lay([[7.9, wall[1]], [7.9, far[1]], far, wall], 0.034, slabs)
  })
  for (let i = 1; i < fenceLine.length; i++) fence(k, fenceLine[i], fenceLine[i - 1], 1.8, '#4b3a2f')
  // Wheeled bins and a clump of lavender by the north boundary.
  chapelBins.forEach(([u, v], i) => bin(k, u, -v, i ? '#2f5f9b' : '#5b3d74', Math.PI / 2))
  terrain(k, () => {
    for (let i = 0; i < 6; i++)
      k.ball(
        1.25 + (i % 3) * 0.24,
        0.2 + (i % 2) * 0.1,
        0.32 + (i % 2) * 0.16,
        0.2,
        0.22,
        0.2,
        ['foliage:#52663c', 'foliage:#66774a'][i % 2]
      )
  })
}

const model: BuildingDetail = {
  id: 'w134241457',
  name: 'Cambridge Islamic College',
  aliases: ['Former Sturton Street Methodist Church'],
  view: [...chapelPoint(6.4, -13.6), ...chapelPoint(4.2, 0.4), 3],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      front(k, s)
      sides(k, s)
      // East gable, seen from the yard behind.
      k.at(wide, 0, back, Math.PI, () => {
        const turned: Site = {
          ...s,
          foot: (p, q) => s.foot([wide - p[0], back - p[1]], [wide - q[0], back - q[1]]),
        }
        gable(k, turned, 0, eaves - 1.6, 0, [], () => {})
        wall(k, turned, [porch[0], 0], [porch[1], 0], { tops: eaves - 1.6, bands: bricks(), phase: porch[0] })
      })
      if (k.scope === 'district') forecourt(k, s)
    })
    return true
  },
}
export default model
