import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { both, lights, slope, stage, type Hole, type P2, type Stage, type V3 } from '../regional/laneStage'
import type { BuildingDetail } from './types'

// House at the mouth of Honey Hill by Bland, Brown and Cole, "designed by the original
// owner and carved out of very little space". Buff brick with bands of pale stone, a
// glazed storey behind dark timber balconies, and a glazed attic above deep eaves.
// Cambridge 2000, Honey Hill, 16 April 2000 (front and lane side, attribution)
// https://www.geograph.org.uk/photo/6444828 (17 April 2020), front with pale garage doors
// https://www.geograph.org.uk/photo/6886320 (6 June 2021), corner over the pub, attic
// https://www.geograph.org.uk/photo/7102740 (22 February 2022), balconies from the west
// https://www.geograph.org.uk/photo/843070 (13 June 2008), windows and band to the lane
// https://www.geograph.org.uk/photo/4434680 (18 April 2015), brick gable at the back
//
// Openings were read from these to about 0.2 m, heights from the 1 m survey. The lower
// parts of the west side and of the back stand against the pub. The date is not known.
const brick = coat('gault:#bba577').tint,
  stone = 'portland:#e2d8c2',
  slate = coat('slate:#5f5c58').tint,
  dark = '#33363a',
  timber = 'matte:#2f3134',
  steel = '#5a666b',
  glass = 'glass:#6f8590',
  iron = 'metal:#2b2d2f'

const pier = 6.22,
  sill = 7.12,
  eaves = 7.72,
  pitch = 0.75,
  over = 0.58,
  terrace = 8,
  half = 1.92, // half width of the attic
  crown = 10.95,
  slant = 0.7,
  setback = 3.5

/** Plan of the house. The two side walls close in a little towards the back. */
function plan(s: Stage, points: [number, number][]) {
  const [L, R, r, l] = points.map(s.local)
  const at = (u: number, v: number): P2 => {
    const t = u / s.w,
      f = v / 11.3
    return [
      (L[0] + (l[0] - L[0]) * f) * (1 - t) + (R[0] + (r[0] - R[0]) * f) * t,
      (L[1] + (l[1] - L[1]) * f) * (1 - t) + (R[1] + (r[1] - R[1]) * f) * t,
    ]
  }
  const up = (u: number, v: number, y: number): V3 => {
    const [x, z] = at(u, v)
    return [x, y, z]
  }
  return { at, up }
}
type Plan = ReturnType<typeof plan>
const lift = (u: number, w: number) => eaves + pitch * Math.min(u, w - u)

/** Balustrade of upright boards between two rails. */
function slats(k: Kit, w: number, y: number, h: number, z = 0) {
  k.box(0, y + h, z, w, 0.06, 0.1, timber)
  k.box(0, y + 0.1, z, w, 0.05, 0.05, timber)
  const n = Math.round(w / 0.19)
  for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y + h / 2, z + 0.02, 0.085, h - 0.06, 0.022, i % 3 ? 'matte:#373a3d' : 'matte:#2c2e31')
  for (const t of both) k.box(t * (w / 2 - 0.04), y + h / 2 - 0.1, z, 0.08, h + 0.22, 0.08, timber)
}

