import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { sheet } from './placeParts'
import {
  around,
  buff,
  came,
  chance,
  coping,
  crown,
  fill,
  flat,
  glass,
  iron,
  jamb as jambStone,
  lead,
  leads,
  mortar,
  mould,
  ochre,
  outline,
  pale,
  pierced,
  plane,
  quad,
  ribbon,
  shade,
  sides,
  slab,
  smallRubble,
  sooty,
  stones,
  worn,
  type Arch,
  type Bed,
  type Hole,
  type P3,
  type Stone,
} from './roundChurchStone'
import { cut } from './roundChurchWest'

// Chancel and its two aisles under three parallel roofs, with the bell turret
// and vestry on the north side. The plan keeps the corners of the mapped
// outline: X runs east along the axis of the church and Z to the south.
const ridge = 9.3,
  valley = 6.45,
  south = 9.4,
  north = -9.4,
  bay = 3.17
/** The east wall is a little out of square. */
const eastAt = (v: number) => 14.92 + v * 0.0399
const slate = 'slate:#c3c4c0'

const greyStone: Bed = {
  scan: 'portland',
  high: [0.16, 0.25],
  long: [0.24, 0.52],
  joint: 0.014,
  tones: [
    [limestone('#a8a8a3'), 0.95],
    [limestone('#a0a09d'), 0.92],
    [limestone('#b6b5ad'), 1.05],
    [limestone('#9c9c9a'), 0.88],
    [limestone('#aca596'), 0.95],
    [limestone('#999896'), 0.84],
  ],
}
// Finer, closely matched grey blocks around the west window of the north aisle.
const northGable: Bed = {
  ...greyStone,
  high: [0.15, 0.22],
  long: [0.22, 0.46],
  joint: 0.011,
  tones: [
    [limestone('#a0a09e'), 0.97],
    [limestone('#a5a4a1'), 1],
    [limestone('#9b9c9c'), 0.95],
    [limestone('#a7a49d'), 0.98],
  ],
}
const turretStone: Bed = {
  ...greyStone,
  high: [0.2, 0.27],
  long: [0.3, 0.62],
  tones: [
    [limestone('#b0aea3'), 1.02],
    [limestone('#aaa89e'), 0.95],
    [limestone('#b8b7ae'), 1.08],
    [limestone('#a4a29b'), 0.95],
    [limestone('#afa799'), 1],
    [limestone('#a4a3a0'), 0.92],
  ],
}
const bellStone: Bed = {
  scan: 'portland',
  high: [0.26, 0.32],
  long: [0.2, 0.5],
  joint: 0.006,
  tones: [
    [limestone('#b0a58f'), 1.03],
    [limestone('#aea38c'), 1],
    [limestone('#b3ab98'), 1.06],
  ],
}

