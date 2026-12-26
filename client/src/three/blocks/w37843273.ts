import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { rivar } from '../regional/ainsworthModelsPlan'
import { cheek, spears } from '../regional/ainsworthParts'
import {
  board,
  door,
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { boards, boundary, brickWall, paved } from '../regional/sturtonCorners'
import { boxAlong, lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Rivar House, 22 Sleaford Street: a tall gable of sooty brick with pale joints, white
// openings, a white bay and steps up to a black door. The flank to Rivar Place is painted
// white above a line of bare bricks.
// Seen on: https://capturingcambridge.org/sturton-town/sleaford-street/22-sleaford-street-2-10-cambridge/
// (online since June 2022). Openings are scaled from its two photographs, the roof follows
// the 2019 survey. The two walls behind are estimates.
const soot = coat('gault:#4b443b'),
  pale = coat('painted:#e4e0d8'),
  paint = coat('render:#eeece6'),
  bare = coat('gault:#5d5346'),
  slates = coat('slate:#55585f')
const white = '#eeece7',
  black = '#17181b',
  iron = '#1a1b1d'
const eaves = 7.2,
  peak = 10
const sooty: Bands = [[99, soot]],
  flank: Bands = [
    [0.86, pale],
    [1.12, bare],
    [99, pale],
  ]

/** Wedge of white stone with a face just before the wall. */
function head(k: Kit, o: Opening, high = 0.27) {
  const { x, w, top } = o
  const [a, b] = [w / 2 + 0.06, w / 2 + 0.17]
  k.tri([x - a, top, 0.03], [x + a, top, 0.03], [x + b, top + high, 0.03], white)
  k.tri([x - a, top, 0.03], [x + b, top + high, 0.03], [x - b, top + high, 0.03], white)
  k.box(x, top + high - 0.01, 0.015, 2 * b, 0.02, 0.03, dim(white, 0.94))
  k.box(x, top + 0.01, 0.014, 2 * a, 0.02, 0.028, dim(white, 0.7))
}

function front(k: Kit, s: Site) {
  const { x: at, wide, floor } = rivar.steps
  const way = opening(at, 0.98, floor + 0.03, 3.02, 0.22),
    first = [2.62, 6.7].map((x) => opening(x, 1.02, 4.02, 5.52, 0.2)),
    attic = opening(4.42, 0.92, 5.98, 7.32, 0.2)
  const middle = s.width / 2
  // The attic window stands clear of the two below it, so their courses may overlap.
  wall(
    k,
    s,
    [0, 0],
    [s.width, 0],
    {
      tops: [
        [0, eaves],
        [middle, peak],
        [s.width, eaves],
      ],
      bands: sooty,
      ops: [way, ...first, attic],
    },
    () => {
      door(k, way, { paint: black, frame: white, kind: 'panels', step: '#c9c5bb' })
      // Rows of small panels, as on the photographed leaf, and its brass.
      const z = 0.0495 - way.deep
      for (const e of [-1, 1]) sheet(k, at + e * 0.21 - 0.13, at + e * 0.21 + 0.13, way.low + 0.86, way.low + 1.02, z, '#26282c') // prettier-ignore
      k.ball(at - 0.33, way.low + 1.06, z + 0.03, 0.035, 0.035, 0.035, '#c9ccce')
      k.box(at, way.low + 1.07, z + 0.01, 0.24, 0.055, 0.014, '#b9bcbe')
      head(k, way, 0.32)
      for (const o of [...first, attic]) {
        sash(k, o, { frame: white, lights: 1 })
        head(k, o)
        sill(k, o, white, 0.08, 0.11, 0.1)
      }
      // Alarm box beside the door and the letter box with the number.
      k.box(7.72, 3.72, 0.05, 0.24, 0.3, 0.1, '#d8b63a')
      k.box(5.6, 1.62, 0.06, 0.3, 0.36, 0.12, black)
      board(
        k,
        5.6,
        1.66,
        0.123,
        0.18,
        0.14,
        (c, W, H) => {
          c.fillStyle = black
          c.fillRect(0, 0, W, H)
          c.fillStyle = '#d9d9d6'
          c.font = `600 ${H * 0.86}px "Gill Sans", "Trebuchet MS", sans-serif`
          c.fillText('22', W / 2, H * 0.54)
        },
        { scale: 600 }
      )
    }
  )
  bay(k, s)
  // Four steps between white cheeks.
  const n = 4,
    deep = rivar.steps.deep,
    ground = s.grade(at, deep) - 0.02,
    rise = (floor - ground) / n
  for (let i = 0; i < n; i++)
    k.box(at, ground + ((i + 1) * rise) / 2 - 0.06, (deep - (i * deep) / n) / 2, wide - 0.2, (i + 1) * rise + 0.12, deep - (i * deep) / n, i % 2 ? '#a19d94' : '#aba79e') // prettier-ignore
  for (const e of [-1, 1]) {
    const x = at + e * (wide / 2 - 0.06)
    const points: Vec2[] = [
      [0, ground - 0.1],
      [deep + 0.06, ground - 0.1],
      [deep + 0.06, ground + 0.34],
      [0.16, floor + 0.16],
      [0, floor + 0.16],
    ]
    cheek(k, x, 0.12, points, white)
    // Rail and two posts.
    k.rod(x, floor + 0.98, 0.1, x, ground + 1.12, deep, 0.022, iron, 6)
    k.rod(x, ground + 1.12, deep, x, ground + 1.02, deep + 0.16, 0.022, iron, 6)
    for (const [z, a, b] of [
      [0.14, floor + 0.14, floor + 0.95],
      [deep - 0.03, ground + 0.34, ground + 1.14],
    ])
      k.box(x, (a + b) / 2, z, 0.024, b - a, 0.024, iron)
  }
}
/** Canted bay of painted wood on dark brick, over the window of the basement. */
function bay(k: Kit, s: Site) {
  const plan: Vec2[] = [
    [1.18, 0],
    [1.62, 0.56],
    [3.2, 0.56],
    [3.64, 0],
  ]
  const bands: Bands = [
    [1.6, soot],
    [99, paint],
  ]
  for (let i = 1; i < 4; i++) {
    const main = i === 2
    const w = Math.hypot(plan[i][0] - plan[i - 1][0], plan[i][1] - plan[i - 1][1])
    const light = opening(w / 2, main ? 1.12 : 0.44, 1.76, 3.42, 0.1)
    const ops = main ? [light, opening(w / 2, 0.96, 0.06, 0.6, 0.12)] : [light]
    wall(k, s, plan[i - 1], plan[i], { tops: 3.86, bands, ops }, (wide) => {
      sash(k, light, { frame: white, lights: main ? 2 : 1 })
      k.box(wide / 2, 1.68, 0.03, wide + 0.06, 0.1, 0.12, white)
      // Panel over the glass and the cornice.
      k.box(wide / 2, 3.5, 0.012, wide - 0.1, 0.03, 0.024, dim(white, 0.92))
      k.box(wide / 2, 3.75, 0.05, wide + 0.1, 0.1, 0.13, white)
      k.box(wide / 2, 3.84, 0.08, wide + 0.15, 0.09, 0.19, white)
      if (!main) return
      sash(k, ops[1], { frame: white, lights: 2 })
      k.box(wide / 2, 0.7, 0.012, 1.24, 0.2, 0.03, white)
      // Flowers in a box on the sill.
      for (const [x, tint] of [
        [0.3, '#4f7040'],
        [0.46, '#b33a4e'],
        [1.12, '#58783f'],
        [1.3, '#c2596b'],
      ] as const)
        k.ball(x, 1.86, 0.1, 0.11, 0.1, 0.09, 'matte:' + tint)
      for (const x of [0.38, 1.2]) k.box(x, 1.77, 0.09, 0.4, 0.09, 0.13, '#3c3e41')
    })
  }
  lid(k, [[1.05, 0], [1.55, 0.7], [3.27, 0.7], [3.77, 0]], 3.888, coat('zinc:#6f757a')) // prettier-ignore
}

/** Kerb, railings, gate and the old wall along Rivar Place. */
function yard(k: Kit, s: Site) {
  const { steps, yard: deep, pier, gate, wall: old } = rivar
  const [l, r] = [steps.x - steps.wide / 2, steps.x + steps.wide / 2],
    end = pier.from[0]
  const flags: Vec2[] = [
    [-0.1, 0],
    [4, 0],
    [9.2, 0],
  ]
  paved(
    k,
    s,
    flags,
    flags.map(([x]): Vec2 => [x, 0.98]),
    'concrete:#aaa69b'
  )
  for (const [a, b] of [
    [0.06, l],
    [r, end - 0.1],
  ]) {
    const kerb = s.grade((a + b) / 2, deep) + 0.2
    boxAlong(k, [a, deep], [b, deep], kerb - 0.4, 0.4, 0.16, 0, white)
    spears(k, [a + 0.05, deep], [b - 0.05, deep], kerb, 0.82, iron)
  }
  const side = s.grade(0.06, 0.4) + 0.2
  boxAlong(k, [0.06, 0], [0.06, deep], side - 0.4, 0.4, 0.14, 0, white)
  spears(k, [0.06, 0.05], [0.06, deep - 0.06], side, 0.82, iron)
  boundary(k, s, gate, boards('#a2917a', 0.12))
  const ground = s.grade(end, 0.4)
  k.box(end, ground + pier.high / 2 - 0.1, 0.46, pier.deep, pier.high + 0.2, 0.92, white)
  k.box(end, ground + pier.high + 0.02, 0.46, pier.deep + 0.04, 0.05, 0.96, dim(white, 0.95))
  boundary(k, s, old, brickWall('brick:#6b4236', '#5f4034', { cap: 0.07, over: 0.012 }))
  onEdge(k, old.from, old.to, () => {
    const y = s.grade(old.from[0], -1) + 0.78
    k.box(0.95, y, 0.125, 1.16, 0.23, 0.02, '#e7e6e1')
    board(
      k,
      0.95,
      y,
      0.137,
      1.13,
      0.2,
      (c, W, H) => {
        c.fillStyle = '#e9e8e3'
        c.fillRect(0, 0, W, H)
        c.strokeStyle = c.fillStyle = '#1d1e20'
        c.lineWidth = H * 0.03
        c.strokeRect(H * 0.05, H * 0.05, W - H * 0.1, H * 0.9)
        c.font = `600 ${H * 0.66}px "Gill Sans", "Trebuchet MS", sans-serif`
        c.fillText('RIVAR PLACE', W / 2, H * 0.55, W * 0.92)
      },
      { scale: 620 }
    )
  })
}

function sides(k: Kit, s: Site) {
  const [back, far, , near] = s.ring
  wall(k, s, near, back, { tops: eaves, bands: flank, phase: 9 }, (w) => {
    // Lamp shining up and down, and its bracket.
    k.box(1.05, 2.72, 0.04, 0.09, 0.2, 0.08, '#26282a')
    k.cyl(1.05, 2.78, 0.12, 0.05, 0.05, 0.3, '#26282a', 10)
    for (const y of [2.625, 2.935]) k.cyl(1.05, y, 0.12, 0.036, 0.036, 0.012, '#f3cf8a', 10)
    pipe(k, w - 0.1, s.foot(near, back) + 0.1, eaves - 0.2, 0.09, iron, 0.045)
  })
  const [bath, stair] = [opening(3.4, 0.7, 4.5, 5.6, 0.12), opening(5.6, 0.8, 2.7, 4, 0.12)]
  wall(k, s, far, [0, 0], { tops: eaves, bands: sooty, ops: [bath, stair], phase: 20 }, () => {
    for (const o of [bath, stair]) {
      sash(k, o, { frame: white, lights: 1 })
      sill(k, o, white)
    }
  })
  const wide = Math.hypot(far[0] - back[0], far[1] - back[1])
  const rear = [
    opening(2.4, 1.05, 4, 5.4, 0.12),
    opening(6.6, 1.05, 4, 5.4, 0.12),
    opening(4.5, 0.9, 6, 7.2, 0.12),
    opening(2.6, 1.2, 1.2, 2.7, 0.12),
  ]
  const exit = opening(6.5, 0.95, s.grade(4, -11) + 0.05, 2.3, 0.14)
  wall(
    k,
    s,
    back,
    far,
    {
      tops: [
        [0, eaves],
        [wide / 2, peak],
        [wide, eaves],
      ],
      bands: [[99, coat('gault:#8f8064')]],
      ops: [...rear, exit],
      phase: 32,
    },
    () => {
      for (const o of rear) {
        sash(k, o, { frame: white, lights: 2 })
        head(k, o, 0.22)
        sill(k, o, white)
      }
      door(k, exit, { paint: black, frame: white, kind: 'glazed' })
    }
  )
}

function roof(k: Kit, s: Site) {
  const [back, far, , near] = s.ring
  const middle = s.width / 2,
    rise = peak - eaves,
    deep = 10.41
  const top: [number, number, number][] = [
    [middle, peak, 0.06],
    [(back[0] + far[0]) / 2, peak, -deep - 0.06],
  ]
  // The east wall runs a little askew, so both slopes take their length from the ridge.
  pitch(k, s, near, back, { eaves, run: middle, rise, out: 0.18, ends: [0.05, 0.05], paint: slates })
  pitch(k, s, far, [0, 0], { eaves, run: middle, rise, out: 0.18, ends: [0.05, 0.05], paint: slates })
  for (const [p, q] of [
    [near, back],
    [far, [0, 0]],
  ] as [Vec2, Vec2][])
    eavesBoard(k, p, q, eaves, { trim: iron, gutter: iron, out: 0.18, drop: 0.12, ends: [0.03, 0.03] })
  ridge(k, top[0], top[1], '#4b4d52', 0.09)
  const lip = eaves - 0.14
  // Pale mortar under the slates of the two gables.
  verge(k, [[-0.16, lip], [middle, peak - 0.02], [s.width + 0.16, lip]], 0.03, '#8f897d', 0.09, 0.06) // prettier-ignore
  onEdge(
    k,
    back,
    far,
    (w) =>
    verge(k, [[-0.16, lip], [w / 2, peak - 0.02], [w + 0.16, lip]], 0.03, '#8f897d', 0.09, 0.06) // prettier-ignore
  )
}

const model: BuildingDetail = {
  id: 'w37843273',
  name: 'Rivar House',
  aliases: ['22 Sleaford Street'],
  view: [1651, 36.7, 1657.3, 41.5, 3.7],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      front(k, s)
      sides(k, s)
      roof(k, s)
      if (k.scope === 'district') yard(k, s)
    })
    return true
  },
}
export default model
