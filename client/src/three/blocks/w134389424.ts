import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  archRing,
  door,
  eavesBoard,
  lintel,
  onFront,
  opening,
  pipe,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Looking west from the bend. The red and dark doors, the replacement top light,
// arched gate and dark foot of the brickwork are in https://www.geograph.org.uk/photo/8298206
// (9 April 2026). The white front opposite the bend shows in /photo/8298205.
const eaves = 6.1,
  top = 7.9
const slate = coat('slate:#616164')
const white = '#edece6',
  iron = '#292827'
const brick = ['gault:#ab9577', 'gault:#ad967c', 'gault:#b19c81', 'gault:#a68e73']
const doors = [
  '#334239',
  '#25303a',
  '#5d3737',
  '#344754',
  '#9e2730',
  '#272832',
  '#e9e6df',
  '#4b3432',
  '#374637',
  '#41515e',
  '#272729',
  '#e9e7dd',
  '#43494c',
  '#58523f',
  '#5e3232',
  '#364043',
  '#4c6065',
  '#283139',
  '#375658',
  '#3d3237',
]

// Most of the 100 frames are seen obliquely, through the actual brick reveals.
// Keep the rails and meeting stiles in the plane of each sash.
function windowIn(k: Kit, o: Opening, seed: number, split: boolean, hopper = false) {
  const { x, w, low, top, deep } = o
  const l = x - w / 2,
    r = x + w / 2,
    z = -deep
  const y = low + (top - low) * (hopper ? 0.68 : 0.5)
  sheet(k, l, r, low, top, z, white)
  sheet(k, l + 0.065, r - 0.065, low + 0.07, y - 0.035, z + 0.008, room(seed))
  sheet(k, l + 0.065, r - 0.065, y + 0.035, top - 0.07, z + 0.019, room(seed + 1))
  if (split) sheet(k, x - 0.014, x + 0.014, low + 0.07, top - 0.07, z + 0.024, white)
  if (hopper) {
    const angle = 0.53,
      h = top - y - 0.055
    const out = z + h * Math.sin(angle),
      edge = top - 0.045 - h * Math.cos(angle)
    const pane = room(seed + 2)
    k.tri([l + 0.06, edge, out], [r - 0.06, edge, out], [r - 0.06, top - 0.045, z], pane)
    k.tri([l + 0.06, edge, out], [r - 0.06, top - 0.045, z], [l + 0.06, top - 0.045, z], pane)
    for (const u of [l + 0.06, r - 0.06])
      k.box(u, (top - 0.045 + edge) / 2, (z + out) / 2, 0.045, h, 0.04, white, -angle)
    k.box(x, edge, out, w - 0.08, 0.045, 0.05, white)
  }
  // Bed the sill above the brick face at the foot of the reveal.
  sill(k, { ...o, low: low + 0.012 }, '#dad8d1', 0.077, 0.083, 0.052)
}

function hangingBowl(k: Kit, x: number, y: number) {
  k.box(x, y + 0.54, 0.14, 0.024, 0.029, 0.32, iron)
  for (const side of [-1, 1]) k.rod(x + side * 0.142, y, 0.28, x, y + 0.54, 0.28, 0.009, iron, 4)
  k.cyl(x, y, 0.28, 0.16, 0.085, 0.135, '#52382d', 8)
  k.cyl(x, y + 0.07, 0.28, 0.17, 0.17, 0.025, iron, 8)
  k.cyl(x, y + 0.107, 0.28, 0.092, 0.155, 0.078, 'foliage:#5a673d', 7)
}

