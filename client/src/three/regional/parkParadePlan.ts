import type { Feature, Vec2 } from '../../geo'
import { solidBox, solidLine, frameOf, type Solid } from './solidSpans'

// Park Parade 16 to 27 and St John's Road 13 to 22: which house is which, where its bay
// stands, and the walls and fences around it. The walk reads this without the painters.
//
// The mapped fronts of Park Parade stand so near the middle of the street that no front
// garden is left between them and the pavement. Photographs show gardens of about two
// metres. The houses are drawn 1.3 m behind the mapped front, with the garden wall on it.
// Nos 1 to 15 and 28 belong to the same rows. Their builders should use the same setback
// and then drop `closing` below, which hides the step to their plain blocks.
export const setback = 1.3

export type Kind = 'stone' | 'timber' | 'red'
export type Top = 'dormer' | 'gable' | 'corner'
export type House = {
  no: number
  id: string
  kind: Kind
  top: Top
  /** 1 has the bay on the left and the door on the right, seen from the street. */
  hand: 1 | -1
  door: string
  /** Colour of a timber bay that is not white. */
  timber?: string
  /** Shape of the wing: half of a gable shared with the neighbour, its own gable, or a raised loft. */
  wing: 'half' | 'own' | 'loft'
  /** The party side of a neighbour that is still a plain block. */
  closing?: true
}
const stone = { kind: 'stone', wing: 'half' } as const,
  timber = { kind: 'timber', wing: 'half' } as const
/** From left to right as seen from Jesus Green. */
export const parade: House[] = [
  { ...stone, no: 16, id: 'w100421537', hand: -1, top: 'dormer', door: '#8fb0b2', closing: true },
  { ...stone, no: 17, id: 'w100421534', hand: 1, top: 'gable', door: '#1d1e20' },
  { ...stone, no: 18, id: 'w100421532', hand: -1, top: 'dormer', door: '#6d1f27' },
  { ...stone, no: 19, id: 'w100421555', hand: 1, top: 'dormer', door: '#22335c' },
  { ...stone, no: 20, id: 'w100421550', hand: -1, top: 'dormer', door: '#1f3b30' },
  { ...stone, no: 21, id: 'w100421547', hand: 1, top: 'gable', door: '#9fb6c4', wing: 'own' },
  { ...timber, no: 22, id: 'w100421548', hand: 1, top: 'corner', door: '#1d1e20' },
  { ...timber, no: 23, id: 'w100421536', hand: -1, top: 'dormer', door: '#1f3b30' },
  { ...timber, no: 24, id: 'w100421539', hand: 1, top: 'dormer', door: '#5d3a22', timber: '#a4622f' },
  { ...timber, no: 25, id: 'w100421542', hand: -1, top: 'gable', door: '#22335c' },
  { ...timber, no: 26, id: 'w100421544', hand: 1, top: 'dormer', door: '#1d1e20', wing: 'loft' },
  { ...timber, no: 27, id: 'w100421549', hand: -1, top: 'dormer', door: '#1f3b30', wing: 'loft', closing: true },
]
export const johnsId = 'w172404658'
/** From left to right as seen from St John's Road: No. 13 is next to Park Parade. */
export const johns: Omit<House, 'id' | 'wing'>[] = [
  { no: 13, kind: 'timber', top: 'corner', hand: 1, door: '#1d1e20', timber: '#33363a' },
  { no: 14, kind: 'timber', top: 'dormer', hand: -1, door: '#1f3b30' },
  { no: 15, kind: 'timber', top: 'gable', hand: 1, door: '#22335c' },
  { no: 16, kind: 'red', top: 'dormer', hand: -1, door: '#1f3b30' },
  { no: 17, kind: 'red', top: 'dormer', hand: 1, door: '#1d1e20' },
  { no: 18, kind: 'red', top: 'dormer', hand: -1, door: '#1d1e20' },
  { no: 19, kind: 'red', top: 'dormer', hand: 1, door: '#22335c' },
  { no: 20, kind: 'red', top: 'dormer', hand: -1, door: '#1f3b30' },
  { no: 21, kind: 'red', top: 'dormer', hand: 1, door: '#1d2422' },
  { no: 22, kind: 'red', top: 'corner', hand: -1, door: '#a02a2c' },
]