function front(s: Stage) {
  const { k, w } = s
  const c = w / 2
  const garage: Hole & { deep: number } = { x: 3.6, y: -0.05, w: 4.86, h: 2.29, deep: 0.16 },
    windows: Hole[] = [2.2, 5.05].map((x) => ({ x, y: 3.7, w: 2, h: 1.2 }))
  const [b0, b1] = [1.12, 6.12]
  s.wall(
    {
      a: [0, 0],
      b: [w, 0],
      top: [
        [0, pier],
        [b0, pier],
        [b0, 5.2],
        [b1, 5.2],
        [b1, pier],
        [w, pier],
      ],
      tint: brick,
      holes: [garage, ...windows.map((o) => ({ ...o, deep: 0.16 }))],
    },
    () => {
      k.at(-c, 0, 0, 0, () => {
        // Wide doors of upright boards, pale blue-green by April 2020
        const pale = 'matte:#a9bdb9'
        k.box(garage.x, 1.1, -0.15, garage.w, 2.3, 0.03, 'matte:#8fa5a2')
        const n = 28
        for (let i = 0; i < n; i++)
          k.box(garage.x + ((i + 0.5) / n - 0.5) * garage.w, 1.1, -0.128, garage.w / n - 0.014, 2.24, 0.02, i % 2 ? pale : 'matte:#b2c5c0')
        for (const x of [-1.215, 0, 1.215]) k.box(garage.x + x, 1.1, -0.116, 0.02, 2.24, 0.008, 'matte:#6f8380')
        for (const x of [-1.6, -0.85, 0.85, 1.6]) k.box(garage.x + x, 1.02, -0.1, 0.03, 0.16, 0.03, iron)
        windows.forEach((o) => {
          lights(k, o, 2, dark, { glass: 'glass:#4b5963', edge: 0.065, post: 0.08, z: -0.12 })
          k.box(o.x, o.y - 0.03, 0.02, o.w, 0.06, 0.2, stone)
        })
        k.box(c, 3.43, 0.012, w, 0.38, 0.05, stone)
        // Round plaque. Its words are too small to read in the photographs.
        k.cyl(3.45, 2.93, 0.02, 0.23, 0.23, 0.03, 'enamel:#2d3b4c', 20, Math.PI / 2)
        k.cyl(3.45, 2.93, 0.034, 0.2, 0.2, 0.012, 'enamel:#37485b', 20, Math.PI / 2)
        k.box(6.62, 5.1, 0.05, 0.2, 0.22, 0.09, '#e6e6e2')
        k.box(0.3, 2.72, 0.06, 0.09, 0.12, 0.1, '#d7d7d2')
      })
    }
  )
  // Rounded stone on the two brick piers
  for (const [a, b] of [
    [0, b0],
    [b1, w],
  ])
    k.box((a + b) / 2, pier + 0.05, -0.11, b - a + 0.06, 0.12, 0.3, stone)

  // Glazed storey, a little behind the brick
  k.at(c, 0, -0.16, 0, () => {
    const head = eaves - 0.1
    k.box(0, head + 0.03, 0.02, w, 0.18, 0.12, timber)
    for (const [a, b, lo, n] of [
      [0.04, b0, pier + 0.1, 1],
      [b1, w - 0.04, pier + 0.1, 1],
      [b0, b1, 5.36, 5],
    ])
      lights(k, { x: (a + b) / 2 - c, y: lo, w: b - a, h: head - 0.06 - lo }, n, steel, { z: 0, glass, edge: 0.06, post: 0.09, rows: n > 1 ? 1 : 1 })
    k.box((b0 + b1) / 2 - c, 5.9, 0.01, b1 - b0, 0.05, 0.06, steel)
  })
  // Returns of the recess between the piers
  for (const [x, t] of [
    [b0, 1],
    [b1, -1],
  ])
    k.box(x - t * 0.012, (5.2 + pier) / 2, -0.11, 0.024, pier - 5.2, 0.22, brick)

  // Balcony on dark joists
  const out = 1.12,
    mid = (b0 + b1) / 2,
    wide = b1 - b0
  k.box(mid, 5.24, out / 2 - 0.1, wide, 0.09, out + 0.12, 'wood:#5a4c40')
  k.box(mid, 5.17, out - 0.03, wide + 0.04, 0.26, 0.06, timber)
  for (const t of both) k.box(mid + t * (wide / 2 - 0.01), 5.17, out / 2, 0.06, 0.26, out, timber)
  for (let i = 0; i < 9; i++) k.box(mid + (i / 8 - 0.5) * (wide - 0.3), 5.1, out / 2, 0.07, 0.18, out - 0.08, timber)
  k.at(mid, 0, out - 0.05, 0, () => slats(k, wide, 5.29, 1.02))
  for (const t of both) k.at(mid + t * (wide / 2 - 0.05), 0, out / 2 - 0.02, (t * Math.PI) / 2, () => slats(k, out - 0.12, 5.29, 1.02))
}

