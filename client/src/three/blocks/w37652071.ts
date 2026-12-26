import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { courtBeds, courtFront } from '../regional/ainsworthModelsPlan'
import { balconet, plastic, roofs } from '../regional/ainsworthParts'
import {
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, flat, sheet, type Point } from '../regional/homeFinish'
import { shrub } from '../regional/placeParts'
import { before } from '../regional/sturtonCornersPlan'
import { boxAlong, lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Chancellors Court, 2 to 14 Ainsworth Place: flats of yellow brick with a high part of four
// floors and a lower one of three, each with a slope to the front and a flat roof behind.
// White windows, tall doors behind blue-green railings and a stair hall behind glass at the corner.
// Seen on: https://www.rightmove.co.uk/properties/167440616 (three outside photographs without
// a date, online in December 2026). Openings are scaled from these, roofs from the 2019 survey.
// The east and south walls are estimates apart from the pieces in the garden photograph.
const pale = coat('gault:#c9b083'),
  warm = coat('gault:#bf9f6d'),
  slates = coat('slate:#54575d'),
  felt = flat('#686b6d')
const teal = '#3c9c96',
  deepTeal = '#2f8a86',
  white = '#f0f0ee',
  iron = '#23262a'
const floors = [0, 2.75, 5.5, 8.25],
  head = 2.3
const tall = { eaves: 11, top: 13.15, flat: 11.4, deep: 4.3 },
  low = { eaves: 8.25, top: 10.35, flat: 8.75, deep: 4.3 },
  lean = 0.5
const upper: Bands = [
    [2.72, warm],
    [99, pale],
  ],
  lower: Bands = [[99, warm]]

const at = (floor: number, x: number, w: number, h: number) =>
  opening(x, w, floors[floor] + head - h, floors[floor] + head, 0.09)
const french = (floor: number, x: number, w: number) =>
  opening(x, w, floors[floor] + 0.32, floors[floor] + 0.34 + 1.95, 0.09)

/** Blocks of brick which stand out at a corner, with open joints between them. */
function quoins(k: Kit, x: number, wide: number, from: number, to: number) {
  const n = Math.round((to - from) / 0.45),
    step = (to - from) / n
  for (let i = 0; i < n; i++)
    k.box(x + wide / 2, from + (i + 0.5) * step, 0.012, Math.abs(wide), step - 0.06, 0.05, pale.tint)
}

/** Glass wall of the stair hall with the flight behind it. */
function stairHall(k: Kit, l: number, r: number, low: number, top: number) {
  const z = -0.18
  sheet(k, l, r, low, top, z, 'glass:#5d7071')
  // Stair, its white strings and the balusters.
  for (let i = 0; i < 9; i++) {
    const [x, y] = [l + 0.35 + i * 0.17, low + 0.25 + i * 0.2]
    if (x > r - 0.2) break
    k.box(x, y, z + 0.008, 0.2, 0.05, 0.01, '#8b8f8c')
    k.box(x, y + 0.48, z + 0.008, 0.018, 0.85, 0.01, '#d6d9d6')
  }
  // Its string runs under the steps.
  k.rod(l + 0.3, low + 0.16, z + 0.01, l + 1.75, low + 0.16 + 1.45 * 1.18, z + 0.01, 0.05, '#747a78', 4)
  k.rod(
    l + 0.3,
    low + 1.1,
    z + 0.014,
    r - 0.35,
    low + 1.1 + (r - l - 0.65) * 1.17,
    z + 0.014,
    0.022,
    '#e2e4e1',
    5
  )
  for (const x of [l + 0.035, r - 0.035, l + (r - l) * 0.62]) k.box(x, (low + top) / 2, z + 0.05, 0.07, top - low, 0.1, teal) // prettier-ignore
  for (const y of [low + 0.05, top - 0.04, low + 2.12]) k.box((l + r) / 2, y, z + 0.05, r - l, 0.07, 0.1, teal)
  k.box(l + (r - l) * 0.62 - 0.12, low + 1.05, z + 0.12, 0.03, 0.3, 0.05, '#d3d6d5')
}

function highFront(k: Kit, s: Site) {
  const [, , , , , , , , , inner, , south] = s.ring
  const w = south[0]
  const base = s.grade(1, 0.2)
  const recess = opening(0.98, 1.1, base + 0.03, 2.42, 1.25)
  const glass = opening(2.05, 0.4, 0.75, 2.2, 0.06)
  const ops = [recess, glass, at(0, 5.05, 1.67, 1.13), at(0, 8, 2.36, 1.15)]
  const doors: Opening[] = [],
    pairs: Opening[] = [],
    small: Opening[] = []
  for (const f of [1, 2, 3]) {
    small.push(at(f, 1.86, 0.83, 0.65))
    pairs.push(at(f, 4.53, 1.67, 1.13))
    doors.push(french(f, 8, 2.36))
  }
  const [bar, wide] = ops.slice(2)
  wall(
    k,
    s,
    [0, 0],
    south,
    { tops: tall.eaves, bands: upper, ops: [...ops, ...small, ...pairs, ...doors] },
    () => {
      for (const o of [bar, wide, ...pairs]) plastic(k, o, 2, white)
      for (const o of small) plastic(k, o, 1, white)
      for (const o of doors) balconet(k, o, 4, teal)
      k.box(w / 2, 2.72, 0.016, w, 0.07, 0.032, dim('#b09468', 0.92))
      // Glass blocks beside the entrance.
      sheet(k, glass.x - 0.2, glass.x + 0.2, glass.low, glass.top, -0.055, '#6f7f80')
      for (let i = 0; i < 7; i++)
        for (const e of [-0.1, 0.1])
          k.box(
            glass.x + e,
            glass.low + (i + 0.5) * ((glass.top - glass.low) / 7),
            -0.045,
            0.17,
            0.175,
            0.03,
            '#a9bab8'
          )
      // Call panel, name plate and the lamp in the lobby.
      k.box(0.44, 1.5, -0.35, 0.03, 0.42, 0.2, '#2b2e30')
      k.box(1.52, 1.62, -0.4, 0.02, 0.72, 0.34, '#1d1f21')
      const { x, deep, low } = recess
      sheet(k, x - 0.55, x + 0.55, low, recess.top, -deep, '#7d6a4c')
      k.box(x, low + 1.06, 0.03 - deep, 0.98, 2.12, 0.06, teal)
      sheet(k, x - 0.39, x + 0.39, low + 0.12, low + 2.02, 0.063 - deep, 'glass:#52656a')
      k.box(x, low + 1, 0.075 - deep, 0.8, 0.1, 0.03, teal)
      k.box(x, 2.36, -0.6, 0.3, 0.05, 0.3, '#e8e5d6')
      // Dark beam over the way in.
      k.box(0.78, 2.53, 0.06, 1.62, 0.2, 0.2, iron)
      quoins(k, 0, 0.42, 2.78, tall.eaves - 0.15)
      quoins(k, w, -0.42, 2.78, tall.eaves - 0.15)
      pipe(k, w - 0.52, 0.1, tall.eaves - 0.25, 0.08, iron, 0.045)
    }
  )
  // Return to the lower part with the glass of the stair hall under a flat hood.
  const span = Math.hypot(...inner)
  const screen = opening(1.42, 2.5, s.grade(-0.4, -1.8) + 0.03, 2.42, 0.18)
  const slits = [at(1, 0.66, 0.5, 1.15), at(3, 0.66, 0.5, 1.15)]
  const topAt = (d: number) => tall.eaves + d * lean
  wall(
    k,
    s,
    inner,
    [0, 0],
    {
      tops: [
        [0, topAt(span)],
        [span, tall.eaves],
      ],
      bands: upper,
      ops: [screen, ...slits],
      phase: 20,
    },
    () => {
      // prettier-ignore
      for (const o of slits) plastic(k, o, 1, white)
      stairHall(k, screen.x - 1.25, screen.x + 1.25, screen.low, screen.top)
      quoins(k, span, -0.42, 2.78, tall.eaves - 0.15)
      k.box(1.5, 2.55, 0.3, 2.94, 0.16, 0.62, iron)
      k.box(1.5, 2.64, 0.3, 2.98, 0.03, 0.66, '#9ea3a3')
      k.rod(2.95, 2.46, 0.58, 3, 2.05, 0.05, 0.02, teal, 5)
    }
  )
}
function lowFront(k: Kit, s: Site) {
  const [, , , , , , , , corner, inner] = s.ring
  const w = Math.hypot(inner[0] - corner[0], inner[1] - corner[1])
  const pairs = [0, 1, 2].map((f) => at(f, 5.96, 1.57, 1.2)),
    doors = [1, 2].map((f) => french(f, 2.54, 2.35)),
    wide = at(0, 2.54, 2.35, 1.2)
  wall(
    k,
    s,
    corner,
    inner,
    { tops: low.eaves, bands: lower, ops: [...pairs, ...doors, wide], phase: 30 },
    () => {
      for (const o of [...pairs, wide]) plastic(k, o, 2, white)
      for (const o of doors) balconet(k, o, 4, teal)
      pipe(k, w - 0.42, 0.1, low.eaves - 0.25, 0.08, iron, 0.045)
      // Second pipe with its bend under the top window.
      pipe(k, 4.85, low.eaves - 1.25, low.eaves - 0.2, 0.06, iron, 0.03)
    }
  )
}

/** End wall of a part, high in the middle where the slope stops. Local x of the end and its two Z. */
function end(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  part: typeof tall,
  { bands, front, base, phase = 0, ops = [], paint, joint }: { bands: Bands; front: number; base?: number; phase?: number; ops?: Opening[]; paint?: () => void; joint?: Vec2 } // prettier-ignore
) {
  // `front` is the Z of the wall under the eaves.
  const h = (z: number) => part.eaves + (front - z) * lean
  const back = front - part.deep
  const cut = (z: number): Vec2 => {
    const t = (z - p[1]) / (q[1] - p[1])
    return [p[0] + t * (q[0] - p[0]), z]
  }
  const mid = joint ?? cut(back)
  const slope = (a: Vec2, b: Vec2, n: number) =>
    wall(k, s, a, b, { tops: [[0, h(a[1])], [Math.hypot(b[0] - a[0], b[1] - a[1]), h(b[1])]], bands, base, phase: phase + n }, paint) // prettier-ignore
  const flat = (a: Vec2, b: Vec2, n: number) => wall(k, s, a, b, { tops: part.flat, bands, base, ops, phase: phase + n }) // prettier-ignore
  if (p[1] > q[1]) {
    slope(p, mid, 0)
    flat(mid, q, part.deep)
  } else {
    flat(p, mid, 0)
    slope(mid, q, Math.hypot(mid[0] - p[0], mid[1] - p[1]))
  }
}
function behind(k: Kit, s: Site) {
  const [a, b, c, d, , , , , corner, inner, , south] = s.ring
  // South end of the high part.
  const flank = [1, 2, 3].map((f) => at(f, 3.4, 0.9, 1.13))
  end(k, s, south, a, tall, { bands: upper, front: 0, phase: 40, ops: [] })
  onEdge(k, [south[0] + (a[0] - south[0]) * 0.4, -tall.deep], a, () => {
    // Windows of the flats behind, set in white frames on the wall.
    for (const o of flank) {
      k.box(o.x, (o.low + o.top) / 2, 0.012, o.w, o.top - o.low, 0.03, white)
      sheet(k, o.x - o.w / 2 + 0.08, o.x + o.w / 2 - 0.08, o.low + 0.08, o.top - 0.08, 0.029, 'glass:#46525a')
    }
  })
  quoinsAt(k, south, a)
  // East walls.
  const rows = (x: number, w: number, h: number, n: number) =>
    Array.from({ length: n }, (_, f) => at(f, x, w, h))
  const east = [...rows(1.7, 1.2, 1.13, 4), ...rows(4.6, 1.67, 1.13, 4)]
  wall(k, s, a, b, { tops: tall.flat, bands: upper, ops: east, phase: 60 }, () =>
    east.forEach((o) => plastic(k, o, o.w > 1 ? 2 : 1, white))
  )
  wall(k, s, b, c, { tops: tall.flat, bands: upper, phase: 70 })
  const garden = [...rows(3.6, 1.15, 1.13, 3), ...rows(6.1, 0.95, 1.13, 3), ...rows(8.6, 0.6, 1, 3)]
  const across: Vec2 = [inner[0], c[1] + ((inner[0] - c[0]) / (d[0] - c[0])) * (d[1] - c[1])]
  const first = c[0] - across[0]
  const high = garden.filter((o) => o.x < first - 0.4),
    rest = garden.filter((o) => o.x > first + 0.4).map((o) => ({ ...o, x: o.x - first }))
  wall(k, s, c, across, { tops: tall.flat, bands: upper, ops: high, phase: 72 }, () =>
    high.forEach((o) => plastic(k, o, 1, white))
  )
  wall(k, s, across, d, { tops: low.flat, bands: lower, ops: rest, phase: 75 }, (w) => {
    rest.forEach((o) => plastic(k, o, 1, white))
    // Meter box and the grille over the first window.
    k.box(w - 0.35, 1.25, 0.06, 0.42, 0.62, 0.12, white)
    k.box(w - 4.2, 2.42, 0.02, 0.22, 0.2, 0.04, '#d9d6cc')
  })
  // Upper wall of the high part over the roof of the lower one.
  end(k, s, across, inner, tall, { bands: upper, front: 0, base: 8, phase: 90 })
  // North end of the lower part. The joint with the front part is at the end of its slope.
  end(k, s, d, corner, low, {
    bands: lower,
    front: corner[1],
    phase: 100,
    joint: [corner[0] + 0.02, corner[1] - low.deep],
  })
}
function quoinsAt(k: Kit, p: Vec2, q: Vec2) {
  onEdge(k, p, q, () => quoins(k, 0, 0.42, 2.78, tall.eaves - 0.15))
}

function roof(k: Kit, s: Site) {
  const [a, b, c, d, , , , , corner, inner, , south] = s.ring
  const over = 0.32
  const slab = (l: number, r: number, front: number, part: typeof tall, L: number, R: number) => {
    const y = (z: number) => part.eaves + (front - z) * lean
    const back = front - part.deep
    const p = (x: number, z: number): Point => [x, y(z), z]
    roofs(k, s, [[p(l - L, front + over), p(r + R, front + over), p(r + R, back - 0.08), p(l - L, back - 0.08)]], slates, part.eaves) // prettier-ignore
    // Wall behind the slope down to the flat roof, and its dark capping.
    onEdge(k, [r, back], [l, back], (w) => {
      sheet(k, -R, w + L, part.flat - 0.1, y(back) - 0.1, 0.02, '#4e5256')
      k.box(w / 2 + (L - R) / 2, y(back) - 0.04, 0.06, w + L + R, 0.14, 0.14, iron)
    })
    eavesBoard(k, [l, front], [r, front], part.eaves, {
      trim: iron,
      out: over,
      drop: over * lean,
      ends: [L, R],
    })
    // Deep dark boards along the two free ends.
    if (L > 0.05)
      k.at(l, 0, front, -Math.PI / 2, () => verge(k, [[-part.deep - 0.08, y(back - 0.08)], [over, y(front + over)]], L - 0.03, iron, 0.24, 0.06)) // prettier-ignore
    if (R > 0.05)
      k.at(r, 0, front, Math.PI / 2, () => verge(k, [[-over, y(front + over)], [part.deep + 0.08, y(back - 0.08)]], R - 0.03, iron, 0.24, 0.06)) // prettier-ignore
  }
  slab(0, south[0], 0, tall, 0.14, 0.14)
  slab(corner[0], inner[0] - 0.02, (corner[1] + inner[1]) / 2, low, 0.14, 0)
  const across: Vec2 = [inner[0], c[1]]
  const mid: Vec2 = [south[0], -tall.deep]
  lid(k, [[0, -tall.deep], mid, a, b, c, across], tall.flat - 0.04, felt) // prettier-ignore
  lid(k, [[corner[0], corner[1] - low.deep], [inner[0], corner[1] - low.deep], across, d], low.flat - 0.04, felt) // prettier-ignore
  for (const [p, q] of [
    [mid, a],
    [a, b],
    [b, c],
    [c, across],
    [across, [0, -tall.deep]],
  ] as [Vec2, Vec2][])
    boxAlong(k, p, q, tall.flat - 0.05, 0.12, 0.3, -0.1, '#55595c', 0.03)
  for (const [p, q] of [
    [across, d],
    [d, [corner[0], corner[1] - low.deep]],
  ] as [Vec2, Vec2][])
    boxAlong(k, p, q, low.flat - 0.05, 0.12, 0.3, -0.1, '#55595c', 0.03)
  // Aerial and dish on the high part.
  k.rod(0.3, tall.flat, -5.6, 0.3, 14.6, -5.6, 0.025, '#5c6062', 5)
  k.box(0.3, 14.5, -5.6, 1.1, 0.03, 0.03, '#5c6062', 0, 0.5)
  for (const x of [-0.4, -0.15, 0.1, 0.35])
    k.box(0.3 + x, 14.5, -5.6 + x * -0.5, 0.02, 0.02, 0.36, '#5c6062', 0, 0.5)
}

/** Low link to the town houses: a tiled slope over the stores, flat behind. */
function link(k: Kit, s: Site) {
  const [, , , door, east, north, front, inner] = s.ring
  const [eaves, ridge, flatTop] = [2.6, 4.45, 3]
  const w = Math.hypot(inner[0] - front[0], inner[1] - front[1])
  const ridgeZ = front[1] - 3.6
  const base = s.grade(front[0] + 1.4, front[1] + 0.3)
  const store = opening(w - 1.05, 1.75, base + 0.03, 2.2, 0.16),
    way = opening(0.5, 0.72, base + 0.03, 2.2, 0.16)
  wall(k, s, front, inner, { tops: eaves, bands: lower, ops: [store, way], phase: 110 }, () => {
    for (const o of [store, way]) {
      const n = Math.round(o.w / 0.16)
      k.box(o.x, (o.low + o.top) / 2, 0.02 - o.deep, o.w, o.top - o.low, 0.05, deepTeal)
      for (let i = 1; i < n; i++)
        k.box(
          o.x - o.w / 2 + (i * o.w) / n,
          (o.low + o.top) / 2,
          0.05 - o.deep,
          0.014,
          o.top - o.low,
          0.012,
          dim(teal, 0.62)
        )
    }
    k.box(
      store.x,
      (store.low + store.top) / 2,
      0.055 - store.deep,
      0.03,
      store.top - store.low,
      0.02,
      '#1d3f3e'
    )
    k.box(store.x + 0.14, store.low + 1, 0.075 - store.deep, 0.03, 0.14, 0.05, '#cfd2d1')
    k.box(w / 2, 2.32, 0.02, w, 0.2, 0.05, teal)
  })
  const y = (z: number) => eaves + ((front[1] - z) * (ridge - eaves)) / 3.6
  const [l, r] = [north[0] - 0.02, corner(s)[0] + 0.02]
  const p = (x: number, z: number): Point => [x, y(z), z]
  roofs(k, s, [[p(front[0] - 0.05, front[1] + 0.25), p(inner[0] + 0.02, front[1] + 0.25), p(r, ridgeZ), p(l, ridgeZ)]], coat('plain:#5b524b'), eaves) // prettier-ignore
  eavesBoard(k, front, inner, eaves, { trim: iron, out: 0.25, drop: 0.13 })
  onEdge(k, [r, ridgeZ], [l, ridgeZ], (wide) => {
    sheet(k, 0, wide, flatTop - 0.05, ridge, 0, '#6b6257')
    k.box(wide / 2, ridge, 0, wide, 0.1, 0.16, iron)
  })
  wall(k, s, north, [l, ridgeZ], { tops: flatTop, bands: lower, phase: 116 })
  wall(k, s, [l, ridgeZ], front, { tops: [[0, ridge], [3.6, eaves]], bands: lower, phase: 122 }) // prettier-ignore
  // East end with the garden door.
  const exit = opening(2.05, 0.92, s.grade(door[0] + 0.3, -13) + 0.05, 2.15, 0.12)
  wall(k, s, door, east, { tops: flatTop, bands: lower, ops: [{ ...exit, x: 0.62 }], phase: 130 }, () => {
    const o = { ...exit, x: 0.62 }
    const z = -o.deep
    k.box(o.x, (o.low + o.top) / 2, z + 0.03, o.w, o.top - o.low, 0.06, teal)
    for (const [a, b] of [
      [o.low + 0.12, o.low + 0.98],
      [o.low + 1.1, o.top - 0.12],
    ])
      sheet(k, o.x - o.w / 2 + 0.11, o.x + o.w / 2 - 0.11, a, b, z + 0.0625, 'glass:#39464a')
    // Trellis beside it.
    for (let i = 0; i < 9; i++) k.box(1.35 + i * 0.18, 1.55, 0.03, 0.025, 1.3, 0.02, '#a88d66')
    for (let i = 0; i < 6; i++) k.box(2.07, 0.98 + i * 0.23, 0.05, 1.5, 0.025, 0.02, '#a88d66')
  })
  wall(k, s, east, north, { tops: flatTop, bands: lower, phase: 136 })
  lid(k, [[l, ridgeZ], [r, ridgeZ], [r, door[1]], door, east, north], flatTop - 0.04, felt) // prettier-ignore
  for (const [p, q] of [
    [door, east],
    [east, north],
    [north, [l, ridgeZ]],
  ] as [Vec2, Vec2][])
    boxAlong(k, p, q, flatTop - 0.05, 0.12, 0.3, -0.1, '#55595c', 0.03)
}
const corner = (s: Site) => s.ring[8]

const model: BuildingDetail = {
  id: 'w37652071',
  name: 'Chancellors Court',
  aliases: ['2 to 14 Ainsworth Place'],
  view: [1735.2, 219.2, 1743.8, 215.6, 5],
  mass(k, building) {
    onFront(k, building, 10, (s) => {
      highFront(k, s)
      lowFront(k, s)
      behind(k, s)
      roof(k, s)
      link(k, s)
    })
    if (k.scope === 'district')
      for (const { from, to, deep } of courtBeds) {
        const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
          n = Math.round(long / 0.72)
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n
          const [x, z] = before(courtFront, [
            from[0] + t * (to[0] - from[0]),
            from[1] + t * (to[1] - from[1]) + (i % 2 ? 0.12 : -0.12) * deep,
          ])
          shrub(k, x, z, 0.8 + ((i * 7) % 4) * 0.12, ['#5d7f45', '#6f8a4c', '#4f7440', '#7a8f55'][i % 4])
        }
      }
    return true
  },
}
export default model
