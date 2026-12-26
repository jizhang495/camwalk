import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { rigid, terrain, type Kit } from '../kit'
import { roofProfiles } from '../foundations'
import { apart, meet, outOf, towards } from './matthewsCornerPlan'
import { bars, french, frenchHoles, hood, leaf, rail, sash, streetDoor } from './matthewsCornerParts'
import {
  doorsAt,
  gableHalf,
  gableOut,
  lodges,
  plus,
  stackHalf,
  stackOut,
  stairOut,
  type Lodge,
} from './matthewsLodgesPlan'
import {
  both,
  buff,
  coat,
  dim,
  down,
  eaves,
  globe,
  lead,
  lintel,
  lintelled,
  pair,
  panel,
  pipe,
  rendered,
  ridge,
  roofFace,
  sheet,
  sheetOf,
  Shell,
  slates,
  stone,
  tile,
  trim,
  verandah,
  white,
  type Opening,
  type Point,
} from './matthewsLodgeParts'
import { lodgePlanting } from './matthewsPlanting'

// The two blocks of flats at the entrance of St Matthew's Gardens, 1 to 15 on the
// north side and 235 to 249 on the south side, built about 2000 as mirror images.
// Pale buff brick, two storeys under a hipped slate roof, sashes under straight
// white lintels, boxed eaves on brackets, lead canopies on iron trellis and an
// outside stack with a tall arched recess. A wing with a shouldered gable and a
// rendered ground floor stands forward in the middle.
//
// Seen in photographs:
// - 1 to 15 from York Street: https://www.geograph.org.uk/photo/394222 (9 April 2007) and
//   https://www.geograph.org.uk/photo/5708613 (16 March 2018)
// - 1 to 15 from the loop road and from the green:
//   https://www.rightmove.co.uk/properties/174888791 (April 2026)
// - 235 to 249: https://www.geograph.org.uk/photo/4813578 (20 June 2015) and its stack:
//   https://www.geograph.org.uk/photo/5655022 (29 August 2017)
//
// Heights: courses of brick, 75 mm each, in the pictures of April 2026, and the
// Environment Agency survey of 11 December 2019 over the pavement. The survey also
// gives the wing towards the road, two canopies before it and the stair wing in the
// yard. Nobody photographed the doors under those two canopies, the yard or its
// windows, which are estimates. The yard lies lower in reality, but the game has level
// ground there.

const over = 0.5,
  soffit = 5.48,
  edge = 5.58,
  top = 8.6
/** Openings on both floors, and the floor of the French windows. */
const lower = { low: 1.16, top: 2.28 },
  upper = { low: 3.58, top: 4.72 },
  floor = 2.76
const size = 0.74

/** Sashes on both floors. The distances are measured from p. */
function sashes(at: (t: number) => number, places: number[], floors = [lower, upper]): Opening[] {
  return floors.flatMap((f) => places.map((t) => ({ x: at(t), w: size, ...f })))
}

/** A wall behind a canopy: three sashes above, a pair of glazed doors and two sashes below. */
function porchWall(b: Shell, plan: Lodge, i: 0 | 1) {
  const { k } = b
  const { p, q, from, to, post } = plan.canopies[i]
  // The doors stand towards the free end of each wall.
  const w = apart(p, q),
    share = i ? [0.765, 0.42, 0.11] : [0.2, 0.53, 0.85]
  const [door, near, far] = share.map((s) => s * w)
  const out = outOf(towards(p, q), plan.turned),
    d = towards(p, q)
  const step = b.ground(plus(plus(p, d, door), out, 0.3)) + 0.05
  b.wall(p, q, (l, at) => {
    const doors: Opening = { x: at(door), w: 1.42, low: step, top: lower.top }
    const windows = [...sashes(at, [door, near, far], [upper]), ...sashes(at, [near, far], [lower])]
    b.skin([0, l], [b.foot(p, q), soffit], [doors, ...windows], buff, p[0] + p[1])
    for (const o of windows) if (o.low === upper.low || o.x === at(far)) lintelled(k, o)
    // The canopy hides the head of the sash under it.
    sash(k, { x: at(near), w: size, ...lower }, 2)
    pair(k, doors)
    globe(k, at(door + (near - door) * 0.38), 1.98)
    const [m, n] = [at(from), at(to)].sort((a, c) => a - c)
    verandah(k, { from: m, to: n, head: 2.33, reach: post + (i ? 0.2 : 0.1), post }, (x, z) => {
      const t = plan.turned ? l - x : x
      return b.ground(plus(plus(p, d, t), out, z)) - 0.05
    })
  })
}