/** Paint a wall from its left end to its right, as seen from outside. */
function wall(k: Kit, [x, z]: Vec2, [X, Z]: Vec2, paint: (w: number) => void) {
  k.at(x, 0, z, Math.atan2(z - Z, X - x), () => paint(Math.hypot(X - x, Z - z)))
}
/** Bar of a coping along a rake, with its front, top and back. */
function rake(k: Kit, [x, y]: Vec2, [X, Y]: Vec2, front: number, back: number, drop: number) {
  const g = coping.grain,
    d = Math.hypot(X - x, Y - y),
    t = 0.1,
    [nx, ny] = [(-(Y - y) / d) * t, ((X - x) / d) * t]
  const face = (a: P3, b: P3, c: P3, e: P3, w: number, s: Stone) =>
    quad(k, a, b, c, e, s, [
      [0, 0],
      [d * g, 0],
      [d * g, w * g],
      [0, w * g],
    ])
  face([x, y, front], [X, Y, front], [X + nx, Y + ny, front], [x + nx, y + ny, front], t, coping)
  face(
    [x + nx, y + ny, front],
    [X + nx, Y + ny, front],
    [X + nx, Y + ny, back],
    [x + nx, y + ny, back],
    front - back,
    {
      ...coping,
      light: 0.85,
    }
  )
  face([X, Y - drop, back], [x, y - drop, back], [x + nx, y + ny, back], [X + nx, Y + ny, back], drop, worn)
  flat(k, [x, y, front], [X, Y, front], [X, Y, 0], [x, y, 0], shade)
}
/** Openwork cross on the point of a gable, with a frame that joins its arms. */
function cross(k: Kit, x: number, y: number, z: number, tint: string, sort: 'ring' | 'diamond', size = 0.36) {
  k.box(x, y + 0.12, z, 0.24, 0.36, 0.26, tint)
  k.cyl(x, y + 0.36, z, 0.075, 0.13, 0.16, tint, 8)
  k.at(x, y + 0.5 + size, z, 0, () => {
    k.box(0, 0, 0, 2 * size, 0.07, 0.09, tint)
    k.box(0, 0, 0, 0.07, 2 * size + 0.1, 0.09, tint)
    const n = sort === 'ring' ? 16 : 4,
      r = size * (sort === 'ring' ? 0.66 : 0.8)
    for (let i = 0; i < n; i++) {
      const [a, b] = [(2 * Math.PI * i) / n, (2 * Math.PI * (i + 1)) / n]
      k.rod(r * Math.cos(a), r * Math.sin(a), 0, r * Math.cos(b), r * Math.sin(b), 0, 0.032, tint, 5)
    }
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * i) / 2,
        [c, s] = [Math.cos(a), Math.sin(a)]
      k.box(size * c, size * s, 0, 0.13, 0.13, 0.085, tint, 0, 0, Math.PI / 4)
      if (sort === 'diamond')
        k.box(0.34 * size * (c - s), 0.34 * size * (s + c), 0, 0.075, 0.075, 0.05, tint, 0, 0, 0)
    }
  })
}