/** Side to the cobbled lane, e1, from the street corner. */
function laneSide(s: Stage, p: Plan) {
  const { k, w } = s
  const long = Math.hypot(p.at(w, 11.3)[0] - w, p.at(w, 11.3)[1])
  const turn = 3.7
  const tall = { x: 2.75, y: 2.98, w: 1.5, h: 2.08, deep: 0.2 },
    upper = { x: 7.2, y: 4.36, w: 2.7, h: 0.7, deep: 0.16 },
    vent = { x: 7.2, y: 1.8, w: 2.7, h: 0.64, deep: 0.16 }
  const step = s.ground(w + 0.2, -10.7) + 0.06,
    door = { x: 10.72, y: step, w: 0.96, h: 3.2 - step, deep: 0.14 }
  s.wall(
    {
      a: [w, 0],
      b: p.at(w, 11.3),
      top: [
        [0, pier],
        [turn, pier],
        [turn, sill],
        [long, sill],
      ],
      tint: brick,
      holes: [tall, upper, vent, door],
    },
    (l) =>
      k.at(-l / 2, 0, 0, 0, () => {
        // Band of stone, down round the tall window, up again and on to the door
        const band = (x0: number, x1: number, y0: number, y1: number, z = 0.012) =>
          k.box((x0 + x1) / 2, (y0 + y1) / 2, z, x1 - x0, y1 - y0, 0.05, stone)
        const [l0, l1] = [tall.x - tall.w / 2, tall.x + tall.w / 2]
        band(-0.026, l0 - 0.2, 3.24, 3.62)
        band(l0 - 0.2, l0, 2.6, 3.62)
        band(l0, l1, 2.6, 2.98)
        band(l1, l1 + 0.2, 2.6, 3.62)
        band(l1 + 0.2, door.x + 0.6, 3.24, 3.62)
        band(door.x - 0.62, door.x - 0.48, step - 0.1, 3.24, 0.01)
        band(door.x + 0.48, door.x + 0.6, step - 0.1, 3.24, 0.01)
        k.box(tall.x, tall.y + 0.02, -0.08, tall.w, 0.05, 0.22, stone, 0.2)
        lights(k, tall, 2, dark, { z: -0.14, edge: 0.06, post: 0.07 })
        k.box(tall.x, tall.y + 0.7, -0.13, tall.w, 0.075, 0.07, dark)
        for (const o of [upper, vent]) k.box(o.x, o.y - 0.02, 0, o.w + 0.02, 0.1, 0.3, stone, 0.22)
        lights(k, upper, 3, dark, { z: -0.11, edge: 0.05, post: 0.06 })
        k.box(vent.x, vent.y + 0.32, -0.13, vent.w, 0.64, 0.02, '#1d2022')
        for (let i = 0; i < 8; i++) k.box(vent.x, vent.y + 0.06 + i * 0.075, -0.1, vent.w, 0.055, 0.02, '#3a3e42', 0.6)
        for (let i = 0; i <= 4; i++) k.box(vent.x + (i / 4 - 0.5) * (vent.w - 0.05), vent.y + 0.32, -0.09, 0.05, 0.64, 0.05, dark)
        // White-framed side door with a glazed panel
        const h = door.h
        for (const t of both) k.box(door.x + t * 0.445, step + h / 2, -0.06, 0.07, h, 0.12, '#e9e6da')
        k.box(door.x, 3.165, -0.06, 0.9, 0.07, 0.12, '#e9e6da')
        k.box(door.x, step + h / 2 - 0.03, -0.09, 0.84, h - 0.06, 0.04, '#7b9097')
        k.box(door.x, step + h * 0.64, -0.066, 0.5, h * 0.5, 0.012, 'glass:#4b5963')
        k.box(door.x - 0.33, step + 1, -0.055, 0.03, 0.16, 0.05, '#b9bcb8')
        k.box(door.x, step - 0.055, 0.1, 1.02, 0.14, 0.4, stone)
        k.box(door.x + 0.2, 3.46, 0.09, 0.1, 0.22, 0.12, iron)
        for (const x of [1, 4.4, 6.9]) k.box(x, s.ground(w + 0.2, -x) + 0.32, 0.002, 0.2, 0.07, 0.01, '#3b352c')
        k.rod(l - 0.12, eaves - 0.15, 0.09, l - 0.12, step - 0.2, 0.09, 0.042, iron, 7)
        // Tall lights at the corner, then a strip under the eaves
        k.box(turn / 2, pier + 0.05, -0.11, turn + 0.03, 0.12, 0.3, stone)
        k.box(turn - 0.012, (pier + sill) / 2, -0.11, 0.024, sill - pier, 0.22, brick)
        const head = eaves - 0.08
        k.at(0, 0, -0.16, 0, () => {
          lights(k, { x: turn / 2 + 0.03, y: pier + 0.1, w: turn - 0.06, h: head - pier - 0.12 }, 6, steel, { z: 0, glass, edge: 0.06, post: 0.06 })
          lights(k, { x: (turn + l) / 2, y: sill, w: l - turn, h: head - sill - 0.02 }, 11, steel, { z: 0, glass, edge: 0.05, post: 0.06 })
          k.box(l / 2, head + 0.05, 0, l, 0.14, 0.12, timber)
        })
        k.box((turn + l) / 2, sill + 0.005, -0.08, l - turn, 0.03, 0.2, stone)
      })
  )
}

