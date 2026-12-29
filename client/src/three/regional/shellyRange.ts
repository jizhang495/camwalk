import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { later, type Kit } from '../kit'
import { clump } from '../plants'
import { length } from '../streetPlan'
import { archBricks, downpipe, onLine, side, soldiers, type Item } from './catharineParts'
import { door, onEdge, ridge, sash, sill, slope, stack, type Opening, type Site } from './gwydirParts'
import { coat, face, panel, shaded, type Point } from './homeFinish'
import { level, terrace } from './places/plans/shellyTerrace'

// John Sutton, Down Shelly Row, 23 March 2024.
// https://www.geograph.org.uk/photo/7732699
// The first division in the map falls between the white and red doors.
// Keep both halves of that pale pair and the run of slate on one datum.
// EA 1 m returns reach 21.6–22.2 m over the Cam at the ridge and about
// 19 m at the long rear eaves. Openings, pots and rear details estimated.
const cream = coat('painted:#d6d0ac')
const buff = coat('render:#c8c1ab')
const stock = coat('gault:#ae9a72:#a19373:0.85')
const soot = coat('gault:#88775d:#796d5b:0.79')
const plinth = coat('render:#49463e')
const slate = coat('slate:#46494e')
const white = '#e6e4da'
const iron = '#323232'
const run = 2.85
const high = 21.87
const eaves = 20.5
const backSlope = 0.64

// Positions along the frontage, including the paint break within w130065923.
const fronts = [
  { door: 3.97, sash: 2.36, paint: '#dad9d4', wall: cream, head: 17.96, upper: 20.01 },
  { door: 6.32, sash: 8.05, paint: '#91383d', wall: cream, head: 17.85, upper: 19.96 },
  { door: 13.17, sash: 10.96, paint: '#397956', wall: buff, head: 17.92, upper: 19.87 },
  { door: 15.26, sash: 16.9, paint: '#434640', wall: stock, head: 17.64, upper: 19.79 },
  { door: 21.52, sash: 19.94, paint: '#e0ded2', wall: stock, head: 17.39, upper: 19.59 },
]

function windowBox(k: Kit, { x, w, low }: Opening, first: boolean) {
  const wood = first ? '#806f51' : '#5e4a44'
  const y = low - 0.16
  k.box(x, y, 0.16, w + 0.04, 0.215, 0.29, wood)
  k.box(x, y + 0.1, 0.16, w + 0.079, 0.046, 0.322, wood)
  k.box(x, y + 0.126, 0.16, w - 0.008, 0.014, 0.233, '#46382c')
  if (first) {
    k.box(x, y, 0.311, w - 0.012, 0.179, 0.013, '#afa48a')
    for (let i = 0; i < 7; i++) {
      const u = x + (i - 3) * 0.126
      clump(
        k,
        [u, y + 0.128, 0.14 + 0.042 * Math.cos(i * 2)],
        0.087 + 0.047 * Math.sin(4 * i + low),
        0.185,
        i % 2 ? '#789345' : '#879957',
        { cards: 4, seed: u + low }
      )
    }
  }
  for (const d of [-1, 1]) {
    const u = x + d * 0.33
    k.rod(u, y - 0.28, 0.014, u, y - 0.109, 0.24, 0.017, iron, 5)
    k.box(u, y - 0.116, 0.154, 0.046, 0.02, 0.31, iron)
  }
}