/** Canted bays: half the width at the wall and in front, and how far they stand out. */
export const bays = {
  stone: { half: 1.42, front: 0.68, out: 0.74 },
  red: { half: 1.42, front: 0.68, out: 0.74 },
  timber: { half: 1.52, front: 0.78, out: 0.78 },
}
/** Middle of the bay and of the door, from the party wall on the side of the bay. */
export const bayAt = (kind: Kind, w: number) => bays[kind].half + 0.27 + Math.max(0, w - 5.6) * 0.3
export const doorAt = (w: number) => w - 0.72

const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
export const mix = (a: Vec2, b: Vec2, f: number): Vec2 => [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
const toward = (a: Vec2, b: Vec2, d: number) => mix(a, b, d / length(a, b))

/**
 * Corners of a house on Park Parade by name. All twelve outlines run the same way: the ones
 * with the wing on the left start at its back corner, the others at its outer corner.
 */
export function corners(p: Vec2[], hand: 1 | -1) {
  const c =
    hand < 0
      ? { party: p[0], a: p[1], b: p[2], main: p[3], jog: p[4], wing: p[5] }
      : { wing: p[0], jog: p[1], main: p[2], a: p[3], b: p[4], party: p[5] }
  // Down the two party walls from the mapped front to the drawn one.
  const left = toward(c.a, hand < 0 ? c.party : c.main, setback),
    right = toward(c.b, hand < 0 ? c.main : c.party, setback)
  return { ...c, left, right }
}

/** The four corners of a bay on the front from a to b, w metres of it starting at x. */
function bayCorners(a: Vec2, b: Vec2, x: number, w: number, { kind, hand }: Pick<House, 'kind' | 'hand'>) {
  const l = length(a, b),
    d: Vec2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
    { half, front, out } = bays[kind]
  const c = x + (hand > 0 ? bayAt(kind, w) : w - bayAt(kind, w))
  return (
    [
      [c - half, 0],
      [c - front, out],
      [c + front, out],
      [c + half, 0],
    ] as Vec2[]
  ).map(([u, v]): Vec2 => [a[0] + u * d[0] - v * d[1], a[1] + u * d[1] + v * d[0]])
}

/** Side bay and stack of No. 22 on St John's Road, by depth behind the front: from, to, metres out. */
export const cornerSide = { bay: [5.25, 7.75, 0.6], stack: [2.95, 4.5, 0.42] } as const

/** Walking outlines with the bays, and without the strip that is garden now. */
export const parkParadeRings = (points: (id: string) => Vec2[]) => {
  const rings: [string, Vec2[]][] = []
  for (const h of parade) {
    const p = points(h.id)
    if (p.length !== 6) continue
    const c = corners(p, h.hand)
    const front = [c.left, ...bayCorners(c.left, c.right, 0, length(c.left, c.right), h), c.right]
    const side: Vec2[] = []
    if (h.no === 22) {
      const l = length(c.left, c.main),
        d: Vec2 = [(c.main[0] - c.left[0]) / l, (c.main[1] - c.left[1]) / l]
      const at = (u: number, v: number): Vec2 => [c.left[0] + u * d[0] + v * d[1], c.left[1] + u * d[1] - v * d[0]]
      for (const [from, to, out] of [cornerSide.bay, cornerSide.stack])
        side.push(at(to, 0), at(to, out), at(from, out), at(from, 0))
    }
    rings.push([
      h.id,
      h.hand < 0 ? [c.party, ...front, c.main, c.jog, c.wing] : [c.wing, c.jog, c.main, ...side, ...front, c.party],
    ])
  }
  const p = points(johnsId)
  if (p.length === 24) {
    const [a, b] = [p[22], p[23]],
      w = length(a, b) / johns.length
    rings.push([
      johnsId,
      [...p.slice(0, 23), ...johns.flatMap((h, i) => bayCorners(a, b, i * w, w, h)), p[23]],
    ])
  }
  return rings
}

export const wallHigh = 0.62,
  gate = 1.02
/** A front garden in the frame of its front: x along it, z out to the street. */
export type Garden = { a: Vec2; b: Vec2; w: number; walls: [Vec2, Vec2][]; near: number; far: number; gate: number }
function garden(a: Vec2, b: Vec2, hand: 1 | -1, near: number, far: number, ends: { l?: boolean; r?: boolean }): Garden {
  const w = length(a, b),
    out = (x: number) => near + ((far - near) * x) / w
  const door = hand > 0 ? doorAt(w) : w - doorAt(w)
  const walls: [Vec2, Vec2][] = []
  for (const [l, r] of [
    [0.02, door - gate / 2],
    [door + gate / 2, w - 0.02],
  ])
    if (r - l > 0.12)
      walls.push([
        [l, out(l) - 0.12],
        [r, out(r) - 0.12],
      ])
  // Between two gardens the wall stands on the side of the bays, where no path runs.
  if (ends.l)
    walls.push([
      [0.11, 0.06],
      [0.11, out(0) - 0.24],
    ])
  if (ends.r)
    walls.push([
      [w - 0.11, out(w) - 0.24],
      [w - 0.11, 0.06],
    ])
  return { a, b, w, walls, near, far, gate: door }
}
export const paradeGarden = (h: House, p: Vec2[]) => {
  const c = corners(p, h.hand)
  return garden(c.left, c.right, h.hand, setback, setback, {
    l: h.hand > 0,
    r: h.no === 21 || h.no === 27,
  })
}
/** Depth of the gardens on St John's Road at its north-east and south-west end. */
const deep = [2.55, 1.85]
export const johnsGardens = (p: Vec2[]) => {
  const n = johns.length
  return johns.map((h, i) => {
    const [f, g] = [i / n, (i + 1) / n].map((t) => deep[0] + (deep[1] - deep[0]) * t)
    return garden(mix(p[22], p[23], i / n), mix(p[22], p[23], (i + 1) / n), h.hand, f, g, {
      l: h.hand > 0,
      r: h.no === 22,
    })
  })
}
const place = ({ a, b, w }: Garden, [x, z]: Vec2): Vec2 => {
  const d: Vec2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [a[0] + x * d[0] - z * d[1], a[1] + x * d[1] + z * d[0]]
}

/**
 * Board fences of the yards, on this side of the gravel paths. Photographs show boards from
 * the path (Geograph 4620791, 19 August 2015), but not where each one ends: an estimate.
 */
export const fenceHigh = 1.8
export const yardFences: Vec2[][] = [
  // Behind 16 to 21.
  [
    [126.9, -740.2],
    [124.45, -740.85],
    [101.3, -760.85],
    [101.55, -762.2],
    [104.75, -764.6],
  ],
  // Behind 22 to 27, along both gravel paths.
  [
    [96.9, -770.35],
    [85.75, -780.1],
    [88.2, -784.4],
    [87, -785.5],
    [72.75, -793.7],
    [76.95, -800.85],
  ],
]
/** From the back of a house or wing to the long fence. */
export const yardParts: [Vec2, Vec2][] = [
  [
    [122.5, -745.8],
    [120.4, -744.4],
  ],
  [
    [114.6, -754.3],
    [111.4, -752.2],
  ],
  [
    [93.8, -778.4],
    [89.8, -776.6],
  ],
  [
    [87.7, -788],
    [86, -786.1],
  ],
]
/** Tall pale wall of the yard of No. 22 beside St John's Road (Geograph 4620826), its gate first. */
export const yardWall: Vec2[] = [
  [96.9, -770.35],
  [98.75, -772.35],
  [103.05, -777.2],
  [103.4, -778.45],
]
export const yardWallHigh = 2

/** Green cabinets against the end of St John's Road, by distance from the corner. */
export const cabinets = [3.3, 5]

const byId = (points: (id: string) => Vec2[]): Solid[] => {
  const solids: Solid[] = []
  for (const h of parade) {
    const p = points(h.id)
    if (p.length !== 6) continue
    const g = paradeGarden(h, p)
    g.walls.forEach(([u, v], i) =>
      solids.push(...solidLine(`parade-${h.no}-${i}`, [place(g, u), place(g, v)], 0.23, wallHigh))
    )
  }
  const p = points(johnsId)
  if (p.length === 24) {
    johnsGardens(p).forEach((g, j) =>
      g.walls.forEach(([u, v], i) =>
        solids.push(...solidLine(`johns-${johns[j].no}-${i}`, [place(g, u), place(g, v)], 0.23, wallHigh))
      )
    )
    const side = frameOf(p[23], p[0]),
      half = length(p[23], p[0]) / 2
    for (const x of cabinets) solids.push(solidBox('johns-cabinet-' + x, side, x - half, 0.36, 1.25, 0.5, 1.3))
  }
  yardFences.forEach((line, i) => solids.push(...solidLine('parade-fence-' + i, line, 0.12, fenceHigh)))
  yardParts.forEach((line, i) => solids.push(...solidLine('parade-yard-' + i, line, 0.12, fenceHigh)))
  solids.push(...solidLine('parade-wall', yardWall, 0.24, yardWallHigh))
  return solids
}
export const parkParadeEdges = (buildings: Feature[]) =>
  byId((id) => buildings.find((b) => b.id === id)?.points ?? [])