function house(k: Kit, s: Site, i: number, start: number, width: number) {
  const [d, a, b, c] = s.ring
  const right = i % 2 === 0
  const x = right ? width - 0.85 : 0.85
  const win = right ? 1.3 : width - 1.3
  const step = s.grade(start + x, 0.19) + 0.103
  const head = step + 2.33
  const frame = i === 3 || i === 17 ? coat('painted:#e6e3db') : coat(brick[i % 4])
  const entry = opening(x, 0.98, step, head, 0.18, white)
  const windows = [
    opening(win, 1.13, head - 1.54, head, 0.125, white),
    opening(win, 1.04, 3.99, 5.52, 0.117, white),
    opening(x, 0.95, 3.99, 5.52, 0.117, white),
  ]
  const p = along(a, b, start),
    q = along(a, b, start + width)
  wall(
    k,
    s,
    p,
    q,
    {
      tops: eaves,
      phase: start,
      bands: [
        [step + 0.24, coat('gault:#736455')],
        [99, frame],
      ],
      ops: [entry, ...windows],
    },
    () => {
      sheet(k, x - 0.49, x + 0.49, step, head, -0.192, iron)
      door(k, entry, {
        paint: doors[i],
        frame: white,
        over: i === 4 || i === 5 ? 0 : 0.265,
        kind: i === 4 || i === 14 ? 'glazed' : 'panels',
        step: '#948c7a',
      })
      lintel(k, entry, white, 0.3, 0, 0.14)
      windows.forEach((o, j) => {
        windowIn(k, o, i * 9 + j * 2, ![2, 4, 5, 6, 10, 15, 17].includes(i), i === 4 && j === 2)
        lintel(k, o, white, j ? 0.225 : 0.29, 0, 0.13)
      })
      if (right) pipe(k, 0.072, s.foot(p, q), eaves - 0.12, 0.068, iron)
      if (i === 4 || i === 6 || i === 7) hangingBowl(k, x + (right ? -0.72 : 0.72), step + 1.94)
    }
  )

  // Keep the north and south walls on their own surveyed lines.
  const back = (u: number) => along(c, d, Math.hypot(d[0] - c[0], d[1] - c[1]) * (1 - u / s.width))
  const left = back(start + width),
    end = back(start)
  const low = s.grade(...along(left, end, width - x)) + 0.1
  const kitchen = opening(width - win, 1.31, low + 0.86, low + 2.17)
  const bedroom = opening(width - win, 1.13, 3.94, 5.37)
  const garden = opening(width - x, 0.92, low, low + 2.17)
  const yard = coat(brick[(i + 2) % 4])
  wall(
    k,
    s,
    left,
    end,
    { tops: eaves, phase: -start - width, bands: [[99, yard]], ops: [kitchen, bedroom, garden] },
    () => {
      windowIn(k, kitchen, i + 1, true)
      windowIn(k, bedroom, i + 6, i % 3 === 0)
      const l = garden.x - 0.46,
        r = garden.x + 0.46
      sheet(k, l, r, low, garden.top, -garden.deep, i % 3 === 1 ? '#e3dfd6' : doors[i])
      sheet(k, l + 0.095, r - 0.095, low + 0.89, garden.top - 0.09, -garden.deep + 0.012, room(i))
      sill(k, { ...garden, low: low + 0.012 }, '#9d9686', 0.1, 0.15, 0.03)
      if (!right) pipe(k, 0.17, s.foot(left, end), eaves - 0.13, 0.07, iron)
    }
  )
}