type Window = Arch & { jamb: number; deep: number; label?: number; bars?: number; tone?: Stone }
/** Splayed frame of a window and the label over its head. */
function frame(k: Kit, o: Window) {
  const { jamb, deep, label = 0.12, tone = jambStone } = o,
    n = 7,
    line = (g: number, foot = o.foot) => outline(o, g, n, foot)
  mould(
    k,
    [line(jamb), line(jamb * 0.8), line(jamb * 0.45), line(jamb * 0.4), line(0)],
    [0.008, 0.008, -deep * 0.5, -deep * 0.5, -deep],
    [
      tone,
      { ...tone, light: tone.light * 0.92 },
      { ...tone, light: tone.light * 0.75 },
      { ...tone, light: tone.light * 0.85 },
    ]
  )
  const drip = (g: number) => outline(o, g, n, o.spring - 0.12)
  mould(k, [drip(jamb + label), drip(jamb + label * 0.8), drip(jamb)], [0.008, 0.09, 0.05], [worn, sooty])
  for (const s of sides)
    slab(k, o.x + s * (o.half + jamb + label * 0.7), o.spring - 0.15, 0.05, 0.16, 0.13, 0.13, worn)
  // Sloping sill
  const r = o.half + jamb
  plane(
    k,
    [o.x - r, o.foot - 0.12, 0.05],
    [o.x + r, o.foot - 0.12, 0.05],
    [o.x + o.half, o.foot + 0.03, -deep],
    [o.x - o.half, o.foot + 0.03, -deep],
    buff
  )
  slab(k, o.x, o.foot - 0.15, 0.02, 2 * r + 0.06, 0.07, 0.1, worn)
}
/** Stone bars and cusped heads in front of the glass, or in front of louvres. */
function tracery(k: Kit, o: Window, lights: number, { louvres = false, transom = 0, spring = 0 } = {}) {
  const z = -o.deep + 0.05,
    back = -o.deep - 0.06,
    bar = o.half > 0.8 ? 0.09 : 0.065,
    clear = (2 * o.half - (lights - 1) * bar) / lights,
    tint = jambStone.tint,
    stone: Stone = { tint, grain: 1.6, light: 0.92 },
    line = outline(o, 0, 7)
  fill(k, line, back, louvres ? '#1b1a18' : glass)
  if (!louvres) leads(k, o, back + 0.012, [0.39, 0.5], 0.016)
  const head = spring || o.spring - clear * 0.42
  for (let i = 1; i < lights; i++) {
    const u = o.x - o.half + i * (clear + bar) - bar / 2,
      top = crown(o, u)
    slab(k, u, (o.foot + top) / 2, z - 0.05, bar, top - o.foot, 0.1, stone)
  }
  if (transom) slab(k, o.x, transom, z - 0.05, 2 * o.half, 0.09, 0.1, stone)
  for (let i = 0; i < lights; i++) {
    const u = o.x - o.half + clear / 2 + i * (clear + bar),
      half = clear / 2
    for (const y of transom ? [head, transom - 0.05 - clear * 0.62] : [head]) {
      const a: Arch = { x: u, half, foot: y, spring: y, rise: clear * 0.6 },
        inner = outline(a, 0, 3).slice(1, -1),
        outer = outline(a, 0.07, 3).slice(1, -1)
      for (let j = 1; j < inner.length; j++)
        plane(k, [...inner[j - 1], z], [...inner[j], z], [...outer[j], z], [...outer[j - 1], z], stone)
      // Cusps
      for (const s of sides)
        k.tri(
          [u + s * half, y + clear * 0.02, z - 0.01],
          [u + s * half, y + clear * 0.34, z - 0.01],
          [u + s * half * 0.5, y + clear * 0.2, z - 0.01],
          tint
        )
      const tip = y + a.rise,
        above = crown(o, u)
      if (y === head && above > tip + 0.12) {
        // Panels over each light: a bar from its point, with small heads
        slab(k, u, (tip + above) / 2, z - 0.05, 0.055, above - tip, 0.09, stone)
        if (above > tip + 0.35)
          for (const s of sides) {
            const m = u + s * (half / 2 + 0.01),
              h = half / 2,
              top = Math.min(crown(o, m - h), crown(o, m + h)) - 0.02
            if (top - tip < 0.18) continue
            const small = outline(
              { x: m, half: h - 0.015, foot: top - h * 1.2, spring: top - h * 1.2, rise: h * 1.1 },
              0,
              3
            ).slice(1, -1)
            ribbon(k, small, 0.045, z, tint)
          }
      }
    }
    if (louvres) {
      const n = Math.round((head + clear * 0.45 - o.foot) / 0.15)
      for (let j = 0; j < n; j++) {
        const y = o.foot + 0.05 + j * 0.15
        flat(
          k,
          [u - half, y, back + 0.16],
          [u + half, y, back + 0.16],
          [u + half, y + 0.12, back + 0.02],
          [u - half, y + 0.12, back + 0.02],
          '#3c3934'
        )
      }
    } else for (let y = o.foot + 0.5; y < head; y += 0.52) k.box(u, y, back + 0.03, clear, 0.022, 0.025, came)
  }
}
/** Iron rails across the foot of a window. */
function guard(k: Kit, o: Window) {
  const w = 2 * (o.half + o.jamb) - 0.04,
    y = o.foot - 0.1,
    n = Math.round(w / 0.13)
  for (const v of [0.07, 0.36]) k.box(o.x, y + v, 0.09, w, 0.025, 0.025, iron)
  for (let i = 0; i <= n; i++) k.cyl(o.x - w / 2 + (i * w) / n, y + 0.26, 0.09, 0.003, 0.011, 0.52, iron, 3)
}

const gableTop = (middle: number, half: number, foot: number, top: number) => (x: number) =>
  foot + (top - foot) * (1 - Math.min(1, Math.abs(x - middle) / half))