/** Wall with a French window between narrow sashes on both floors. */
function gardenWall(b: Shell, p: Vec2, q: Vec2, middle: number, phase: number) {
  const { k } = b
  const w = 2.15
  const out = outOf(towards(p, q), b.turned)
  const step = b.ground(plus(plus(p, towards(p, q), middle), out, 0.3)) + 0.05
  b.wall(p, q, (l, at) => {
    const x = at(middle)
    const holes = [...frenchHoles(x, w, 0.86, lower.top, step), ...frenchHoles(x, w, 3.5, upper.top, floor)]
    b.skin([0, l], [b.foot(p, q), soffit], holes, buff, phase)
    french(k, { x, w, low: 0.86, top: lower.top }, step, false)
    french(k, { x, w, low: 3.5, top: upper.top }, floor, true)
    lintel(k, x, lower.top, w + 0.4)
    lintel(k, x, upper.top, w + 0.4)
  })
}

const wingEdge = 6.06,
  wingSoffit = 5.92,
  wingOver = 0.35,
  wingTop = 8.5
const wingPitch = (wingTop - wingEdge) / (gableHalf + wingOver)
const bandTop = 2.65
/** The gabled wing. Its shouldered gable rises above the slates. */
function gable(b: Shell, plan: Lodge) {
  const { k } = b
  const { feet, front } = plan.gable
  const d = towards(feet[0], feet[1]),
    out = outOf(d, plan.turned)
  const base = Math.min(b.foot(feet[0], front[0]), b.foot(front[0], front[1]), b.foot(front[1], feet[1]))
  // Joints which divide the render into courses.
  const courses = (w: number, holes: Opening[] = []) => {
    for (const y of [0.55, 1.08, 1.6, 2.12]) {
      let from = 0
      const cuts = holes.filter((h) => h.top > y).sort((m, n) => m.x - n.x)
      for (const [m, n] of [...cuts.map((h) => [h.x - h.w / 2 - 0.08, h.x + h.w / 2 + 0.08]), [w, w]]) {
        if (m - from > 0.05) k.box((from + m) / 2, y, 0.001, m - from, 0.022, 0.006, '#bdb6a4')
        from = n
      }
    }
  }
  for (const [p, q] of [
    [feet[0], front[0]],
    [front[1], feet[1]],
  ]) {
    b.wall(p, q, (w) => {
      b.skin([0, w], [base, bandTop], [], rendered)
      b.skin([0, w], [bandTop, wingSoffit], [], buff, p[0], false)
      k.box(w / 2, bandTop, 0.012, w + 0.02, 0.05, 0.03, stone)
      courses(w)
      // Round air bricks, one on each floor.
      for (const y of [0.85, 2.38, 5.25])
        k.cyl(w * 0.45, y, 0.012, 0.075, 0.075, 0.03, '#9c7f68', 10, Math.PI / 2)
    })
    const side = towards(p, q)
    const o = outOf(side, plan.turned)
    eaves(b, [p, q], [plus(p, o, wingOver), plus(q, o, wingOver)], {
      soffit: wingSoffit,
      edge: wingEdge,
      board: 0.2,
      brackets: false,
    })
  }
  b.wall(front[0], front[1], (w) => {
    const x = w / 2
    const steps = both.map((s) =>
      b.ground(plus(plus(feet[0], d, gableHalf + s * doorsAt), out, gableOut + 0.4))
    )
    const step = (steps[0] + steps[1]) / 2,
      head = Math.max(2.12, step + 2.06)
    const doors = both.map((s): Opening => ({ x: x + s * doorsAt, w: 0.92, low: step, top: head }))
    b.skin([0, w], [base, bandTop], doors, rendered)
    courses(w, doors)
    for (const s of both) {
      streetDoor(k, x + s * doorsAt, step + 0.03, head, -s)
      hood(k, x + s * doorsAt, head + 0.02)
    }
    k.box(x, bandTop, 0.012, w + 0.02, 0.05, 0.03, stone)
    // French window with its balcony over the doors.
    const wide = 2.15,
      phase = front[0][0]
    b.skin([0, w], [bandTop, 6], frenchHoles(x, wide, 3.5, upper.top, floor), buff, phase, false)
    french(k, { x, w: wide, low: 3.5, top: upper.top }, floor, true)
    lintel(k, x, upper.top, 3.1)

    // Gable: flush with the slates up to the shoulder, then a parapet with a coping.
    const line = (u: number) => wingEdge + (Math.min(u, w - u) + wingOver) * wingPitch
    const shoulder = 0.44,
      rise = 0.42,
      thick = 0.32
    const [l, r] = [shoulder, w - shoulder],
      tip = line(x) + rise
    const slit: Vec2[] = [
      [x - 0.13, 6.75],
      [x + 0.13, 6.75],
      [x + 0.13, 7.45],
      [x - 0.13, 7.45],
    ]
    sheetOf(
      k,
      [
        [0, 6],
        [w, 6],
        [w, line(w)],
        [r, line(r)],
        [r, line(r) + rise],
        [x, tip],
        [l, line(l) + rise],
        [l, line(l)],
        [0, line(0)],
      ],
      [slit],
      buff,
      0,
      phase
    )
    sheet(k, x - 0.13, x + 0.13, 6.75, 7.45, -0.07, '#3a3d40')
    for (const s of both) k.box(x + s * 0.165, 7.1, 0, 0.07, 0.84, 0.05, stone)
    for (const y of [6.71, 7.49]) k.box(x, y, 0, 0.4, 0.08, 0.05, stone)
    // Back of the parapet, dressed with lead.
    k.at(w, 0, -thick, Math.PI, () =>
      sheetOf(
        k,
        [
          [l, line(l) - 0.05],
          [x, line(x) - 0.05],
          [r, line(r) - 0.05],
          [r, line(r) + rise],
          [x, tip],
          [l, line(l) + rise],
        ],
        [],
        coat('zinc:#7f898d')
      )
    )
    const turn = Math.atan(wingPitch)
    for (const s of both) {
      const end = s < 0 ? l : r
      k.box(
        end - s * 0.005,
        line(end) + rise / 2 - 0.02,
        -thick / 2,
        0.03,
        rise + 0.02,
        thick - 0.01,
        '#6c7579'
      )
      // Coping, which runs out a little beyond the shoulder.
      const long = Math.hypot(x - l + 0.1, (x - l + 0.1) * wingPitch)
      const u = (end + s * 0.1 + x) / 2
      k.box(u, line(u) + rise + 0.03, -thick / 2, long, 0.075, thick + 0.12, stone, 0, 0, -s * turn)
      // Edge of the slates below the shoulder, the end of the eaves and the stone under them.
      const [m, n] = [s < 0 ? -wingOver : w + wingOver, end]
      k.box(
        (m + n) / 2,
        line((m + n) / 2) - 0.045,
        0.02,
        Math.hypot(n - m, (n - m) * wingPitch),
        0.08,
        0.05,
        stone,
        0,
        0,
        -s * turn
      )
      const box: Point[] = [
        [m, wingSoffit - 0.05, 0.02],
        [s < 0 ? 0.02 : w - 0.02, wingSoffit - 0.05, 0.02],
        [s < 0 ? 0.02 : w - 0.02, line(0) - 0.02, 0.02],
        [m, wingEdge, 0.02],
      ]
      if (s > 0) box.reverse()
      k.tri(box[0], box[1], box[2], stone)
      k.tri(box[0], box[2], box[3], stone)
      k.box((s < 0 ? 0 : w) - s * 0.2, wingSoffit - 0.19, 0.035, 0.62, 0.26, 0.09, stone)
      k.box((s < 0 ? 0 : w) + s * 0.17, wingSoffit - 0.1, 0.02, 0.14, 0.09, 0.06, stone)
    }
  })

  // Slates. They run back to the ridge of the main roof, and up to the parapet at the front.
  const place = (t: number, v: number) => plus(plus(feet[0], d, gableHalf + t), out, v)
  const high = (u: number) => wingEdge + (gableHalf + wingOver - Math.abs(u)) * wingPitch
  const back = -2.52,
    step = gableHalf - 0.44
  for (const s of both) {
    const wide = gableHalf + wingOver
    roofFace(k, [
      [place(s * wide, back), high(wide)],
      [place(s * wide, gableOut + 0.05), high(wide)],
      [place(s * step, gableOut + 0.05), high(step)],
      [place(s * step, back), high(step)],
    ])
    roofFace(k, [
      [place(s * step, back), high(step)],
      [place(s * step, gableOut - 0.3), high(step)],
      [place(0, gableOut - 0.3), wingTop],
      [place(0, back), wingTop],
    ])
    // Valley against the main roof.
    ridge(k, place(s * wide, 0.02), wingEdge + 0.01, place(0, -2.5), wingTop - 0.02, 0.05, dim('#6c7579', 0.8))
  }
  ridge(k, place(0, back), wingTop, place(0, gableOut - 0.3), wingTop)
}