function front(k: Kit, s: Site, y: number, i: number, p: Vec2, q: Vec2) {
  const row = fronts[i]
  const at = (u: number) => ((u - p[0]) * length(p, q)) / (q[0] - p[0])
  const axis = at(row.door)
  const plain = i < 2
  const timber = i === 2 ? '#337452' : white
  const head = row.head - y
  const items: Item[] = [
    {
      from: axis - 0.463,
      to: axis + 0.463,
      low: level(row.door, 0.09) + 0.108 - y,
      top: head,
      deep: i === 1 ? 0.19 : 0.16,
      arch: i === 1 ? 0.05 : undefined,
      paint: (kit, o, wall) => {
        door(kit, o, { paint: row.paint, frame: timber, step: '#a59d8b', over: i > 2 ? 0.22 : 0 })
        if (i === 1) archBricks(kit, o, 0.05, wall, 0.14, '#d5ccb0')
        else
          soldiers(kit, o.x - 0.52, o.x + 0.52, o.top, wall, {
            high: 0.17,
            joint: plain ? '#cec5ab' : '#a5997c',
          })
        if (i === 0) {
          kit.box(o.x, o.low + 0.895, -0.098, 0.253, 0.065, 0.018, 'metal:#757166')
          kit.cyl(o.x, o.low + 1.56, -0.099, 0.047, 0.044, 0.03, iron, 8, Math.PI / 2)
        }
        if (i === 1) {
          kit.box(o.x - 0.85, o.top - 0.15, 0.023, 0.27, 0.215, 0.048, '#b9ae8c')
          kit.cyl(o.x - 0.83, o.top - 0.5, 0.018, 0.1, 0.1, 0.041, '#746d5d', 12, Math.PI / 2)
        }
        if (i === 2) {
          kit.box(o.x, o.top + 0.048, 0.047, 1.05, 0.124, 0.127, timber)
          kit.box(o.x, o.top + 0.126, 0.064, 1.12, 0.047, 0.167, timber)
        }
      },
    },
  ]
  for (const up of [false, true]) {
    const x = at(row.sash) + (up && i === 0 ? 0.14 : 0)
    const wide = up ? 1.01 : 1.057
    const top = up ? row.upper - y : head - (i === 0 ? 0.16 : 0.069)
    const arch = i < 3 ? 0.052 : undefined
    items.push({
      from: x - wide / 2,
      to: x + wide / 2,
      low: top - (up ? 1.07 : 1.48),
      top,
      deep: 0.13,
      arch,
      paint: (kit, o, wall) => {
        sash(kit, o, {
          frame: i === 3 ? '#3f413c' : white,
          glass: i === 1 ? 'glass:#677579' : up ? 'glass:#596469' : 'glass:#465258',
          lights: 3,
          rows: 2,
          blind: i === 1 && up ? 0.19 : undefined,
        })
        sill(kit, o, white, 0.075, 0.068, 0.065)
        if (arch) archBricks(kit, o, arch, wall, 0.132, plain ? '#cdbfa4' : '#afa387')
        else soldiers(kit, o.x - 0.59, o.x + 0.59, o.top, wall, { high: 0.17, joint: '#a09477' })
        if (i === 0 || (i === 1 && up)) windowBox(kit, o, i === 0)
      },
    })
  }
  const e = eaves - y
  side(
    k,
    s,
    p,
    q,
    {
      tops: e,
      bands: [
        [plain ? 16.02 - y : level(row.door) + 0.2 - y, plinth],
        [99, row.wall],
      ],
      items,
      phase: p[0],
    },
    (w) => {
      k.box(w / 2, e - 0.064, 0.04, w, 0.12, 0.084, plain ? '#d2c8b0' : '#a29780')
      k.rod(0, e - 0.023, 0.104, w, e - 0.023, 0.104, 0.06, iron, 8)
      if (i === 1 || i === 2 || i === 4) downpipe(k, w - 0.114, level(q[0]) - y, e - 0.03)
      if (i === 0) {
        kitVent(k, 1.03, 16.12 - y)
        k.cyl(0.68, 19.92 - y, 0.058, 0.145, 0.145, 0.072, '#c4b898', 10, Math.PI / 2)
      }
    }
  )
}
function kitVent(k: Kit, x: number, y: number) {
  k.box(x, y, 0.037, 0.17, 0.3, 0.075, '#584b3c')
  for (let i = -2; i <= 2; i++) k.box(x, y + i * 0.04, 0.079, 0.117, 0.02, 0.014, iron)
}

// The end wall turns up to the short stack, hiding the rake of slate.
// Form the concave outline in strips. A single fan would fill the scoops.
function gable(k: Kit, s: Site, y: number, left: Vec2, front: Vec2) {
  const foot = s.foot(left, front)
  const render = coat('render:#bab79e')
  onEdge(k, left, front, (w) => {
    const profile: Vec2[] = [
      [0, 20.94],
      [0.36, 20.99],
      [0.9, 21.15],
      [1.38, 21.36],
      [1.72, 21.59],
      [2.02, 22.03],
      [2.41, 23.02],
      [3.23, 23.02],
      [3.25, 22.52],
      [3.95, 21.89],
      [5.95, 20.94],
      [w, 19.46],
    ]
    const cap = shaded(render, 0.68)
    panel(k, 0, w, foot, 16.02 - y, 0, plinth)
    for (let i = 1; i < profile.length; i++) {
      const [d, h] = profile[i],
        [b, m] = profile[i - 1]
      const l = w - d,
        r = w - b,
        a = h - y,
        c = m - y,
        g = 16.02 - y
      const low = (u: number) =>
        high - y - (u > run ? (u - run) * backSlope : ((run - u) * (high - eaves)) / run) - 0.1
      face(
        k,
        [
          [l, g, 0],
          [r, g, 0],
          [r, c, 0],
          [l, a, 0],
        ],
        render,
        [
          [l, g],
          [r, g],
          [r, c],
          [l, a],
        ]
      )
      face(
        k,
        [
          [l, a, 0],
          [r, c, 0],
          [r, c, -0.16],
          [l, a, -0.16],
        ],
        cap,
        [
          [l, 0],
          [r, 0],
          [r, 0.16],
          [l, 0.16],
        ]
      )
      face(
        k,
        [
          [r, low(b), -0.16],
          [l, low(d), -0.16],
          [l, a, -0.16],
          [r, c, -0.16],
        ],
        render,
        [
          [r, low(b)],
          [l, low(d)],
          [l, a],
          [r, c],
        ]
      )
      k.rod(l, a, 0, r, c, 0, 0.016, '#4e4e46', 5)
    }
    k.at(0, 0, -0.16, -Math.PI / 2, () =>
      panel(k, 0, 0.16, high - y + (left[1] + run) * backSlope, 19.46 - y, 0, render)
    )
    k.at(w, 0, 0, Math.PI / 2, () => panel(k, 0, 0.16, eaves - y, 20.94 - y, 0, render))
  })
  stack(k, {
    x: 0.22,
    z: -2.83,
    wide: 0.57,
    long: 0.813,
    low: high - y - 0.46,
    top: 23.51 - y,
    pots: 0,
    brick: stock,
  })
  k.rod(0.13, 23.56 - y, -3.06, 0.13, 23.56 - y, -2.71, 0.123, '#27292c', 8)
}

