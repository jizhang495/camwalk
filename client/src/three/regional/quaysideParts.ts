import type { Vec2 } from '../../geo'
import { spray } from '../blocks/planting'
import { terrain, type Kit } from '../kit'
import { plate } from './magdaleneRiver'

// Construction shared by the 1989 Quayside blocks and the houses round them.
// Every painter works in the frame of a wall: X from its left end as seen
// from outside, Y above the foundation and +Z facing outdoors.
// Colours and joinery are read from these photographs.
// https://www.geograph.org.uk/photo/5621146 (30 June 2017)
// https://www.geograph.org.uk/photo/6024715 (12 January 2019)
// https://www.geograph.org.uk/photo/3109070 (26 August 2012)
export const red = 'brick:#dcbdb0',
  soldier = 'brick:#d9a996',
  lead = 'metal:#8d959b',
  leadDark = 'metal:#5d666d',
  steel = 'enamel:#3c454c',
  tile = 'slate:#b89a84',
  slate = 'slate:#a9adb3',
  york = 'portland:#ecd9a8',
  black = 'enamel:#20231f',
  pane = 'glass:#3d4a5a',
  white = '#eceae2'
const sides = [-1, 1]

export type Hole = {
  /** Middle of the opening along the wall, and its sill. */
  x: number
  sill: number
  w: number
  h: number
  /** Rise of a segmental head. */
  arch?: number
}

export function outline({ x, sill, w, h, arch = 0 }: Hole): Vec2[] {
  const spring = sill + h - arch,
    [l, r] = [x - w / 2, x + w / 2]
  const ring: Vec2[] = [
    [l, sill],
    [r, sill],
    [r, spring],
  ]
  if (arch) {
    const R = (w * w) / 8 / arch + arch / 2,
      a = Math.asin(w / 2 / R),
      n = 8
    for (let i = 1; i < n; i++) {
      const t = a - (2 * a * i) / n
      ring.push([x + R * Math.sin(t), spring + arch - R + R * Math.cos(t)])
    }
  }
  return [...ring, [l, spring]]
}

/** A wall of any outline with recessed openings, lined in its own material. */
export function pierced(k: Kit, ring: Vec2[], holes: Hole[], tint: string, depth = 0.12, lining = tint) {
  const cuts = holes.map(outline)
  plate(k, ring, cuts, tint)
  for (const cut of cuts)
    cut.forEach(([x, y], i) => {
      const [u, v] = cut[(i + 1) % cut.length]
      k.tri([x, y, 0], [u, v, 0], [u, v, -depth], lining)
      k.tri([x, y, 0], [u, v, -depth], [x, y, -depth], lining)
    })
}

/** One glazed leaf between its stiles, with small panes on request. */
export function leaf(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  paint = white,
  stile = 0.05,
  clear = false
) {
  if (clear) {
    const l = x - w / 2,
      r = x + w / 2,
      low = y - h / 2,
      high = y + h / 2
    plate(
      k,
      [
        [l, low],
        [r, low],
        [r, high],
        [l, high],
      ],
      [],
      'plateGlass:#88979b',
      z
    )
  } else k.box(x, y, z, w - 0.01, h - 0.01, 0.02, pane)
  for (const s of sides) {
    k.box(x + s * (w / 2 - stile / 2), y, z + 0.022, stile, h, 0.05, paint)
    k.box(x, y + s * (h / 2 - stile / 2), z + 0.021, w - stile, stile, 0.048, paint)
  }
  for (let i = 1; i < cols; i++)
    k.box(x + (i / cols - 0.5) * (w - stile), y, z + 0.015, 0.02, h - stile, 0.022, paint)
  for (let i = 1; i < rows; i++)
    k.box(x, y + (i / rows - 0.5) * (h - stile), z + 0.016, w - stile, 0.02, 0.022, paint)
}