/** Side above the pub, e3, from the back to the street. */
function pubSide(s: Stage, p: Plan) {
  const { k } = s,
    [x, z] = p.at(0, 11.3)
  const long = Math.hypot(x, z),
    turn = long - 2.62
  const slot = { x: 4.6, y: 6.2, w: 0.42, h: 0.62, deep: 0.18 }
  s.wall(
    { a: [x, z], b: [0, 0], top: [[0, eaves], [turn, eaves], [turn, pier], [long, pier]], tint: brick, holes: [slot] },
    (l) =>
      k.at(-l / 2, 0, 0, 0, () => {
        const c = (turn + l) / 2
        k.box(slot.x, slot.y + 0.31, -0.16, slot.w, slot.h, 0.02, '#1f2224')
        k.box(c, pier + 0.05, -0.11, l - turn + 0.03, 0.12, 0.3, stone)
        k.box(turn + 0.012, (pier + eaves) / 2, -0.11, 0.024, eaves - pier, 0.22, brick)
        k.at(0, 0, -0.16, 0, () => {
          lights(k, { x: c, y: pier + 0.1, w: l - turn - 0.04, h: eaves - pier - 0.2 }, 4, steel, { z: 0, glass, edge: 0.06, post: 0.07 })
          k.box(c, eaves - 0.03, 0, l - turn, 0.14, 0.12, timber)
        })
        k.rod(turn + 0.06, eaves - 0.12, 0.09, turn + 0.06, 1, 0.09, 0.045, iron, 7)
      })
  )
}

