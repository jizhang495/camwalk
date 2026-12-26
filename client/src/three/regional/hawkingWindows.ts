import type { Kit } from '../kit'
import type { Opening } from './hawkingPlan'
import { louvre, pane, quad, type Point } from './sidgwickFronts'

// Windows and doors of the Stephen Hawking Building, drawn from the left end
// of each opening with +Z outdoors. The levels are read from two photographs of
// the east side and one of the west side, which agree to 0.15 m.
// The shared sandstone is warmer than Ancaster stone, so its pale version carries the tints.
export const stones = [
  'portland:#f7f5f2',
  'portland:#f0ece7',
  'portland:#fefcf9',
  'portland:#ede8e1',
  'portland:#f4f0eb',
]
export const dressed = 'portland:#f3efe9',
  sill = 'portland:#fbf6ef',
  plinth = 'portland:#a6adc1'
export const frame = 'enamel:#66717a',
  dark = 'metal:#3d464b'
const glass = 'glass:#46585c',
  dim = 'glass:#3a4b4c',
  curtain = 'glass:#47574f',
  steel = 'metal:#c3c7c8'

/** Foot of the tall light, foot of the short one and head, by storey. */
export const foot = [0, 2.97, 5.97],
  short = [1.02, 4.02, 7.05],
  head = [2.62, 5.62, 8.1]
/** One course higher over the stairs. */
export const tall = 8.437
export const lowest = -0.45
const deep = 0.44

export const limits = (o: Opening): [number, number] =>
  o.kind === 'garage'
    ? [lowest, head[0]]
    : o.kind === 'stair' || o.kind === 'entry'
      ? [lowest, tall]
      : [o.from ? foot[o.from] - 0.09 : lowest, head[2]]

/** Upright ends of an opening. A grey plinth turns the corner too. */
export function jambs(k: Kit, w: number, low: number, high: number, depth: number, grey = true) {
  const face = (y: number, t: number, z: number, tint: string) => {
    const uv = (a: number): [number, number][] => [
      [0, y],
      [a, y],
      [a, t],
      [0, t],
    ]
    const l: Point[] = [
      [0, y, z],
      [0, y, -depth],
      [0, t, -depth],
      [0, t, z],
    ]
    quad(k, l[0], l[1], l[2], l[3], tint, uv(depth))
    const r: Point[] = [
      [w, y, -depth],
      [w, y, z],
      [w, t, z],
      [w, t, -depth],
    ]
    quad(k, r[0], r[1], r[2], r[3], tint, uv(depth))
  }
  const top = grey ? short[0] : low
  if (low < top) face(low, Math.min(top, high), 0.05, plinth)
  if (high > top) face(Math.max(low, top), high, 0, dressed)
}

const bar = 0.065
/** Frame round a light, with its left foot at x and y. */
function light(k: Kit, x: number, y: number, w: number, h: number, z: number, b = bar) {
  for (const u of [x + b / 2, x + w - b / 2]) k.box(u, y + h / 2, z, b, h, 0.08, frame)
  for (const v of [y + b / 2, y + h - b / 2]) k.box(x + w / 2, v, z, w - 2 * b, b, 0.08, frame)
}

/** A garden door with a narrow side light under a top light. */
function gardenDoor(k: Kit, w: number, left: boolean, floor: number) {
  const y = floor - 0.08,
    h = head[0] - y,
    z = -deep
  pane(k, 0, y, z, w, h, curtain)
  light(k, 0, y, w, h, z + 0.03, 0.09)
  k.box(w / 2, floor + 2.13, z + 0.035, w - 0.16, 0.12, 0.1, frame)
  const leaf = (w - 0.18) * 0.6,
    x = left ? 0.09 : w - 0.09 - leaf
  light(k, x, floor + 0.02, leaf, 2.06, z + 0.06, 0.1)
  const edge = left ? x + leaf + 0.03 : x - 0.03
  k.box(edge, floor + 1.05, z + 0.03, 0.06, 2.1, 0.1, frame)
  k.box(left ? x + leaf - 0.13 : x + 0.13, floor + 1.03, z + 0.13, 0.13, 0.025, 0.03, steel)
  k.box(w / 2, y - 0.1, -0.2, w, 0.2, 0.5, plinth)
}