function eastFront(k: Kit) {
  wall(k, [15.3, 9.52], [14.54, -9.52], (w) => {
    // Each gable keeps its own window. The middle one carries a transom.
    const half = w / 6
    const windows = [half, 3 * half, 5 * half].map(
      (x, i): Window => ({
        x: x + [0.12, 0, -0.12][i],
        half: 1.17,
        foot: 1.95,
        spring: 4.45,
        rise: 1.72,
        jamb: 0.36,
        deep: 0.34,
        label: 0.13,
      })
    )
    const slits = [half, 3 * half, 5 * half].map(
      (x): Arch => ({ x, half: 0.17, foot: 7.2, spring: 7.92, rise: 0.27 })
    )
    const holes: Hole[] = [
      ...windows.map((arch) => ({ arch, grow: 0.36 })),
      ...slits.map((arch) => ({ arch, grow: 0.05 })),
    ]
    for (const [i, slit] of slits.entries()) {
      const middle = slit.x,
        top = gableTop(middle, half, 6.55, 9.42)
      pierced(k, [i * half * 2, (i + 1) * half * 2], -0.4, top, smallRubble, holes, { more: [middle] })
      const line = (g: number) => outline(slit, g, 4)
      mould(k, [line(0.17), line(0.03), line(0)], [0.012, 0.012, -0.2], [ochre, worn])
      fill(k, line(0), -0.2, shade)
      slab(k, middle, 7.13, 0.01, 0.6, 0.14, 0.06, buff)
      for (const s of sides) rake(k, [middle + s * (half - 0.02), 6.5], [middle, 9.45], 0.09, -0.34, 0.5)
      cross(k, middle, 9.42, -0.12, 'portland:#4f4a42', 'diamond', 0.38)
    }
    for (const [i, o] of windows.entries()) {
      frame(k, o)
      tracery(k, o, 3, { transom: i === 1 ? 3.4 : 0, spring: i === 1 ? 4.55 : 4.35 })
      guard(k, o)
    }
    // Kneelers at the valleys, with a stone spout under each
    for (const x of [2 * half, 4 * half]) slab(k, x, 6.42, 0, 0.42, 0.22, 0.24, worn)
    slab(k, w / 2, 0.2, 0.05, w + 0.14, 0.9, 0.14, worn)
    slab(k, w / 2, 0.69, 0.02, w + 0.08, 0.08, 0.1, buff)
    for (const x of [0, w]) {
      const s = x ? -1 : 1
      for (let y = 0.7, i = 0; y < 6.3; y += 0.36, i++)
        slab(k, x + (s * (i % 2 ? 0.42 : 0.26)) / 2, y + 0.18, 0, i % 2 ? 0.42 : 0.26, 0.345, 0.05, buff)
      slab(k, x + s * 0.1, 6.42, 0, 0.34, 0.24, 0.24, worn)
    }
    k.cyl(0.62, 3.3, 0.11, 0.05, 0.05, 6.1, '#3b4044', 10)
    k.box(0.62, 6.35, 0.13, 0.26, 0.24, 0.22, '#3b4044')
    for (const y of [1.2, 3.2, 5.2]) k.box(0.62, y, 0.07, 0.17, 0.06, 0.12, '#3b4044')
  })
}