/** Outside stack: a broad breast with an arched recess, leaded shoulders and a tall flue. */
function stack(b: Shell, p: Vec2, q: Vec2) {
  const { k } = b
  const base = b.foot(p, q)
  b.wall(p, q, (w) => {
    const x = w / 2,
      z = stackOut
    const half = stackHalf,
      flue = 0.56,
      low = 4.05,
      high = 5.02
    const radius = 0.7,
      spring = 3.62
    const arch: Vec2[] = [
      [x - radius, base + 0.02],
      [x + radius, base + 0.02],
    ]
    const n = 10
    for (let i = 0; i <= n; i++) {
      const t = (Math.PI * i) / n
      arch.push([x + radius * Math.cos(t), spring + radius * Math.sin(t)])
    }
    sheetOf(
      k,
      [
        [x - half, base],
        [x + half, base],
        [x + half, low],
        [x + flue, high],
        [x + flue, soffit],
        [x - flue, soffit],
        [x - flue, high],
        [x - half, low],
      ],
      [arch],
      buff,
      z,
      p[0]
    )
    const shade = { ...buff, gain: buff.gain * 0.72 },
      reveal = { ...buff, gain: buff.gain * 0.46 }
    // The recess, its back and its sides. It lies in shade in every photograph.
    sheetOf(k, arch, [], { ...buff, gain: buff.gain * 0.6 }, z - 0.34, p[0])
    for (let i = 0; i < arch.length; i++) {
      if (!i) continue
      const [m, o] = [arch[i], arch[(i + 1) % arch.length]]
      const quad: Point[] = [
        [m[0], m[1], z],
        [o[0], o[1], z],
        [o[0], o[1], z - 0.34],
        [m[0], m[1], z - 0.34],
      ]
      const coords = [m[1], o[1], o[1], m[1]].map((v, j): Vec2 => [j < 2 ? 0 : 0.34, v])
      for (const [e, f, g] of [
        [0, 1, 2],
        [0, 2, 3],
      ])
        k.tri(
          quad[e],
          quad[f],
          quad[g],
          reveal.tint,
          [coords[e], coords[f], coords[g]],
          [reveal.gain, reveal.gain, reveal.gain]
        )
    }
    for (const s of both) {
      k.at(x + s * half, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, s > 0 ? -z : 0, s > 0 ? 0 : z, base, low, 0, shade)
      )
      k.at(x + s * flue, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, s > 0 ? -z : 0, s > 0 ? 0 : z, high, soffit, 0, shade)
      )
      const long = Math.hypot(half - flue, high - low),
        turn = Math.atan2(high - low, half - flue)
      k.box(
        x + (s * (half + flue)) / 2 + s * 0.01,
        (low + high) / 2 + 0.012,
        z / 2 + 0.012,
        long + 0.03,
        0.035,
        z + 0.03,
        '#5d6568',
        0,
        0,
        -s * turn
      )
    }
    // Flue through the eaves, its lead apron and its corbelled cap.
    const middle = 0.06
    const steps: [number, number, number, number][] = [
      [flue * 2, 0.72, soffit - 0.1, 8.72],
      [flue * 2 + 0.06, 0.78, 8.72, 8.8],
      [flue * 2, 0.72, 8.8, 9],
      [flue * 2 + 0.08, 0.8, 9, 9.08],
      [flue * 2 + 0.17, 0.89, 9.08, 9.16],
      [flue * 2 + 0.26, 0.98, 9.16, 9.32],
      [flue * 2 + 0.12, 0.84, 9.32, 9.4],
    ]
    for (const [wide, deep, from, to] of steps)
      for (let side = 0; side < 4; side++) {
        const along = side % 2 ? deep : wide,
          away = side % 2 ? wide : deep
        k.at(x, 0, middle, (side * Math.PI) / 2, () => {
          panel(
            k,
            -along / 2,
            along / 2,
            from,
            to,
            away / 2,
            side === 1 || side === 3 ? { ...buff, gain: buff.gain * 0.9 } : buff,
            side
          )
        })
      }
    k.box(x, 9.41, middle, flue * 2 + 0.1, 0.03, 0.82, '#a89a7c')
    for (const [y, wide, deep] of [
      [9.16, flue * 2 + 0.26, 0.98],
      [9.32, flue * 2 + 0.26, 0.98],
    ])
      k.box(x, y, middle, wide, 0.012, deep, '#a08d66')
    k.box(x, 5.86, middle + 0.02, flue * 2 + 0.1, 0.2, 0.8, lead)
    for (const s of both) {
      k.cyl(x + s * 0.27, 9.57, middle, 0.1, 0.12, 0.32, '#9a5a42', 10)
      k.cyl(x + s * 0.27, 9.74, middle, 0.125, 0.125, 0.05, '#a86650', 10)
      k.cyl(x + s * 0.27, 9.767, middle, 0.08, 0.08, 0.004, '#1d1a19', 10)
    }
  })
}