function roofs(s: Stage, p: Plan) {
  const { k, w } = s,
    { at, up } = p,
    c = w / 2,
    front0 = -0.62,
    back = 11.62,
    under = '#40372f'
  const [u0, u1] = [c - half, c + half],
    foot = lift(u0, w),
    y0 = eaves - over * pitch
  // Back wall with the brick gable of the attic
  const [r, l] = [at(w, 11.3), at(0, 11.3)],
    wide = Math.hypot(r[0] - l[0], r[1] - l[1]),
    f = wide / w,
    wall = crown - half * slant
  s.wall({ a: r, b: l, tint: brick, top: [[0, eaves], [u0 * f, foot], [u0 * f, wall], [c * f, crown], [u1 * f, wall], [u1 * f, foot], [wide, eaves]] })

  // Main slopes on both sides of the attic
  slope(k, [up(-over, front0, y0), up(u0, front0, foot), up(u0, back, foot), up(-over, back, y0)], slate, under)
  slope(k, [up(w + over, front0, y0), up(w + over, back, y0), up(u1, back, foot), up(u1, front0, foot)], slate, under)
  for (const side of both) {
    const edge = side < 0 ? -over : w + over,
      inner = side < 0 ? u0 : u1
    const beam = (a: V3, b: V3, y: number, r: number, tint: string) => k.rod(a[0], a[1] + y, a[2], b[0], b[1] + y, b[2], r, tint, 6)
    beam(up(edge, front0, y0), up(edge, back, y0), -0.03, 0.06, iron)
    // Dark barge boards at both ends
    for (const v of [front0, back]) {
      const [a, b] = [up(edge, v, y0), up(inner, v, foot)]
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.09, (a[2] + b[2]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]), 0.19, 0.045, timber, 0, 0, Math.atan2(b[1] - a[1], Math.abs(b[0] - a[0])) * -side)
    }
    // Rafter feet under the eaves
    for (let i = 0; i < 17; i++) {
      const v = 0.05 + i * 0.7,
        [a, b] = [up(edge - side * 0.06, v, y0 - 0.1), up(side < 0 ? 0 : w, v, eaves - 0.1)]
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0.72, 0.09, 0.055, '#4a4037', 0, 0, Math.atan2(b[1] - a[1], Math.abs(b[0] - a[0])) * -side)
    }
    // Boarded cheek between the terrace and the back of the slope
    const [m, n] = [at(inner, front0), at(inner, setback)]
    const ends: [P2, P2] = side < 0 ? [m, n] : [n, m]
    s.wall({ a: ends[0], b: ends[1], from: terrace - 0.1, top: foot, tint: timber }, (d) => {
      for (let y = terrace; y < foot; y += 0.16) k.box(0, y, 0.012, d, 0.012, 0.02, '#1f2123')
    })
    k.box((m[0] + n[0]) / 2, foot + 0.03, (m[1] + n[1]) / 2, 0.12, 0.07, setback - front0, 'metal:#6d7477', 0, Math.atan2(n[0] - m[0], n[1] - m[1]))
    // Dark boards above the glass at the front, below the slope
    const tri: P2[] = side < 0 ? [[0, eaves], [u0, foot]] : [[u1, foot], [w, eaves]]
    s.wall({ a: [0, -0.1], b: [w, -0.1], from: eaves - 0.12, top: side < 0 ? [...tri, [u0, eaves - 0.119]] : [[u1, eaves - 0.119], ...tri], tint: timber })
  }
  // Terrace in the slope before the attic, with a balcony front under the verge
  slope(k, [up(u0, front0 + 0.1, terrace), up(u1, front0 + 0.1, terrace), up(u1, setback, terrace), up(u0, setback, terrace)], 'wood:#6b5d50', timber)
  k.box(c, terrace - 0.12, -front0 - 0.05, 2 * half + 0.1, 0.3, 0.08, timber)
  k.box(c, eaves + 0.03, -0.1, 2 * half, 0.34, 0.06, timber)
  k.at(c, 0, -front0, 0, () => slats(k, 2 * half, terrace, 1.05))
  // Thin steel rods hang from the verge to the balcony below
  for (const u of [1.35, 5.86]) k.rod(u, lift(u, w) + 0.05, -front0 - 0.05, u, 6.35, 1.05, 0.012, steel, 5)

  // Attic: a strip of lights at each side, a glazed gable to the front
  const lean = 0.52,
    rim = crown - (half + lean) * slant,
    [v0, v1] = [setback - 0.62, back - 0.02]
  slope(k, [up(u0 - lean, v0, rim), up(c, v0, crown), up(c, v1, crown), up(u0 - lean, v1, rim)], slate, under)
  slope(k, [up(u1 + lean, v0, rim), up(u1 + lean, v1, rim), up(c, v1, crown), up(c, v0, crown)], slate, under)
  k.rod(...up(c, v0, crown + 0.02), ...up(c, v1, crown + 0.02), 0.075, 'slate:#6d6b68', 8)
  for (const side of both) {
    const [a, b] = [at(side < 0 ? u0 : u1, 11.3), at(side < 0 ? u0 : u1, setback)]
    const ends: [P2, P2] = side < 0 ? [a, b] : [b, a]
    s.wall({ a: ends[0], b: ends[1], from: foot - 0.3, top: wall - 0.02, tint: timber }, (d) => {
      const h = wall - foot - 0.14
      for (const t of both) lights(k, { x: (t * d) / 4, y: foot + 0.06, w: d / 2 - 0.12, h }, 5, steel, { z: 0.02, glass, edge: 0.05, post: 0.08, deep: 0.05 })
      k.box(0, wall - 0.04, 0.03, d, 0.1, 0.07, timber)
    })
    const e = side < 0 ? u0 - lean : u1 + lean
    k.rod(...up(e, v0, rim - 0.03), ...up(e, v1, rim - 0.03), 0.05, iron, 6)
    for (const v of [v0, v1]) {
      const [m, n] = [up(e, v, rim), up(c, v, crown)]
      k.box((m[0] + n[0]) / 2, (m[1] + n[1]) / 2 - 0.08, m[2], Math.hypot(n[0] - m[0], n[1] - m[1]), 0.17, 0.045, v === v0 ? '#b8b2a4' : timber, 0, 0, Math.atan2(n[1] - m[1], Math.abs(n[0] - m[0])) * -side)
    }
    // Two rooflights in the slope towards the pub, one towards the lane
    for (const v of side < 0 ? [5.3, 7.1] : [6.4]) {
      const u = side < 0 ? 0.72 : w - 0.72,
        q = up(u, v, lift(u, w) + 0.05)
      k.box(...q, 1, 0.07, 1.25, '#4b5053', 0, 0, Math.atan(pitch) * -side)
      k.box(q[0], q[1] + 0.03, q[2], 0.86, 0.05, 1.1, 'glass:#8b9aa2', 0, 0, Math.atan(pitch) * -side)
    }
  }
  const [gl, gr] = [at(u0, setback), at(u1, setback)]
  s.wall({ a: gl, b: gr, from: terrace - 0.1, top: [[0, wall], [half, crown - 0.02], [2 * half, wall]], tint: 'matte:#4d565a' }, () => {
    const low = terrace + 0.06
    lights(k, { x: 0, y: low, w: 2 * half - 0.2, h: 1.78 }, 4, steel, { z: 0.03, glass, edge: 0.07, post: 0.08, deep: 0.06 })
    for (const t of both) {
      // Sloping lights over the doors
      const p = [
        [t * 0.08, low + 1.86],
        [t * (half - 0.32), low + 1.86],
        [t * 0.08, crown - 0.42],
      ].map(([x, y]): V3 => [x, y, 0.03])
      k.tri(p[0], p[1], p[2], glass)
      k.rod(...p[0], ...p[1], 0.035, steel, 5)
      k.rod(...p[1], ...p[2], 0.035, steel, 5)
      k.rod(...p[2], ...p[0], 0.035, steel, 5)
    }
  })
  // Metal flue and stack with louvres on the ridge, and a dish at the back
  const flue = up(u0 + 0.55, 7.8, wall + 0.55 * slant)
  k.cyl(flue[0], flue[1] + 0.55, flue[2], 0.09, 0.09, 1.3, 'metal:#aeb3b4', 10)
  k.cyl(flue[0], flue[1] + 1.22, flue[2], 0.13, 0.13, 0.12, 'metal:#8d9294', 10)
  const vent = up(c, 6.8, crown)
  k.box(vent[0], crown + 0.35, vent[2], 0.62, 0.9, 0.62, 'metal:#5b646a')
  for (let i = 0; i < 4; i++) k.box(vent[0], crown + 0.42 + i * 0.1, vent[2], 0.66, 0.02, 0.66, 'metal:#3b4347')
  k.cyl(vent[0], crown + 0.92, vent[2], 0.14, 0.17, 0.24, 'metal:#8d9294', 12)
  const dish = up(c - 0.4, 11.45, crown + 0.5)
  k.rod(dish[0], crown - 0.4, dish[2], dish[0], dish[1], dish[2], 0.022, '#7d8182', 6)
  k.cyl(dish[0] - 0.08, dish[1], dish[2] + 0.12, 0.36, 0.3, 0.05, '#c08f78', 14, Math.PI / 2 - 0.3, 0, 0.5)
}

const model: BuildingDetail = {
  id: 'w146355865',
  name: 'House at the mouth of Honey Hill',
  view: [-264.5, -728.5, -277, -731.9, 4.2],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    stage(k, site, 0, 3.6, (s) => {
      const p = plan(s, site.points)
      front(s)
      laneSide(s, p)
      pubSide(s, p)
      roofs(s, p)
    })
    return true
  },
}
export default model