function southSide(k: Kit) {
  wall(k, [3.49, 9.34], [15.3, 9.52], (w) => {
    const windows = [2.55, 6.05, 9.55].map(
      (x): Window => ({
        x,
        half: 0.92,
        foot: 2.05,
        spring: 4.15,
        rise: 1.25,
        jamb: 0.28,
        deep: 0.3,
        label: 0.12,
      })
    )
    pierced(
      k,
      [0, w],
      -0.4,
      6.2,
      smallRubble,
      windows.map((arch) => ({ arch, grow: 0.28 }))
    )
    for (const o of windows) {
      frame(k, o)
      tracery(k, o, 3)
      guard(k, o)
    }
    slab(k, w / 2, 0.2, 0.05, w, 0.9, 0.14, worn)
    slab(k, w / 2, 0.69, 0.02, w, 0.08, 0.1, buff)
    // Lead gutter on a moulded eaves course
    slab(k, w / 2, 6.12, 0.05, w, 0.16, 0.18, worn)
    k.box(w / 2, 6.27, 0.17, w + 0.1, 0.13, 0.16, '#33383c')
    // Buttress with two set-offs, at the corner by the round nave
    buttress(k, 0.32, 0.62, [
      [2.3, 0.42, 0.3],
      [4.6, 0.26, 0.35],
    ])
    k.cyl(1.05, 3.1, 0.1, 0.05, 0.05, 6.1, '#3b4044', 10)
  })
}
function buttress(k: Kit, x: number, w: number, stages: [top: number, out: number, fall: number][]) {
  let low = -0.4
  for (const [i, [top, out, fall]] of stages.entries()) {
    const next = stages[i + 1]?.[1] ?? 0
    slab(k, x, (low + top) / 2, out / 2 - 0.02, w, top - low, out + 0.04, {
      tint: 'rubble:#e2cda6',
      grain: 1.7,
      light: 1.6,
    })
    for (const s of sides)
      for (let y = Math.max(low, 0.3), j = 0; y < top - 0.3; y += 0.36, j++)
        slab(
          k,
          x + s * (w / 2 - (j % 2 ? 0.13 : 0.08)),
          y + 0.17,
          out - 0.03,
          j % 2 ? 0.27 : 0.17,
          0.34,
          0.075,
          buff
        )
    const [l, r, f] = [x - w / 2 - 0.03, x + w / 2 + 0.03, out + 0.05]
    plane(k, [l, top, f], [r, top, f], [r, top + fall, next], [l, top + fall, next], coping)
    slab(k, x, top - 0.04, out / 2, w + 0.06, 0.08, out + 0.1, coping)
    for (const u of [l, r]) k.tri([u, top, next], [u, top, f], [u, top + fall, next], coping.tint)
    low = top
  }
  slab(k, x, 0.1, 0.2, w + 0.14, 0.8, 0.6, worn)
}