/** Low wing of the stairs, under one slope which begins at the main wall. */
function stairs(b: Shell, plan: Lodge) {
  const { k } = b
  const { feet, back } = plan.stair
  const d = towards(feet[0], feet[1]),
    out = outOf(d, plan.turned)
  const height = (v: number) => 6 - 0.52 * v
  const base = Math.min(b.foot(feet[0], back[0]), b.foot(back[0], back[1]), b.foot(back[1], feet[1]))
  for (const [p, q] of [
    [feet[0], back[0]],
    [back[1], feet[1]],
  ])
    b.wall(p, q, (w, at) => {
      const outer = at(p === feet[0] ? w : 0),
        near = at(p === feet[0] ? 0 : w)
      b.skin([0, w], [base, 4], [], buff, p[0])
      const line: Vec2[] = [
        [outer, 4],
        [outer, height(stairOut)],
        [near, height(0)],
        [near, 4],
      ]
      sheetOf(k, outer < near ? line.reverse() : line, [], buff, 0, p[0])
      k.box(
        w / 2,
        height(stairOut / 2) - 0.07,
        0.03,
        Math.hypot(stairOut, 0.52 * stairOut) + 0.1,
        0.14,
        0.05,
        trim,
        0,
        0,
        Math.atan2(height(0) - height(stairOut), near - outer) + (near < outer ? Math.PI : 0)
      )
    })
  b.wall(back[0], back[1], (w) => {
    const x = w / 2
    const step = b.ground(plus(plus(back[0], d, x), out, 0.3)) + 0.04
    const door: Opening = { x, w: 0.98, low: step, top: 2.14 },
      light: Opening = { x, w: size, low: 2.72, top: 3.82 }
    b.skin([0, w], [base, height(stairOut)], [door, light], buff, back[0][0])
    pair(k, door)
    lintel(k, x, door.top, 1.3)
    sash(k, light, 2)
  })
  const wide = apart(feet[0], feet[1])
  const place = (t: number, v: number) => plus(plus(feet[0], d, t), out, v)
  roofFace(k, [
    [place(-0.14, 0), height(0)],
    [place(wide + 0.14, 0), height(0)],
    [place(wide + 0.14, stairOut + 0.26), height(stairOut + 0.26)],
    [place(-0.14, stairOut + 0.26), height(stairOut + 0.26)],
  ])
  const y = height(stairOut + 0.26)
  down(
    k,
    [
      place(-0.1, stairOut),
      place(wide + 0.1, stairOut),
      place(wide + 0.1, stairOut + 0.24),
      place(-0.1, stairOut + 0.24),
    ].map(([m, n]): Point => [m, y - 0.06, -n]),
    trim
  )
  ridge(
    k,
    place(-0.14, stairOut + 0.3),
    y - 0.03,
    place(wide + 0.14, stairOut + 0.3),
    y - 0.03,
    0.055,
    '#24272a'
  )
}