/** Steel casements over a planted trough and a louvred panel, one opening from sill to head. */
export function troughWindow(k: Kit, o: Hole, lights = 2, planted = true) {
  const { x, sill, w, h, arch = 0 } = o,
    head = sill + h - arch,
    glass = sill + (planted ? 0.86 : 0.05),
    z = -0.1,
    rim = 0.07
  for (const s of sides) k.box(x + s * (w / 2 - rim / 2), (sill + head) / 2, z, rim, head - sill, 0.12, steel)
  k.box(x, head - rim / 2, z, w - rim, rim, 0.12, steel)
  if (arch) plate(k, outline({ x, sill: head - 0.01, w, h: arch + 0.01, arch }), [], leadDark, z + 0.03)
  const each = (w - rim * 2) / lights
  for (let i = 0; i < lights; i++) {
    const c = x + (i - (lights - 1) / 2) * each
    if (i) k.box(c - each / 2, (glass + head) / 2, z + 0.01, 0.07, head - glass, 0.12, steel)
    leaf(k, c, (glass + head - rim) / 2, z - 0.02, each - 0.08, head - rim - glass, 1, 1, white, 0.042)
    k.box(c, glass + (head - rim - glass) * 0.52, z + 0.002, each - 0.12, 0.04, 0.045, white)
  }
  if (!planted) return
  // Louvres below the trough.
  k.box(x, sill + 0.29, z - 0.03, w - rim, 0.58, 0.03, 'enamel:#22282c')
  for (let i = 0; i < 6; i++) k.box(x, sill + 0.06 + i * 0.095, z + 0.02, w - rim * 2, 0.02, 0.09, steel, 0.6)
  k.box(x, sill + 0.71, 0.03, w - 0.04, 0.24, 0.24, 'enamel:#4f6273')
  const n = Math.max(3, Math.round(w / 0.3))
  for (let i = 0; i < n; i++)
    spray(k, x + ((i + 0.5) / n - 0.5) * (w - 0.1), sill + 0.86 + (i % 2) * 0.04, 0.05, 0.23 + (i % 3) * 0.03)
}

/** Side-hung lights with small panes in a dark frame, set nearly flush with render. */
export function smallPanes(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  lights: number,
  { cols = 2, rows = 4, frame = 'enamel:#3b4140', z = 0 } = {}
) {
  const y = sill + h / 2,
    t = 0.06,
    each = w / lights
  for (const s of sides) {
    k.box(x + s * (w / 2 + t / 2), y, z + 0.02, t, h + 2 * t, 0.09, frame)
    k.box(x, y + s * (h / 2 + t / 2), z + 0.02, w, t, 0.09, frame)
  }
  k.box(x, sill - t - 0.02, z + 0.05, w + 0.22, 0.05, 0.16, frame)
  for (let i = 0; i < lights; i++)
    leaf(k, x + (i - (lights - 1) / 2) * each, y, z + 0.012, each - 0.03, h, cols, rows, white, 0.045)
}

/** A canted bay of small panes, closed at its foot and head. */
export function cantedBay(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  out: number,
  front: number,
  tint: string,
  { foot = sill - 0.35, head = sill + h + 0.12, frame = 'enamel:#3b4140', rows = 4, cols = 2, cheek = 1 } = {}
) {
  const slant = out * 0.75,
    inner = w / 2 - slant
  const plan: Vec2[] = [
    [x - w / 2, 0],
    [x - inner, out],
    [x + inner, out],
    [x + w / 2, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [plan[i], plan[i + 1]],
      run = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      plate(
        k,
        [
          [-run / 2, foot],
          [run / 2, foot],
          [run / 2, head],
          [-run / 2, head],
        ],
        [],
        tint
      )
      smallPanes(k, 0, sill, run - (i === 1 ? 0.16 : 0.2), h, i === 1 ? front : cheek, { frame, rows, cols })
    })
  }
  for (const [y, up] of [
    [head, true],
    [foot, false],
  ] as const) {
    const cap = plan.map(([u, d]): [number, number, number] => [u, y, d])
    const paint = up ? leadDark : tint
    if (up) {
      k.tri(cap[0], cap[1], cap[2], paint)
      k.tri(cap[0], cap[2], cap[3], paint)
    } else {
      k.tri(cap[0], cap[2], cap[1], paint)
      k.tri(cap[0], cap[3], cap[2], paint)
    }
  }
}

/** Paving under a storey, from the wall line in to a depth, clear of the grass around it. */
export function paveWay(k: Kit, l: number, r: number, depth: number, tint: string, out = 0.4) {
  if (k.scope === 'building') return
  const n = Math.ceil((depth + 2 * out) / 1.5)
  terrain(k, () => {
    for (let i = 0; i < n; i++) {
      const [a, b] = [i, i + 1].map((j) => out - ((depth + 2 * out) * j) / n)
      k.convexGround(
        [
          [l, b],
          [l, a],
          [r, a],
          [r, b],
        ],
        -0.036,
        tint
      )
    }
  })
}