/** Lower than the round roof where it meets the west walls, so out of sight. */
const buried = (v: number, y: number) => {
  const r = Math.hypot(cut, v)
  return r < 7.7 && y < 4.2 + 0.72 * (8.17 - r)
}
/** West ends of the two aisles over the round roof, and the gable of the chancel behind the drum. */
function westGables(k: Kit) {
  k.at(cut, 0, 0, -Math.PI / 2, () => {
    // North aisle with a louvred window of two lights
    const n = -6.2,
      half = 3.03,
      line = gableTop(n, half, 6.55, 9.5)
    const bell: Window = {
      x: n + 0.05,
      half: 0.53,
      foot: 6.55,
      spring: 7.72,
      rise: 0.42,
      low: 'four',
      jamb: 0.15,
      deep: 0.26,
      label: 0.11,
      tone: ochre,
    }
    const holes: Hole[] = [{ arch: bell, grow: 0.15 }]
    pierced(k, [north, -bay], -0.4, line, mortar, holes, { z: -0.02, more: [n] })
    stones(k, [north, -bay], [-0.2, 9.5], northGable, 210, {
      holes,
      line,
      hidden: buried,
      grime: (x, y) =>
        1 -
        0.35 * Math.max(0, 1 - Math.abs(x + 6.8) / 1.1) * (y < 4.6 ? 1 : 0) -
        0.24 * Math.max(0, 1 - (line(x) - y) / 1.2),
    })
    frame(k, bell)
    tracery(k, bell, 2, { louvres: true })
    // Relieving arch of rough wedge stones over the label
    const outer = outline(bell, 0.62, 7, bell.spring).slice(1, -1),
      inner = outline(bell, 0.3, 7, bell.spring).slice(1, -1)
    for (let i = 1; i < outer.length; i++) {
      const s: Stone = { tint: 'rubble:#c5cad5', grain: 1, light: 1.6 + 0.6 * chance(i * 3.7) }
      quad(
        k,
        [...inner[i - 1], 0.012],
        [...inner[i], 0.012],
        [...outer[i], 0.012],
        [...outer[i - 1], 0.012],
        s,
        [
          [1, 1.25],
          [1.18, 1.25],
          [1.18, 1.5],
          [1, 1.5],
        ]
      )
    }
    for (const s of sides) rake(k, [n + s * half, 6.52], [n, 9.5], 0.09, -0.34, 0.5)
    cross(k, n, 9.48, -0.1, 'portland:#a59a86', 'diamond', 0.4)
    // South aisle with one small round-headed window
    const m = 6.25,
      wide = 3.09,
      rise = gableTop(m, wide, 6.55, 9.5),
      small: Window = {
        x: m,
        half: 0.36,
        foot: 6.95,
        spring: 7.72,
        rise: 0.4,
        jamb: 0.16,
        deep: 0.26,
        label: 0.09,
      },
      gap: Hole[] = [{ arch: small, grow: 0.16 }]
    pierced(k, [bay, south], -0.4, rise, mortar, gap, { z: -0.02, more: [m] })
    stones(k, [bay, south], [-0.2, 9.5], greyStone, 340, { holes: gap, line: rise, hidden: buried })
    frame(k, small)
    tracery(k, small, 2, { louvres: true })
    for (const s of sides) rake(k, [m + s * wide, 6.52], [m, 9.5], 0.09, -0.34, 0.5)
    cross(k, m, 9.48, -0.1, 'portland:#a59a86', 'diamond', 0.4)
  })
  // The chancel gable stands farther east, over a lead flat behind the drum.
  const back = 5.6
  k.at(back, 0, 0, -Math.PI / 2, () => {
    const top = gableTop(0, bay, 6.6, 9.5),
      slit: Arch = { x: 0, half: 0.2, foot: 8.1, spring: 8.45, rise: 0.3 }
    pierced(
      k,
      [-bay, bay],
      6.3,
      top,
      { ...worn, tint: 'portland:#c4baa6', grain: 2.6 },
      [{ arch: slit, grow: 0 }],
      { more: [0] }
    )
    fill(k, outline(slit, 0.03, 4), -0.05, shade)
    for (const s of sides) rake(k, [s * bay, 6.55], [0, 9.5], 0.09, -0.34, 0.5)
    cross(k, 0, 9.48, -0.1, 'portland:#a59a86', 'diamond', 0.38)
  })
  flat(k, [cut, valley, bay], [back, valley, bay], [back, valley, -bay], [cut, valley, -bay], lead)
}

function roofs(k: Kit) {
  const slope = (from: number, eave: number, top: number, low = valley) => {
    // From the eaves up to the ridge, between the west gable and the east wall
    const [a, b]: [P3, P3] = [
      [from, low, eave],
      [eastAt(eave) - 0.2, low, eave],
    ]
    const [c, d]: [P3, P3] = [
      [eastAt(top) - 0.2, ridge, top],
      [from, ridge, top],
    ]
    sheet(k, eave > top ? [a, b, c, d] : [b, a, d, c], slate)
  }
  const west = cut + 0.2
  slope(west, south + 0.2, 6.25, 6.22)
  slope(west, bay, 6.25)
  slope(5.75, bay, 0)
  slope(5.75, -bay, 0)
  slope(west, -bay, -6.2)
  slope(west, north - 0.2, -6.2, 6.22)
  for (const [from, v] of [
    [west, 6.25],
    [5.75, 0],
    [west, -6.2],
  ])
    k.rod(from, ridge + 0.02, v, eastAt(v) - 0.25, ridge + 0.02, v, 0.07, 'metal:#6f767c', 6)
  for (const v of [-bay, bay])
    k.box((west + eastAt(v)) / 2, valley + 0.02, v, eastAt(v) - west - 0.3, 0.05, 0.36, lead)
}