/** Paving behind the railings and up to the doors in the gable. */
function yard(b: Shell, plan: Lodge) {
  const { k } = b
  if (!b.street) return
  const paved = (points: Vec2[], finish: string) => {
    const area = points.reduce((s, [x, y], i) => {
      const [u, v] = points[(i + 1) % points.length]
      return s + x * v - y * u
    }, 0)
    const order = area > 0 ? points : points.slice().reverse()
    terrain(k, () =>
      k.convexGround(
        order.map(([x, y]): Vec2 => [x, -y]),
        -0.012,
        finish
      )
    )
  }
  const { outer, gable: wing, rails } = plan
  const slabs = 'flags:#c3bba9'
  const [first, second] = rails
  paved([outer[0], first[1], first[2], outer[1]], slabs)
  paved([outer[1], first[2], first[3], wing.feet[0]], slabs)
  paved([wing.feet[1], second[0], second[1], outer[2]], slabs)
  paved([outer[2], second[1], second[2], outer[3]], slabs)
  // Forecourt between the gable and the footway of the loop road.
  const d = towards(wing.front[0], wing.front[1]),
    out = outOf(d, plan.turned)
  const [near, far] = wing.front
  paved([near, plus(near, out, 1.9), plus(far, out, 1.1), far], slabs)
  terrain(k, () => {
    for (const line of rails)
      line.slice(1).forEach((q, i) => {
        const p = line[i],
          l = apart(p, q)
        if (l < 0.1) return
        const n = Math.max(1, Math.round(l / 2.1)),
          along = towards(p, q)
        for (let j = 0; j < n; j++) {
          const m = plus(p, along, (l * (j + 0.5)) / n)
          rigid(k, k.ground(m[0], -m[1]), () =>
            k.at(m[0], 0, -m[1], Math.atan2(along[1], along[0]), () => rail(k, l / n, j === n - 1))
          )
        }
      })
  })
}