/**
 * Three storeys in one recess. Half of each window stops at a stone stub and
 * the other half runs down to the floor.
 */
export function slot(k: Kit, o: Opening, floor = 0) {
  const { w } = o,
    half = w / 2,
    from = o.from ?? 0,
    left = o.short === 'L'
  const a = left ? 0 : half,
    b = left ? half : 0,
    z = -deep
  jambs(k, w, limits(o)[0], head[2], deep + 0.06)
  if (from) k.box(half, foot[from] - 0.17, -0.27, w, 0.16, 0.5, dressed)
  for (let i = from; i < 3; i++) {
    const door = !i && o.kind === 'door'
    if (i > from) {
      const y = head[i - 1],
        t = foot[i] - 0.09
      k.box(half, (y + t) / 2, -0.35, w, t - y, 0.24, dressed)
    }
    if (i) k.box(b + half / 2, foot[i] - 0.045, -0.31, half + (i > from ? 0.02 : 0), 0.09, 0.34, sill)
    if (door) {
      gardenDoor(k, w, !left, floor)
      continue
    }
    const low = i ? foot[i] - (i > from ? 0.09 : 0) : lowest,
      cap = short[i],
      top = head[i],
      y = foot[i]
    k.box(a + half / 2, (low + cap - 0.09) / 2, -0.35, half, cap - 0.09 - low, 0.24, i ? dressed : stones[0])
    k.box(a + half / 2, cap - 0.045, -0.31, half + 0.05, 0.09, 0.34, sill)
    pane(k, a, cap, z, half, top - cap, i === 1 ? glass : dim)
    pane(k, b, y - 0.1, z, half, top - y + 0.1, i ? glass : curtain)
    // One post stands between the halves for the whole height.
    k.box(half, (y + top) / 2, z + 0.03, bar * 1.2, top - y, 0.09, frame)
    for (const [x, v] of [
      [a === 0 ? bar / 2 : w - bar / 2, cap],
      [b === 0 ? bar / 2 : w - bar / 2, y],
    ])
      k.box(x, (v + top) / 2, z + 0.03, bar, top - v, 0.09, frame)
    k.box(half, top - bar / 2, z + 0.03, w, bar, 0.09, frame)
    k.box(b + half / 2, y + bar / 2, z + 0.03, half, bar, 0.09, frame)
    k.box(a + half / 2, cap + bar / 2, z + 0.03, half, bar, 0.09, frame)
    const rail = top - (i < 2 ? 0.66 : 0)
    if (i < 2) k.box(half, rail, z + 0.032, w, bar, 0.09, frame)
    // The short half opens, so its sash stands a little proud.
    light(k, a + 0.05, cap + 0.05, half - 0.1, rail - cap - 0.08, z + 0.06, 0.055)
  }
}