function rear(k: Kit, s: Site, y: number, n: number) {
  const [, a, b] = s.ring
  const d = length(a, b),
    pitch = d / n
  const height = (p: Vec2) => high + (p[1] + run) * backSlope - y
  const items: Item[] = []
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch
    const g = s.grade(a[0] + ((b[0] - a[0]) * x) / d, a[1] + ((b[1] - a[1]) * x) / d - 0.25)
    items.push(
      {
        from: x - 1.44,
        to: x - 0.54,
        top: g + 2.11,
        deep: 0.15,
        paint: (kit, o) => door(kit, o, { kind: 'glazed', paint: '#494e49' }),
      },
      {
        from: x + 0.28,
        to: x + 1.36,
        low: g + 0.81,
        top: g + 2.17,
        deep: 0.12,
        paint: (kit, o) => {
          sash(kit, o, { lights: 3, rows: 2 })
          sill(kit, o, white)
        },
      }
    )
  }
  side(k, s, a, b, {
    tops: [
      [0, height(a)],
      [d, height(b)],
    ],
    bands: [[99, stock]],
    items,
  })
  k.rod(a[0], height(a) - 0.036, a[1] - 0.051, b[0], height(b) - 0.036, b[1] - 0.051, 0.054, iron, 7)
}

function covering(k: Kit, s: Site, y: number, first: boolean, last: boolean) {
  const [q, r, l, p] = s.ring
  const peak = high - y,
    e = eaves - y
  const crown = ([x, z]: Vec2, [u, v]: Vec2): Point => [x + ((u - x) * (-run - z)) / (v - z), peak, -run]
  const a = crown(p, l),
    b = crown(q, r)
  const low = ([x, z]: Vec2): Point => [x, peak + (z + run) * backSlope, z]
  // Divide at the original party walls to keep the small offsets of the
  // three real fronts without leaving a crack at the ridge or rear.
  const left: Point = [p[0], e, p[1]],
    right: Point = [q[0], e, q[1]]
  slope(k, s, [left, right, b], slate, e)
  slope(k, s, [left, b, a], slate, e)
  slope(k, s, [b, low(r), low(l), a], slate, e)
  // Keep the round ridge inside the swept end parapet at the near stack.
  ridge(k, first ? [a[0] + 0.2, peak, a[2]] : a, b, '#494748', 0.061)
  if (first) gable(k, s, y, l, p)
  if (last) {
    side(k, s, q, r, {
      tops: [
        [0, e],
        [Math.hypot(q[0] - b[0], q[1] - b[2]), peak],
        [length(q, r), low(r)[1]],
      ],
      bands: [[99, stock]],
    })
  }
  if (!first)
    for (const x of last ? [22.51] : [9.42, 14.98]) {
      const tall = x < 10
      const top = (tall ? 22.96 : x < 16 ? 22.82 : 22.7) - y
      stack(k, {
        x,
        z: -run,
        wide: 0.58,
        long: tall ? 0.82 : 1.16,
        low: peak - 0.52,
        top,
        pots: tall ? 0 : 3,
        brick: soot,
        tall: 0.267,
        clay: '#863e31',
      })
      if (tall)
        for (const [z, h, tint] of [
          [-3.06, 0.39, '#914d39'],
          [-2.69, 0.79, '#c3ab83'],
        ] as const) {
          k.cyl(x, top + h / 2, z, 0.104, 0.128, h, tint, 9)
          k.cyl(x, top + h, z, 0.143, 0.143, 0.057, iron, 10)
          k.cyl(x, top + h + 0.102, z, 0.018, 0.018, 0.16, iron, 6)
          k.cyl(x, top + h + 0.179, z, 0.16, 0.14, 0.028, iron, 10)
        }
    }
}

export function cottage(k: Kit, b: Feature) {
  const first = b.id === 'w130065922',
    last = b.id === 'w130065914'
  const y = foundationLevel(b)
  onLine(k, b, terrace.at(0, 0), terrace.at(terrace.long, 0), (s) => {
    const [q, , , p] = s.ring
    const cut = (x: number): Vec2 => [x, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])]
    const ends = first || last ? [p, q] : [p, cut(9.42), cut(14.2), q]
    for (let i = 1; i < ends.length; i++)
      later(k, () => front(k, s, y, first ? 0 : last ? 4 : i, ends[i - 1], ends[i]))
    later(k, () => rear(k, s, y, ends.length - 1))
    later(k, () => covering(k, s, y, first, last))
  })
}