export function paintLodge(k: Kit, site: Feature) {
  const plan = lodges().get(site.id)
  if (!plan) return false
  const b = new Shell(k, site, plan.turned)
  const { outer: o, inner: n, gable: wing } = plan
  porchWall(b, plan, 0)
  porchWall(b, plan, 1)
  // Walls on both sides of the gabled wing. Their windows stand close to it.
  gardenWall(b, o[1], wing.feet[0], wing.from - 1.5, o[1][0])
  gardenWall(b, wing.feet[1], o[2], 1.5, o[1][0] + wing.to)
  gable(b, plan)
  stack(b, n[0], o[0])
  b.wall(n[0], o[0], (w) => b.skin([0, w], [b.foot(n[0], o[0]), soffit], [], buff, n[0][0]))
  b.wall(o[3], n[3], (w) => b.skin([0, w], [b.foot(o[3], n[3]), soffit], [], buff, o[3][0]))
  // Yard.
  const back = (p: Vec2, q: Vec2, places: number[]) =>
    b.wall(p, q, (w, at) => {
      const holes = sashes(at, places)
      b.skin([0, w], [b.foot(p, q), soffit], holes, buff, p[0])
      for (const h of holes) lintelled(k, h)
    })
  back(
    n[3],
    n[2],
    [0.3, 0.72].map((s) => s * apart(n[3], n[2]))
  )
  back(n[2], n[1], [1.25, apart(n[2], n[1]) - 1.25])
  back(
    n[1],
    n[0],
    [0.3, 0.72].map((s) => s * apart(n[1], n[0]))
  )
  stairs(b, plan)

  // Main roof: a band with a hip at each end. Its corners lie on the mitres.
  const round = [o[0], o[1], o[2], o[3], n[3], n[2], n[1], n[0]]
  const lines = round.map((p, i): [Vec2, Vec2] => {
    const d = towards(p, round[(i + 1) % 8])
    return [plus(p, outOf(d, plan.turned), over), d]
  })
  const rim = round.map((_, i) => meet(...lines[(i + 7) % 8], ...lines[i]))
  const [a, c, e, f, g, h, i, j] = rim
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const [m1, m2] = [mid(c, i), mid(e, h)]
  const start = plus(mid(a, j), towards(mid(a, j), m1), apart(a, j) / 2),
    end = plus(mid(f, g), towards(mid(f, g), m2), apart(f, g) / 2)
  const faces: [Vec2, Vec2, Vec2, Vec2?][] = [
    [a, c, m1, start],
    [c, e, m2, m1],
    [e, f, end, m2],
    [f, g, end],
    [g, h, m2, end],
    [h, i, m1, m2],
    [i, j, start, m1],
    [j, a, start],
  ]
  for (const [p, q, r, s] of faces)
    roofFace(k, [[p, edge], [q, edge], [r, top], ...(s ? ([[s, top]] as [Vec2, number][]) : [])], slates)
  for (const [p, q] of [
    [a, start],
    [j, start],
    [c, m1],
    [i, m1],
    [e, m2],
    [h, m2],
    [f, end],
    [g, end],
  ])
    ridge(k, p, edge + 0.02, q, top, 0.07)
  for (const [p, q] of [
    [start, m1],
    [m1, m2],
    [m2, end],
  ])
    ridge(k, p, top, q, top, 0.08, tile)

  // Eaves. The gabled wing interrupts them.
  const d = towards(o[1], o[2]),
    out = outOf(d, plan.turned)
  const cut = wing.feet.map((p) => plus(p, out, over))
  const about = { soffit, edge }
  eaves(b, [o[0], o[1]], [a, c], about)
  eaves(b, [o[1], wing.feet[0]], [c, cut[0]], about)
  eaves(b, [wing.feet[1], o[2]], [cut[1], e], about)
  eaves(b, [o[2], o[3]], [e, f], about)
  eaves(b, [o[3], n[3]], [f, g], about)
  eaves(b, [n[3], n[2]], [g, h], { ...about, brackets: false })
  eaves(b, [n[2], n[1]], [h, i], { ...about, brackets: false })
  eaves(b, [n[1], n[0]], [i, j], { ...about, brackets: false })
  eaves(b, [n[0], o[0]], [j, a], about)
  // Pipes beside the two corners of the front.
  const s = plan.turned ? -1 : 1
  b.wall(o[0], o[1], (w, at) => pipe(k, at(w - 0.12), s * 0.3, edge, b.foot(o[0], o[1]), 0.5))
  b.wall(wing.feet[1], o[2], (w, at) => pipe(k, at(w - 0.1), s * 0.25, edge, b.foot(wing.feet[1], o[2]), 0.5))
  yard(b, plan)
  if (b.street) lodgePlanting(k, site)

  // Sight lines use the same roof.
  if (b.street)
    roofProfiles.set(site, (x, z) => {
      const p: Vec2 = [x, -z]
      const inside = Math.min(
        ...lines.map(([q, along]) => {
          const away = outOf(along, plan.turned)
          return Math.abs((p[0] - q[0]) * away[0] + (p[1] - q[1]) * away[1])
        })
      )
      return b.level + Math.min(top, edge + 0.95 * inside)
    })
  return true
}

/** One block for the list of models. The view is as in `BuildingDetail`. */
export const lodge = (id: string, name: string, view: BuildingDetail['view']): BuildingDetail => ({
  id,
  name,
  view,
  wall: 'painted:#cfb38c',
  roof: 'slate:#6f685f',
  eaves: soffit,
  roofRise: top - soffit,
  mass: paintLodge,
})