/** Slim bars at uneven heights in four columns, for the whole height of a stair. */
export function stair(k: Kit, o: Opening, sillAt: number) {
  const { w } = o,
    z = -0.5,
    door = o.kind === 'entry',
    low = door ? sillAt + 2.3 : -0.1
  jambs(k, w, lowest, tall, 0.56)
  const cols = [0, 0.21, 0.47, 0.74, 1].map((t) => t * w)
  for (let i = 0; i < 4; i++) {
    const x = cols[i],
      u = cols[i + 1] - x
    pane(k, x, -0.4, z, u, tall + 0.4, i % 2 ? glass : dim)
    for (
      let y = low + 0.35 + ((i * 0.63) % 1.15);
      y < tall - 0.3;
      y += 1.02 + ((i * 7 + Math.round(y * 3)) % 4) * 0.13
    )
      k.box(x + u / 2, y, z + 0.03, u, 0.045, 0.07, frame)
  }
  for (const x of cols) {
    const u = Math.min(w - 0.03, Math.max(0.03, x))
    k.box(u, (low + tall) / 2, z + 0.035, 0.055, tall - low, 0.09, frame)
  }
  k.box(w / 2, tall - 0.035, z + 0.035, w, 0.07, 0.09, frame)
  if (!door) {
    k.box(w / 2, 0.0, z + 0.035, w, 0.1, 0.09, frame)
    return
  }
  // A wide glazed leaf with a long pull handle, a narrow one beside it.
  const l = w * 0.13,
    r = w * 0.87,
    m = l + (r - l) * 0.64
  for (const x of [0.03, l, r, w - 0.03])
    k.box(x, (sillAt + low) / 2, z + 0.035, 0.07, low - sillAt, 0.1, frame)
  k.box(w / 2, low, z + 0.04, w, 0.14, 0.11, frame)
  light(k, l + 0.03, sillAt + 0.02, m - l - 0.03, 2.2, z + 0.07, 0.09)
  light(k, m + 0.01, sillAt + 0.02, r - m - 0.04, 2.2, z + 0.07, 0.075)
  k.rod(m - 0.17, sillAt + 0.65, z + 0.19, m - 0.17, sillAt + 1.6, z + 0.19, 0.018, steel, 6)
  k.box(w / 2, sillAt - 0.24, -0.22, w, 0.5, 0.56, plinth)
}

/** The square grid of small panes behind the main entrance. */
export function grid(k: Kit, o: Opening) {
  const { w } = o,
    z = -0.45,
    col = w / 4,
    light = 'enamel:#7a8791'
  jambs(k, w, lowest, head[2], 0.52)
  const rows = [7.36, 6.2, 5.62, 4.96, 4.1, 3.34, 2.62, 1.86, 1.02, 0.03]
  for (let i = 0; i < 4; i++) pane(k, i * col, -0.2, z, col, head[2] + 0.2, i === 1 || i === 2 ? glass : dim)
  for (let i = 0; i <= 4; i++) {
    const x = Math.min(w - 0.03, Math.max(0.03, i * col))
    k.box(x, head[2] / 2, z + 0.03, 0.05, head[2], 0.09, light)
  }
  for (const y of [...rows, head[2] - 0.03]) k.box(w / 2, y, z + 0.03, w, 0.045, 0.08, light)
  // Opening lights on both edges of the lower floors.
  for (const x of [0, w - col])
    for (const [y, t] of [
      [4.96, 5.62],
      [1.86, 2.62],
    ])
      for (const v of [y + 0.05, t - 0.05]) k.box(x + col / 2, v, z + 0.07, col - 0.08, 0.05, 0.05, frame)
}

/**
 * Two storeys of glass in a dark metal box over the main entrance. Ribbed green
 * glass fills the middle. The doors stand at the north end of the recess.
 */