/** A round pipe down a wall, with collars. */
export function downpipe(k: Kit, x: number, low: number, high: number, paint = black, z = 0.09) {
  k.cyl(x, (low + high) / 2, z, 0.045, 0.045, high - low, paint, 7)
  for (let y = low + 1.2; y < high - 0.3; y += 1.9) k.cyl(x, y, z, 0.06, 0.06, 0.07, paint, 7)
}

/** The flat lead cap that hides a hopper at the head of a grey pipe. */
export function leadHopper(k: Kit, x: number, low: number, y: number, w = 1.25) {
  downpipe(k, x, low, y - 0.1, lead, 0.1)
  k.box(x, y - 0.06, 0.2, w - 0.24, 0.1, 0.44, leadDark)
  k.box(x, y + 0.04, 0.24, w, 0.11, 0.6, leadDark)
  k.box(x, y + 0.12, 0.2, w - 0.2, 0.06, 0.44, lead)
}

export type Shop = {
  l: number
  r: number
  top: number
  /** Ground at the threshold. */
  foot?: number
  bays?: number
  /** Which bay is the door. */
  door?: number
  /** Awning cloth above it, or none. */
  awning?: string
  fascia?: string
  /** A furnished shop with a separate room behind the glazing. */
  clear?: boolean
}

/** Glazing for a shop opening that is lined to a depth of 0.34 m, with a dim room behind it. */
export function glassFront(k: Kit, s: Shop) {
  const { l, r, top, foot = 0, awning, fascia = 'enamel:#2b2f31' } = s,
    w = r - l,
    x = (l + r) / 2,
    bays = s.bays ?? Math.max(2, Math.round(w / 1.15)),
    door = s.door ?? Math.floor(bays / 2),
    z = -0.34,
    head = top - 0.42
  if (s.clear)
    plate(
      k,
      [
        [l, foot],
        [r, foot],
        [r, head],
        [l, head],
      ],
      [],
      'plateGlass:#839595',
      z - 0.05
    )
  else k.box(x, (foot + head) / 2, z - 0.05, w, head - foot, 0.02, 'shopWindow:#7a7468')
  k.box(x, top - 0.21, z + 0.12, w, 0.42, 0.24, fascia)
  k.box(x, foot + 0.02, z + 0.05, w, 0.1, 0.2, 'stone:#a8a092')
  for (let i = 0; i <= bays; i++)
    k.box(l + (w * i) / bays, (foot + head) / 2, z, 0.055, head - foot, 0.1, steel)
  k.box(x, head - 0.5, z, w, 0.05, 0.08, steel)
  k.box(x, foot + 0.11, z, w, 0.09, 0.08, steel)
  const d = l + (w * (door + 0.5)) / bays,
    dw = w / bays - 0.1
  for (const t of sides)
    k.box(
      d + t * (dw / 2 - 0.04),
      (foot + head - 0.5) / 2,
      z + 0.03,
      0.07,
      head - 0.5 - foot,
      0.05,
      'metal:#a5a9aa'
    )
  k.box(d, foot + 0.2, z + 0.03, dw - 0.14, 0.2, 0.05, 'metal:#a5a9aa')
  k.rod(
    d + dw / 2 - 0.16,
    foot + 0.8,
    z + 0.1,
    d + dw / 2 - 0.16,
    foot + 1.5,
    z + 0.1,
    0.016,
    'metal:#c2c4c2',
    6
  )
  if (!awning) return
  // A folding awning, half out, with its valance.
  const out = 1.15,
    drop = 0.42
  k.box(x, top + 0.06, 0.09, w + 0.1, 0.16, 0.18, 'enamel:#3a3f41')
  const y1 = top + 0.02,
    y2 = y1 - drop
  const cloth: [number, number, number][] = [
    [l, y2, out],
    [r, y2, out],
    [r, y1, 0.14],
    [l, y1, 0.14],
  ]
  for (const [a, b, c] of [
    [0, 1, 2],
    [0, 2, 3],
  ]) {
    k.tri(cloth[a], cloth[b], cloth[c], awning)
    k.tri(cloth[a], cloth[c], cloth[b], awning)
  }
  k.box(x, y2 - 0.11, out, w, 0.22, 0.02, awning)
  for (const t of sides)
    k.rod(
      t < 0 ? l + 0.1 : r - 0.1,
      y1 - 0.35,
      0.02,
      t < 0 ? l + 0.1 : r - 0.1,
      y2,
      out - 0.04,
      0.018,
      steel,
      6
    )
}