function northSide(k: Kit) {
  const plain = (a: Vec2, b: Vec2, low: number, top: number) =>
    wall(k, a, b, (w) => pierced(k, [0, w], low, top, smallRubble))
  // Openings on this side are not known, so the walls stay plain.
  plain([14.54, -9.52], [11.59, -9.4], -0.4, 6.2)
  plain([11.59, -9.4], [3.6, -9.35], 3, 6.2)
  k.box(9.1, 6.24, -9.56, 11, 0.13, 0.16, '#33383c')
  wall(k, [11.59, -9.4], [11.6, -12.62], (w) => {
    pierced(k, [0, w], -0.4, 3.2, smallRubble)
    slab(k, w / 2, 3.24, -0.1, w + 0.1, 0.1, 0.34, coping)
  })
  wall(k, [11.6, -12.62], [3.73, -12.66], (w) => {
    pierced(k, [0, w], -0.4, 3.2, smallRubble)
    slab(k, w / 2, 3.24, -0.1, w + 0.1, 0.1, 0.34, coping)
  })
  wall(k, [3.73, -12.66], [3.7, -10.6], (w) => {
    pierced(k, [0, w], -0.4, 3.2, mortar, [], { z: -0.02 })
    stones(k, [0, w], [-0.2, 3.2], greyStone, 500)
    slab(k, w / 2, 3.24, -0.1, w + 0.1, 0.1, 0.34, coping)
  })
  flat(k, [3.8, 3, -9.4], [11.6, 3, -9.4], [11.6, 3, -12.6], [3.8, 3, -12.6], lead)
}