export function bay(k: Kit, o: Opening, floor: number) {
  const { w } = o,
    low = 2.95,
    top = head[2],
    under = head[0],
    z = -0.42
  jambs(k, w, lowest, top, 0.1)
  const shell = 'metal:#4b565c',
    green = ['glass:#8fb3a2', 'glass:#a4c4b4', 'glass:#7fa595']
  for (const s of [0, 1]) k.box(s ? w - 0.05 : 0.05, (under + top) / 2, -0.28, 0.1, top - under, 0.5, shell)
  k.box(w / 2, top - 0.04, -0.28, w, 0.08, 0.5, shell)
  k.box(w / 2, (under + low) / 2, -0.21, w - 0.02, low - under, 0.64, shell)
  for (let i = 1; i < 11; i++) k.box((w * i) / 11, (under + low) / 2, 0.113, 0.02, low - under, 0.012, dark)
  const zones = [
    [0.1, 2.28],
    [4.72, w - 0.1],
  ]
  zones.forEach(([l, r], n) => {
    const u = (r - l) / 3
    for (let i = 0; i < 3; i++) {
      pane(k, l + i * u, low, z, u, top - low, (i + n) % 2 ? glass : dim)
      for (const y of n ? [4.3, 5.9, 7.3] : [4.6, 6.7])
        k.box(l + (i + 0.5) * u, y, z + 0.03, u, 0.045, 0.07, frame)
    }
    for (let i = 0; i <= 3; i++) k.box(l + i * u, (low + top) / 2, z + 0.03, 0.06, top - low, 0.1, frame)
  })
  // Channel glass, each length a shallow trough.
  const l = zones[0][1] + 0.03,
    n = 9,
    u = (zones[1][0] - l - 0.03) / n
  // It reaches back between the posts, so that nobody sees past its edge.
  k.box(l + (n * u) / 2, (low + top) / 2, -0.3, n * u, top - low, 0.16, green[2])
  for (let i = 0; i < n; i++)
    k.box(l + (i + 0.5) * u, (low + top) / 2, -0.2, u - 0.035, top - low, 0.05, green[i % 2])

  // The recess below, with ashlar on three sides.
  const back = -2.3
  const wall = (y: number, t: number, tint: string) => {
    pane(k, 0, y, back, w, t - y, tint)
    const ends: [number, number][] = [
      [0, y],
      [2.3, y],
      [2.3, t],
      [0, t],
    ]
    quad(k, [0, y, 0], [0, y, back], [0, t, back], [0, t, 0], tint, ends)
    quad(k, [w, y, back], [w, y, 0], [w, t, 0], [w, t, back], tint, ends)
  }
  wall(lowest, short[0], plinth)
  for (let i = 0; i < 4; i++)
    wall(short[0] + 0.4 * i, short[0] + 0.4 * (i + 1), stones[(i * 2) % stones.length])
  // The ceiling starts behind the metal box, whose underside has the same height.
  const front = -0.53
  quad(k, [0, under, front], [0, under, back], [w, under, back], [w, under, front], 'metal:#59646a')
  quad(k, [0, floor, 0.02], [w, floor, 0.02], [w, floor, back], [0, floor, back], 'york:#cbbda3')
  const x = 4.55,
    d = 2.1
  k.box(x + d / 2, floor + 1.2, back + 0.05, d, 2.4, 0.08, dim)
  for (let i = 0; i < 2; i++) light(k, x + (i * d) / 2, floor + 0.02, d / 2, 2.2, back + 0.12, 0.085)
  k.box(x + d / 2, floor + 2.28, back + 0.11, d, 0.14, 0.12, frame)
  for (const s of [-1, 1])
    k.rod(
      x + d / 2 + s * 0.13,
      floor + 0.7,
      back + 0.23,
      x + d / 2 + s * 0.13,
      floor + 1.55,
      back + 0.23,
      0.018,
      steel,
      6
    )
  k.box(x - 0.35, floor + 1.35, back + 0.03, 0.24, 0.34, 0.05, dark)
  for (const u of [1.6, 3.5, 5.4]) k.box(u, under - 0.012, -1.1, 0.16, 0.02, 0.16, '!#fff1d6')
}

/** Shutter at the head of the ramp. The way in below ground is not modelled. */
export function garage(k: Kit, o: Opening) {
  const { w } = o,
    y = -0.3,
    top = head[0]
  jambs(k, w, lowest, top, 0.62)
  louvre(k, 0.08, y, -0.55, w - 0.16, top - 0.34 - y, 0.09, 'metal:#59636a', 'matte:#23282b')
  k.box(w / 2, top - 0.17, -0.42, w, 0.34, 0.3, frame)
  for (const x of [0.05, w / 2, w - 0.05]) k.box(x, (y + top) / 2, -0.46, 0.1, top - y, 0.12, frame)
}