/** A lead-clad roof light with a hipped top. X and Z are its front middle, Y its foot. */
export function hippedDormer(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  deep: number,
  { roof = tile, rise = 0.75, lights = 2, side = true } = {}
) {
  const over = 0.2,
    half = w / 2
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, lead)
  k.box(x, y + h / 2 + 0.03, z + 0.01, w - 0.3, h - 0.28, 0.05, steel)
  const each = (w - 0.42) / lights
  for (let i = 0; i < lights; i++)
    leaf(k, x + (i - (lights - 1) / 2) * each, y + h / 2 + 0.03, z + 0.035, each - 0.06, h - 0.38, 1, 2)
  if (side)
    for (const s of sides)
      k.at(x + s * half, y, z - 0.55, (s * Math.PI) / 2, () => leaf(k, 0, h - 0.42, 0.01, 0.5, 0.5, 1, 1))
  k.box(x, y + h + 0.03, z - deep / 2 + over / 2, w + 2 * over, 0.08, deep + over, leadDark)
  const base = y + h + 0.07,
    e = half + over,
    f = z + over,
    b = z - deep,
    top = base + rise,
    ridge = Math.min(e, deep * 0.6)
  const corner: [number, number, number][] = [
    [x - e, base, f],
    [x + e, base, f],
    [x + e, base, b],
    [x - e, base, b],
    [x, top, f - ridge],
    [x, top, b],
  ]
  k.tri(corner[0], corner[1], corner[4], roof)
  k.tri(corner[1], corner[2], corner[5], roof)
  k.tri(corner[1], corner[5], corner[4], roof)
  k.tri(corner[3], corner[0], corner[4], roof)
  k.tri(corner[3], corner[4], corner[5], roof)
  k.tri(corner[2], corner[3], corner[5], roof)
}

/** The eight-sided glazed lantern in lead over an inner corner of the roofs. */
export function cornerLantern(
  k: Kit,
  x: number,
  z: number,
  yaw: number,
  low: number,
  high: number,
  apothem = 2
) {
  const side = 2 * apothem * Math.tan(Math.PI / 8)
  k.at(x, 0, z, yaw, () => {
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () =>
        k.at(0, 0, apothem, 0, () => {
          plate(
            k,
            [
              [-side / 2, low],
              [side / 2, low],
              [side / 2, high],
              [-side / 2, high],
            ],
            [],
            lead
          )
          for (let y = high - 0.32; y > low + 0.1; y -= 0.32) k.box(0, y, 0.006, side, 0.022, 0.022, leadDark)
          // Only the faces towards the plaza can be seen, the others stand in the roof.
          if (i > 1 && i < 7) return
          k.box(0, high - 1.03, 0.02, side - 0.26, 1.62, 0.05, steel)
          for (const s of sides)
            leaf(k, s * (side - 0.34) * 0.25, high - 1.03, 0.05, (side - 0.42) / 2, 1.5, 1, 2)
        })
      )
    for (let i = 0; i < 8; i++) {
      const R = (apothem + 0.22) / Math.cos(Math.PI / 8)
      const at = (j: number, y: number, r = R): [number, number, number] => {
        const a = ((j - 0.5) * Math.PI) / 4
        return [r * Math.sin(a), y, r * Math.cos(a)]
      }
      k.tri(at(i, high + 0.12), at(i + 1, high + 0.12), [0, high + 0.6, 0], lead)
      k.tri(at(i, high - 0.03), at(i + 1, high - 0.03), at(i + 1, high + 0.12), leadDark)
      k.tri(at(i, high - 0.03), at(i + 1, high + 0.12), at(i, high + 0.12), leadDark)
      k.tri(at(i + 1, high - 0.03), at(i, high - 0.03), [0, high - 0.03, 0], leadDark)
    }
  })
}