/** Eight-sided bell turret of the late Middle Ages. */
function turret(k: Kit) {
  const r = 1.25,
    side = 2 * r * Math.tan(Math.PI / 8),
    h = side / 2
  k.at(4, 0, -9.85, 0, () => {
    for (let i = 0; i < 8; i++) {
      const deg = i * 45
      around(k, r, deg, () => {
        // Front faces are numbered from the west to the north.
        const seen = [0, 1, 2, 6, 7].includes(i),
          low = seen ? -0.3 : i === 5 ? 5.6 : 2.9
        const door: Window = {
          x: 0.02,
          half: 0.33,
          foot: 0,
          spring: 1.45,
          rise: 0.5,
          jamb: 0.13,
          deep: 0.2,
          label: 0.001,
        }
        const holes: Hole[] = i === 7 ? [{ arch: door, grow: 0.13 }] : []
        const grime = (x: number, y: number) =>
          1 -
          0.3 * Math.max(0, 1 - Math.abs(y - 5) / 0.8) -
          0.28 * Math.max(0, 1 - y / 2.6) -
          0.05 * Math.abs(x)
        pierced(k, [-h, h], low - 0.1, 7.7, mortar, holes, { z: -0.015 })
        stones(k, [-h, h], [low, 5.25], turretStone, 600 + i * 13, { holes, grime })
        stones(k, [-h, h], [5.38, 7.66], turretStone, 700 + i * 13, { grime })
        const band = (y: number, tall: number, out: number, s: Stone, depth = 0.12) =>
          slab(k, 0, y, out - depth / 2, 2 * (r + out) * Math.tan(Math.PI / 8), tall, depth, s)
        if (i !== 5) {
          band(5.29, 0.1, 0.08, sooty)
          band(5.35, 0.05, 0.05, worn)
        }
        band(7.68, 0.09, 0.05, buff)
        // Bell stage in ochre stone, with two louvred lights in every face
        const bell: Window = {
          x: 0,
          half: 0.335,
          foot: 7.83,
          spring: 8.98,
          rise: 0.27,
          low: 'four',
          jamb: 0.07,
          deep: 0.2,
          label: 0.001,
        }
        pierced(k, [-h, h], 7.7, 9.62, ochre, [{ arch: bell, grow: 0.07 }], { z: -0.01 })
        stones(k, [-h, h], [7.72, 9.62], bellStone, 800 + i * 7, { holes: [{ arch: bell, grow: 0.07 }] })
        const n = 6,
          line = (g: number) => outline(bell, g, n)
        mould(k, [line(0.07), line(0.03), line(0)], [0.004, -0.06, -0.2], [ochre, { ...ochre, light: 0.8 }])
        slab(k, 0, 7.78, -0.03, 0.82, 0.1, 0.2, buff)
        tracery(k, bell, 2, { louvres: true })
        // Cornice, then a plain parapet in renewed stone
        band(9.62, 0.07, 0.06, buff)
        band(9.7, 0.1, 0.15, worn, 0.2)
        const tilt = (a: number, y: number, b: number, v: number, s: Stone) => {
          const [p, q] = [(r + a) * Math.tan(Math.PI / 8), (r + b) * Math.tan(Math.PI / 8)]
          plane(k, [-p, y, a], [p, y, a], [q, v, b], [-q, v, b], s)
        }
        tilt(0.15, 9.75, -0.02, 9.86, coping)
        const t = (r - 0.03) * Math.tan(Math.PI / 8)
        plane(k, [-t, 9.8, -0.03], [t, 9.8, -0.03], [t, 10.52, -0.03], [-t, 10.52, -0.03], {
          ...pale,
          grain: 1.45,
          light: 0.98,
        })
        band(10.56, 0.08, 0.03, pale, 0.14)
        tilt(0.03, 10.6, -0.14, 10.68, coping)
        k.tri([-0.5, 10.64, -0.1], [0.5, 10.64, -0.1], [0, 10.64, -r], lead)
        // Carved heads look out from the corners of the cornice.
        k.at(h + 0.045, 9.77, 0.1, Math.PI / 8, () => {
          k.cyl(0, 0.02, 0.02, 0.07, 0.11, 0.2, worn.tint, 7)
          k.box(0, -0.1, -0.02, 0.12, 0.12, 0.16, worn.tint)
        })
        if (i === 7) stairDoor(k, door)
        if (i === 0) {
          // Barred light of the stair, with a gilt quatrefoil behind the glass
          slab(k, 0, 1.55, 0.01, 0.6, 0.6, 0.05, worn)
          k.box(0, 1.55, 0.036, 0.42, 0.42, 0.01, shade)
          for (const [x, y] of [
            [-0.05, 0],
            [0.05, 0],
            [0, 0.05],
            [0, -0.05],
          ])
            k.cyl(x, 1.55 + y, 0.045, 0.045, 0.045, 0.008, '#d5a62e', 10, Math.PI / 2)
        }
      })
    }
  })
}
function stairDoor(k: Kit, o: Window) {
  const line = (g: number) => outline(o, g, 6)
  mould(k, [line(0.13), line(0.07), line(0)], [0.012, -0.02, -0.2], [ochre, buff])
  fill(k, line(0), -0.2, 'matte:#3a2c24')
  for (let i = 1; i < 5; i++) {
    const x = o.x - o.half + (i * 2 * o.half) / 5
    k.box(x, (crown(o, x) - 0.02) / 2, -0.19, 0.012, crown(o, x) - 0.02, 0.012, '#1f1815')
  }
  for (const y of [0.4, 1.35]) k.box(o.x - 0.04, y, -0.185, 0.52, 0.05, 0.014, iron)
  k.cyl(o.x + 0.2, 0.95, -0.17, 0.035, 0.035, 0.03, iron, 8, Math.PI / 2)
  slab(k, o.x, -0.05, 0.05, 0.96, 0.2, 0.4, buff)
}

export function chancel(k: Kit) {
  westGables(k)
  roofs(k)
  eastFront(k)
  southSide(k)
  northSide(k)
  turret(k)
}