function gate(k: Kit, s: Site, start: number, width: number) {
  const [d, a, b, c] = s.ring
  const length = Math.hypot(d[0] - c[0], d[1] - c[1])
  const l = along(c, d, length * (1 - (start + width) / s.width))
  const r = along(c, d, length * (1 - start / s.width))
  const x = width / 2,
    low = s.grade(start + x, 0.08)
  const o = { ...opening(x, 0.95, low, low + 2.3, 0.23), round: true }
  const bands: [number, ReturnType<typeof coat>][] = [[99, coat(brick[1])]]
  wall(
    k,
    s,
    along(a, b, start),
    along(a, b, start + width),
    { tops: eaves, bands, ops: [o], phase: start },
    () => {
      archRing(k, o, '#978064', 0.11, 0.065, 0.013)
      // The mapped building is solid. Set a closed timber gate just behind the arch.
      sheet(k, x - 0.475, x + 0.475, o.low, o.top, -o.deep, '#302925')
      for (let j = -2; j <= 2; j++) {
        const u = x + j * 0.155
        sheet(k, u - 0.007, u + 0.007, low, low + 1.98, -0.214, '#181616')
      }
      k.box(x - 0.34, low + 1.04, -0.19, 0.18, 0.045, 0.045, iron)
    }
  )
  const y = s.grade(...along(l, r, x))
  const rear = opening(x, 0.95, y, y + 2.05, 0.17)
  wall(k, s, l, r, { tops: eaves, bands, ops: [rear], phase: -start - width }, () => {
    sheet(k, x - 0.475, x + 0.475, y, rear.top, -rear.deep, '#49423c')
  })
}

function row(k: Kit, s: Site) {
  const [d, a, b, c] = s.ring
  // Twenty fronts with narrow yard entries after 3, 7, 13 and 17,
  // reading the council's 28 January 2015 cemetery plan from east to west.
  const passage = 1.24,
    width = (s.width - 4 * passage) / 20
  let start = 0
  for (let i = 0; i < 20; i++) {
    if ([3, 7, 13, 17].includes(i)) {
      gate(k, s, start, passage)
      start += passage
    }
    house(k, s, i, start, width)
    if (i % 2 === 1) {
      const x = start + width - (i === 19 ? 0.31 : 0)
      const h = top + (i % 3 === 0 ? 0.83 : 0.71)
      k.box(x, (h + 7.05) / 2, -3.08, 0.56, h - 7.05, 1.49, 'stock:#d9c19d')
      k.box(x, h - 0.18, -3.08, 0.65, 0.09, 1.56, 'stock:#baa68d')
      k.box(x, h - 0.04, -3.08, 0.7, 0.12, 1.64, 'stock:#ccba99')
      for (let j = 0; j < 4; j++) {
        const tall = (i + j) % 3 === 0 ? 0.49 : 0.37
        k.cyl(x, h + tall / 2, -3.62 + 0.36 * j, 0.101, 0.122, tall, j === 2 ? '#985943' : '#ba9271', 7)
      }
    }
    start += width
  }
  for (const [p, q] of [
    [b, c],
    [d, a],
  ]) {
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    const line: Vec2[] = [
      [0, eaves],
      [w / 2, top],
      [w, eaves],
    ]
    const plinth = s.grade(...along(p, q, w / 2)) + 0.36
    wall(
      k,
      s,
      p,
      q,
      {
        tops: line,
        bands: [
          [plinth, coat('gault:#736455')],
          [99, coat(brick[0])],
        ],
      },
      () => {
        verge(k, line, 0.014, '#58514e', 0.104, 0.06)
      }
    )
  }
  const east: Vec2 = [d[0] / 2, d[1] / 2],
    west: Vec2 = [(b[0] + c[0]) / 2, c[1] / 2]
  for (const [p, q, m, n] of [
    [a, b, west, east],
    [c, d, east, west],
  ]) {
    slope(
      k,
      s,
      [
        [p[0], eaves, p[1]],
        [q[0], eaves, q[1]],
        [m[0], top, m[1]],
        [n[0], top, n[1]],
      ],
      slate,
      eaves
    )
    eavesBoard(k, p, q, eaves, { trim: '#554b42', gutter: iron, out: 0.1, drop: 0.03 })
  }
  ridge(k, [east[0], top, east[1]], [west[0], top, west[1]], '#655950')
}

export default {
  id: 'w134389424',
  name: 'Norfolk Terrace opposite Blossom Street',
  view: [1290.9, -3.2, 1290, 5.393, 2.7],
  eaves,
  roofRise: top - eaves,
  mass(k, building) {
    onFront(k, building, 1, (s) => row(k, s))
    return true
  },
} satisfies BuildingDetail
