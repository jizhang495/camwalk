import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { cover, cutWall, hole, lining, louvre, pane, quad, type Hole } from '../regional/sidgwickFronts'
import { birchGarden } from '../regional/teachingGarden'
import { block, garden, inGarden, lobby, lobbyColumns, pavilion } from '../regional/teachingPlan'
import type { BuildingDetail } from './types'

// Institute of Criminology, Sidgwick Site, by Allies and Morrison, 2003 to 2004.
// Four storeys of dark metal panels between thin bands of white precast concrete,
// with a white box on columns before the north end.
//
// The architects' photographs, about 2004: box from the west, bay of the garden
// front, garden from the north, site plan:
// https://alliesandmorrison.com/projects/institute-of-criminology
// 25 October 2004, garden front and south side of the box:
// https://cambridge2000.com/cambridge2000/html/2004/PA2516909.html
// 25 September 2005, box from the south-west and north-west:
// https://www.e-architect.com/cambridge/institute-criminology-building
// North end, both corners, date not given, and lobby doors, 12 August 2024:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/institute-of-criminology
//
// Openings of the box and of the north end are measured on rectified photographs,
// good to about 0.15 m. Roofs follow the survey of 2022. The road side is seen at a
// sharp angle only, so its order of panels is measured and its ground floor assumed.
const white = 'matte:#e2dacd',
  joint = '#b09883',
  dark = 'enamel:#7b7a86',
  seam = 'matte:#45454d',
  blade = 'matte:#56565f',
  shade = 'matte:#2b2b31',
  frame = 'enamel:#3a3a41',
  glass = 'glass:#5b7480',
  frosted = 'glass:#8fb0ab',
  veil = 'enamel:#7f9d9a',
  coping = 'enamel:#5a5b64',
  steel = 'metal:#b4b7b8',
  concrete = 'portland:#babcbf'

/** Top of the white band over each storey, and its height. */
const bands = [3.08, 6.4, 9.75, 13.08],
  thick = 0.28,
  bay = 3.07

type Piece = 'panel' | 'edge' | 'frosted' | 'bay' | 'mirror' | 'blank'
type Span = [kind: Piece, wide: number]

/** A recessed window with a dark head and a pale screen across its foot. */
function light(k: Kit, x: number, y: number, w: number, h: number, screen: number) {
  const deep = 0.24,
    // White fins and bands end at the opening, so the dark lining stands clear of them.
    clear = 0.012
  lining(k, hole(x + clear, y + clear, w - 2 * clear, h - 2 * clear), deep, [frame, frame, shade, frame])
  pane(k, x, y, -deep - 0.005, w, h, glass)
  if (screen) pane(k, x + 0.05, y + 0.1, -deep + 0.012, w - 0.1, screen, veil)
  k.box(x + w / 2, y + 0.05, -deep + 0.03, w, 0.1, 0.06, frame)
  k.box(x + w / 2, y + h - 0.13, -deep + 0.03, w, 0.26, 0.06, shade)
  for (const s of [0.025, w - 0.025])
    k.box(x + s, y + (h - 0.26) / 2, -deep + 0.03, 0.05, h - 0.26, 0.06, frame)
}

/** A leaf of dark slats in a frame, from its hinge, turned out of the wall by `turn`. */
function shutter(k: Kit, x: number, y: number, z: number, w: number, h: number, turn = 0) {
  k.at(x, 0, z, turn, () => {
    for (const u of [0.022, w - 0.022]) k.box(u, y + h / 2, 0, 0.044, h, 0.06, frame)
    for (const v of [0.025, h - 0.025]) k.box(w / 2, y + v, 0, w, 0.05, 0.055, frame)
    const n = Math.round(h / 0.105)
    // An open leaf is seen from both sides, a shut one only from the front.
    if (turn) for (let i = 1; i < n; i++) k.box(w / 2, y + (i * h) / n, 0, w - 0.08, 0.052, 0.045, blade, 0.5)
    else louvre(k, 0.04, y + 0.04, -0.015, w - 0.08, h - 0.08, 0.108, blade, shade)
    k.box(w - 0.02, y + h * 0.47, 0.035, 0.03, 0.09, 0.02, steel)
  })
}

/**
 * One bay of 3.07 m. The ground floor has two windows with a louvre between them, the
 * first floor a slatted shutter, the floors above a smooth panel. On the road side the
 * order runs the other way, so that a window always lies south of its louvre.
 */
function gridBay(k: Kit, x: number, floor: number, y: number, h: number, wide: number, mirror: boolean) {
  const place = (l: number, w: number) => (mirror ? x + wide - l - w : x + l)
  const fin = 0.11,
    open = 1.06,
    vent = 0.58,
    rest = wide - fin - open - vent
  if (floor === 0) {
    light(k, place(0.05, rest - 0.05), y, rest - 0.05, h, 0)
    k.box(place(0, 0.05) + 0.025, y + h / 2, -0.1, 0.05, h, 0.24, frame)
  } else if (floor === 1) {
    pane(k, place(0, rest), y, -0.2, rest, h, shade)
    shutter(k, place(0.03, rest - 0.06), y + 0.03, -0.03, rest - 0.06, h - 0.06)
  } else {
    pane(k, place(0, rest), y, 0, rest, h, dark)
    k.box(place(rest - 0.02, 0.02) + 0.01, y + h / 2, 0, 0.018, h, 0.008, seam)
  }
  louvre(k, place(rest, vent), y, -0.05, vent, h, 0.078, blade, 'matte:#3a3a41')
  light(k, place(rest + vent, open), y, open, h, floor === 1 ? 0.95 : floor > 1 ? 0.42 : 0)
  k.box(place(wide - fin, fin) + fin / 2, y + h / 2, -0.1, fin, h, 0.28, white)
}

/** One storey of the grid from left to right. */
function storey(k: Kit, floor: number, spans: Span[], y: number, h: number, from = 0) {
  let x = from
  for (const [kind, w] of spans) {
    if (kind === 'bay' || kind === 'mirror') gridBay(k, x, floor, y, h, w, kind === 'mirror')
    else if (kind === 'panel') {
      pane(k, x, y, 0, w, h, dark)
      k.box(x + w, y + h / 2, 0, 0.02, h, 0.01, seam)
    } else if (kind === 'edge') pane(k, x, y - 0.02, 0.03, w, h + 0.04, white)
    else if (kind === 'frosted') {
      pane(k, x, y, -0.05, w, h, frosted)
      for (const s of [0.035, w - 0.035]) k.box(x + s, y + h / 2, -0.02, 0.07, h, 0.08, frame)
      for (const s of [0.03, h - 0.03]) k.box(x + w / 2, y + s, -0.02, w, 0.06, 0.08, frame)
    }
    x += w
  }
}

/** White bands along a wall, with a joint at each bay, and the dark edge of the roof. */
function belts(k: Kit, w: number, low = 0, from = 0) {
  for (const [i, top] of bands.entries()) {
    if (i < low) continue
    k.box((from + w) / 2, top - thick / 2, -0.13, w - from, thick, 0.36, white)
    for (let x = from + bay; x < w - 1; x += bay)
      k.box(x, top - thick / 2, 0.051, 0.014, thick, 0.004, 'matte:' + joint)
  }
}
function roofEdge(k: Kit, w: number) {
  k.box(w / 2, 13.25, -0.12, w - 0.06, 0.34, 0.24, coping)
  k.box(w / 2, 13.43, -0.14, w - 0.02, 0.03, 0.3, seam)
}

/** Smooth precast with shadow gaps at the given lines. */
function precast(k: Kit, w: number, low: number, high: number, holes: Hole[], across: number[], up: Line[]) {
  cutWall(k, w, low, high, holes, white)
  for (const y of across) k.box(w / 2, y, 0.001, w, 0.016, 0.006, 'matte:' + joint)
  for (const [x, a, b] of up) k.box(x, (a + b) / 2, 0.001, 0.016, b - a, 0.006, 'matte:' + joint)
}
type Line = [x: number, from: number, to: number]

/** North and south ends of the long block. Only the north one has windows and a door. */
function endWall(k: Kit, w: number, base: number, open: boolean) {
  const x = 5.05,
    wide = 1.27,
    holes = open
      ? [
          hole(x, 0.06, wide, 2.72),
          ...[0, 1, 2].map((i) => hole(x, bands[i], wide, bands[i + 1] - thick - bands[i])),
        ]
      : []
  const levels = bands.flatMap((t, i) => [t - thick, t, (i ? bands[i - 1] : 0) + 1.62])
  const cut = (y: number) => open && holes.some((o) => y > o.y + 0.02 && y < o.y + o.h - 0.02)
  cutWall(k, w, base, bands[3], holes, white)
  for (const y of levels) {
    const runs: Vec2[] = cut(y)
      ? [
          [0, x],
          [x + wide, w],
        ]
      : [[0, w]]
    for (const [l, r] of runs) k.box((l + r) / 2, y, 0.001, r - l, 0.016, 0.006, 'matte:' + joint)
  }
  for (const u of [2.9, 8.95])
    k.box(u, (bands[3] + base) / 2, 0.001, 0.016, bands[3] - base, 0.006, 'matte:' + joint)
  if (!open) return
  const [door, ...windows] = holes
  for (const o of windows) {
    lining(k, o, 0.22, [frame, frame, shade, frame])
    pane(k, o.x, o.y, -0.22, o.w, o.h, glass)
    for (const s of [0.03, o.w - 0.03]) k.box(o.x + s, o.y + o.h / 2, -0.16, 0.06, o.h, 0.14, frame)
    for (const s of [0.03, o.h - 0.03]) k.box(o.x + o.w / 2, o.y + s, -0.16, o.w, 0.06, 0.14, frame)
  }
  lining(k, door, 0.3, [frame, frame, shade, concrete])
  pane(k, door.x, door.y, -0.3, door.w, door.h, 'metal:#42424b')
  k.box(door.x + door.w / 2, door.y + 2.18, -0.28, door.w, 0.05, 0.05, frame)
  for (const s of [0.03, door.w - 0.03])
    k.box(door.x + s, door.y + door.h / 2, -0.28, 0.06, door.h, 0.06, frame)
  k.box(door.x + 0.16, door.y + 1.05, -0.25, 0.03, 0.4, 0.05, steel)
  k.box(door.x + wide / 2 - 0.02, 2.87, 0.05, 0.24, 0.14, 0.12, shade)
}

// Capitals of the sign, drawn on a grid with the height as one. A stroke is a line from
// point to point. An arc has a centre, a radius and its first and last angle in degrees.
type Arc = { c: Vec2; r: Vec2; from: number; to: number }
const round = (from: number, to: number): Arc => ({ c: [0.5, 0.5], r: [0.47, 0.47], from, to })
const capitals: Record<string, { wide: number; lines?: [Vec2, Vec2][]; arcs?: Arc[] }> = {
  C: { wide: 0.86, arcs: [round(48, 312)] },
  G: {
    wide: 0.98,
    arcs: [round(48, 360)],
    lines: [
      [
        [0.97, 0.5],
        [0.56, 0.5],
      ],
    ],
  },
  O: { wide: 1, arcs: [round(0, 360)] },
  I: {
    wide: 0.12,
    lines: [
      [
        [0.06, 0],
        [0.06, 1],
      ],
    ],
  },
  L: {
    wide: 0.45,
    lines: [
      [
        [0.06, 0],
        [0.06, 1],
      ],
      [
        [0, 0.05],
        [0.45, 0.05],
      ],
    ],
  },
  R: {
    wide: 0.52,
    lines: [
      [
        [0.06, 0],
        [0.06, 1],
      ],
      [
        [0, 0.95],
        [0.24, 0.95],
      ],
      [
        [0, 0.48],
        [0.24, 0.48],
      ],
      [
        [0.2, 0.5],
        [0.5, 0],
      ],
    ],
    arcs: [{ c: [0.24, 0.715], r: [0.235, 0.235], from: -90, to: 90 }],
  },
  M: {
    wide: 0.96,
    lines: [
      [
        [0.05, 0],
        [0.17, 1],
      ],
      [
        [0.17, 0.98],
        [0.48, 0.2],
      ],
      [
        [0.48, 0.2],
        [0.79, 0.98],
      ],
      [
        [0.79, 1],
        [0.91, 0],
      ],
    ],
  },
  N: {
    wide: 0.76,
    lines: [
      [
        [0.06, 0],
        [0.06, 1],
      ],
      [
        [0.06, 1],
        [0.7, 0],
      ],
      [
        [0.7, 0],
        [0.7, 1],
      ],
    ],
  },
  Y: {
    wide: 0.68,
    lines: [
      [
        [0.34, 0],
        [0.34, 0.46],
      ],
      [
        [0.34, 0.44],
        [0.04, 1],
      ],
      [
        [0.34, 0.44],
        [0.64, 1],
      ],
    ],
  },
}
/** Thin red metal capitals standing off the wall. */
function lettering(k: Kit, text: string, x: number, y: number, long: number, high: number) {
  const letters = [...text].map((c) => capitals[c]),
    plain = letters.reduce((sum, l) => sum + l.wide * high, 0),
    gap = (long - plain) / (letters.length - 1),
    bar = 0.036,
    red = 'enamel:#a8453a'
  const stroke = ([a, b]: Vec2, [c, d]: Vec2, extra = 0) => {
    const [u, v] = [(c - a) * high, (d - b) * high]
    k.box(
      x + ((a + c) / 2) * high,
      y + ((b + d) / 2) * high,
      0.075,
      Math.hypot(u, v) + extra,
      bar,
      0.03,
      red,
      0,
      0,
      Math.atan2(v, u)
    )
  }
  for (const { wide, lines = [], arcs = [] } of letters) {
    for (const [a, b] of lines) stroke(a, b)
    for (const { c, r, from, to } of arcs) {
      const n = Math.max(6, Math.round((to - from) / 18))
      const at = (i: number): Vec2 => {
        const t = ((from + ((to - from) * i) / n) * Math.PI) / 180
        return [c[0] + r[0] * Math.cos(t), c[1] + r[1] * Math.sin(t)]
      }
      for (let i = 0; i < n; i++) stroke(at(i), at(i + 1), 0.006)
    }
    x += wide * high + gap
  }
}

/** The white box: what each side has, by metres from its left end and over the soffit. */
function box(k: Kit) {
  const { west, south, soffit: s, top } = pavilion,
    deep = -west,
    wide = south,
    high = top - 0.2
  // The last bay before the long block is glass and dark metal.
  const link = 1.3
  const low = { y: s + 0.99, h: 0.92 },
    upper = { y: s + 3.62, h: 3 }
  const across = [s + 0.3, s + 3.32, s + 5.1]

  /** Strip window in a dark frame. An end at a corner runs on round it. */
  const ribbon = (o: Hole, posts: number[], corner: 'left' | 'right' | '') => {
    const d = 0.16
    lining(k, o, d, [frame, frame, shade, frame])
    const l = corner === 'left' ? o.x + d : o.x,
      r = corner === 'right' ? o.x + o.w - d : o.x + o.w
    pane(k, l, o.y, -d, r - l, o.h, glass)
    for (const u of [l + 0.03, ...posts, r - 0.03]) k.box(u, o.y + o.h / 2, -d + 0.03, 0.06, o.h, 0.08, frame)
    for (const v of [0.03, o.h - 0.03]) k.box((l + r) / 2, o.y + v, -d + 0.03, r - l, 0.06, 0.09, frame)
  }
  const linked = (from: number, panel: number) => {
    for (const [i, y] of [s + 0.28, bands[1]].entries()) {
      const h = (i ? bands[2] : bands[1]) - thick - y,
        glassX = panel === from ? from + 0.8 : from
      pane(k, panel, y, 0, 0.8, h, dark)
      light(k, glassX, y, link - 0.8, h, 0)
    }
    for (const y of [bands[0], bands[1], bands[2]])
      k.box(from + link / 2, y - thick / 2, -0.1, link, thick, 0.3, white)
  }

  // West side, towards the steps of the Raised Faculty Building.
  k.at(west, 0, 0, -Math.PI / 2, () => {
    const corner = hole(0, low.y, 1.75, low.h),
      slot = hole(1.14, upper.y, 0.6, upper.h),
      big = hole(3.72, upper.y, wide - 3.72, upper.h),
      peep = hole(wide - 0.5, low.y, 0.5, low.h)
    precast(
      k,
      wide,
      s,
      high,
      [corner, slot, big, peep],
      [across[0], across[1], s + 6.72],
      [
        [3.7, s, high],
        [1.13, s + 6.62, high],
      ]
    )
    k.box(0.57, across[2], 0.001, 1.14, 0.016, 0.006, 'matte:' + joint)
    k.box(2.73, across[2], 0.001, 1.98, 0.016, 0.006, 'matte:' + joint)
    k.box((1.75 + wide - 0.5) / 2, s + 1.93, 0.001, wide - 2.25, 0.016, 0.006, 'matte:' + joint)
    ribbon(corner, [], 'left')
    ribbon(peep, [], 'right')
    ribbon(slot, [], '')
    lining(k, big, 0.42, [white, white, shade, frame])
    k.box(big.x + big.w / 2, big.y - 0.02, 0.02, big.w, 0.05, 0.12, frame)
    const d = 0.42
    pane(k, big.x, big.y, -d, big.w - d, big.h, glass)
    for (const u of [0.04, 0.93, 1.86, 2.79])
      k.box(big.x + u, big.y + big.h / 2, -d + 0.03, 0.07, big.h, 0.09, frame)
    for (let i = 0; i < 3; i++) shutter(k, big.x + i * 0.94, big.y + 0.02, 0, 0.92, big.h - 0.04)
    shutter(k, big.x + 2.84, big.y + 0.02, 0, 0.82, big.h - 0.04, -1.25)
    lettering(k, 'CRIMINOLOGY', 0.12, s + 0.37, 3.46, 0.27)
  })
  // North side, over the porch, from the long block to the corner.
  k.at(0, 0, 0, Math.PI, () => {
    k.at(link, 0, 0, 0, () => {
      const w = deep - link,
        strip = hole(1.58, low.y, w - 1.58, low.h)
      precast(
        k,
        w,
        s,
        high,
        [strip],
        [across[0], across[1], s + 4.8],
        [
          [1.57, s, high],
          [4.9, s, low.y],
          [4.9, low.y + low.h, high],
        ]
      )
      ribbon(strip, [3.25, 4.9, 6.46], 'right')
    })
    linked(0, 0)
  })
  // South side, towards the garden.
  k.at(west, 0, south, 0, () => {
    const w = deep - link,
      big = hole(0, upper.y, 6.92, upper.h),
      strip = hole(0, low.y, 6.92, low.h)
    precast(k, w, s, high, [big, strip], [across[0], across[1], s + 6.72], [[6.94, s, high]])
    ribbon(strip, [2.1, 3.7, 5.3], 'left')
    lining(k, big, 0.42, [white, white, shade, frame])
    k.box(big.w / 2, big.y - 0.02, 0.02, big.w, 0.05, 0.12, frame)
    pane(k, 0.42, big.y, -0.42, big.w - 0.42, big.h, glass)
    const leaf = big.w / 8
    for (let i = 1; i <= 8; i++) k.box(i * leaf - 0.03, big.y + big.h / 2, -0.39, 0.06, big.h, 0.09, frame)
    // Some leaves stand open, as in September 2005.
    const open = [1.32, 0, 1.4, 0, 0, 1.36, 0, 0]
    for (const [i, turn] of open.entries())
      shutter(k, i * leaf + 0.01, big.y + 0.02, 0, leaf - 0.02, big.h - 0.04, -turn)
    linked(w, w)
  })
  // Corner posts of the window that turns to the garden side.
  k.box(west + 0.42, upper.y + upper.h / 2, south - 0.42, 0.09, upper.h, 0.09, frame)

  const ring: Vec2[] = [
    [west, 0],
    [0, 0],
    [0, south],
    [west, south],
  ]
  for (const [x, z, w, d] of [
    [west / 2, 0.1, deep - 0.06, 0.2],
    [west / 2, south - 0.1, deep - 0.06, 0.2],
    [west + 0.1, south / 2, 0.2, south - 0.06],
  ])
    k.box(x, high + 0.1, z, w + 0.02, 0.22, d + 0.02, coping)
  cover(k, ring, high + 0.02, 'matte:#77797a')
  // Dark metal ceiling with small lamps.
  const under = 'enamel:#54555b'
  // A centimetre below the white bands, whose undersides end at the same height.
  const ceiling = s - 0.012
  quad(k, [west, ceiling, 0], [0, ceiling, 0], [0, ceiling, south], [west, ceiling, south], under)
  for (const x of [-8.2, -6.1, -4, -1.9])
    for (const z of [0.95, 2.9, 4.7, 6.4]) {
      k.cyl(x, ceiling - 0.006, z, 0.13, 0.13, 0.014, steel, 12)
      k.cyl(x, ceiling - 0.014, z, 0.095, 0.095, 0.006, '!#ffe9bd', 12)
    }
}

/** Glass walls round the entrance hall, with its columns, seats and desk. */
function entrance(k: Kit) {
  const { west, north, south } = lobby,
    s = pavilion.soffit,
    clear = 'plateGlass:#a9c2bd',
    y = 0.04
  k.box(west / 2, y / 2 - 0.1, (north + south) / 2, -west, y + 0.2, south - north, 'portland:#74767a')
  cover(
    k,
    [
      [west + 0.05, north + 0.05],
      [0, north + 0.05],
      [0, south - 0.05],
      [west + 0.05, south - 0.05],
    ],
    y + 0.012,
    'matte:#5a5550'
  )
  const run = (w: number, joints: number[], doors?: Vec2) => {
    const parts: Vec2[] = doors
      ? [
          [0, doors[0]],
          [doors[1], w],
        ]
      : [[0, w]]
    for (const [l, r] of parts) {
      k.box((l + r) / 2, (s + y) / 2, 0, r - l, s - y, 0.02, clear)
      k.box((l + r) / 2, y + 0.03, 0, r - l, 0.06, 0.05, steel)
      // Two broken white lines that keep people from walking into the glass.
      for (const h of [1.02, 1.42]) k.box((l + r) / 2, h, 0.013, r - l - 0.1, 0.022, 0.004, 'enamel:#dfe6e4')
    }
    for (const x of joints) k.box(x, (s + y) / 2, 0, 0.018, s - y, 0.035, 'matte:#4a5553')
    k.box(w / 2, s - 0.03, 0, w, 0.06, 0.06, frame)
  }
  k.at(west, 0, north, -Math.PI / 2, () => run(south - north, [0.01, 1.85, 3.6, south - north - 0.01]))
  k.at(west, 0, south, 0, () => run(-west, [1.9, 3.8, 5.7, 7.6]))
  k.at(0, 0, north, Math.PI, () => {
    // Steel double doors near the corner, 3.1 m wide with a narrow light in the middle.
    const [l, r] = [5.15, 8.25],
      m = (l + r) / 2
    run(-west, [1.7, 3.4, l, r], [l, r])
    k.box(m, s - 0.2, 0, r - l, 0.36, 0.03, clear)
    for (const [a, b] of [
      [l, m - 0.2],
      [m + 0.2, r],
    ]) {
      k.box((a + b) / 2, (s - 0.4 + y) / 2, 0, b - a, s - 0.4 - y, 0.02, clear)
      for (const u of [a + 0.03, b - 0.03]) k.box(u, (s - 0.4 + y) / 2, 0, 0.05, s - 0.4 - y, 0.06, steel)
      k.box((a + b) / 2, y + 0.07, 0, b - a, 0.12, 0.06, steel)
      k.box((a + b) / 2, s - 0.42, 0, b - a, 0.05, 0.06, steel)
      const grip = b === r ? a + 0.12 : b - 0.12
      k.rod(grip, 0.35, 0.09, grip, 2.05, 0.09, 0.016, steel, 8)
    }
    k.box(l + 0.72, 1.2, 0.03, 1.1, 0.16, 0.01, 'enamel:#d3dad8')
  })
  for (const [x, z] of lobbyColumns) k.cyl(x, s / 2 - 0.1, z, 0.215, 0.215, s + 0.2, concrete, 20)
  // The wall behind, a reception desk and two long timber benches.
  k.at(0, 0, 0, -Math.PI / 2, () => {
    pane(k, 0, -0.1, 0.01, south, s + 0.1, 'enamel:#3b3c42')
    pane(k, 2.6, 0.05, 0.02, 2.6, 2.3, 'matte:#c9c6bd')
  })
  k.box(-2.1, 0.58, 4.2, 0.7, 1.05, 2.6, 'matte:#d9d6cd')
  k.box(-2.1, 1.12, 4.2, 0.8, 0.05, 2.7, 'matte:#8a5f3f')
  for (const x of [-7.3, -4.9]) {
    k.box(x, 0.46, south - 0.45, 2.1, 0.06, 0.42, 'matte:#a8713f')
    for (const u of [-0.8, 0.8]) k.box(x + u, 0.23, south - 0.45, 0.05, 0.42, 0.36, frame)
  }
}

function paint(k: Kit, site: Feature) {
  const { east, north, south } = block,
    long = south - north,
    level = foundationLevel(site)
  const foot = (a: Vec2, b: Vec2) =>
    k.scope === 'building' ? -0.12 : wallProfile(inGarden(...a), inGarden(...b), level, -0.12).base
  const plinth = (w: number, base: number, from = 0) =>
    pane(k, from, base, 0.02, w - from, 0.09 - base, 'portland:#8b8d90')
  const clear = (i: number): Vec2 => {
    const y = i ? bands[i - 1] : 0.09
    return [y, bands[i] - thick - y]
  }

  // Garden front, south of the box.
  k.at(0, 0, pavilion.south, -Math.PI / 2, () => {
    const w = south - pavilion.south,
      count = 11,
      rest = w - count * bay - 1.4
    const spans: Span[] = [
      ...Array.from({ length: count }, (): Span => ['bay', bay]),
      ['panel', rest / 2],
      ['panel', rest / 2],
      ['frosted', 0.95],
      ['edge', 0.45],
    ]
    for (let i = 0; i < 4; i++) storey(k, i, spans, ...clear(i))
    belts(k, w)
    plinth(w, foot([0, pavilion.south], [0, south]))
  })
  // North block beside the porch, and the top storey behind the box.
  k.at(0, 0, north, -Math.PI / 2, () => {
    const w = -north
    for (let i = 0; i < 4; i++)
      storey(
        k,
        i,
        [['edge', 0.5], ['frosted', 0.95], ...Array.from({ length: 3 }, (): Span => ['panel', (w - 1.45) / 3])],
        ...clear(i)
      )
    storey(
      k,
      3,
      Array.from({ length: 6 }, (): Span => ['panel', pavilion.south / 6]),
      ...clear(3),
      w
    )
    belts(k, w)
    belts(k, w + pavilion.south, 3, w)
    plinth(w, foot([0, north], [0, 0]))
    roofEdge(k, long)
  })
  // Road side, from the south.
  k.at(east, 0, south, Math.PI / 2, () => {
    const count = 14,
      edge = 0.45,
      pitch = 3.05,
      rest = long - 2 * edge - 0.95 - count * pitch
    const spans: Span[] = [
      ['edge', edge],
      ...Array.from({ length: count }, (): Span => ['mirror', pitch]),
      ...Array.from({ length: 4 }, (): Span => ['panel', rest / 4]),
      ['frosted', 0.95],
      ['edge', edge],
    ]
    for (let i = 0; i < 4; i++) storey(k, i, spans, ...clear(i))
    belts(k, long)
    plinth(long, foot([east, south], [east, north]))
    roofEdge(k, long)
  })
  k.at(east, 0, north, Math.PI, () => {
    endWall(k, east, foot([east, north], [0, north]), true)
    roofEdge(k, east)
  })
  k.at(0, 0, south, 0, () => {
    endWall(k, east, foot([0, south], [east, south]), false)
    roofEdge(k, east)
  })

  cover(
    k,
    [
      [0.1, north + 0.1],
      [east - 0.1, north + 0.1],
      [east - 0.1, south - 0.1],
      [0.1, south - 0.1],
    ],
    13.12,
    'matte:#7d7f80'
  )
  // Low plant at the south end, 1.1 m over the roof in the survey, and two rooflights.
  k.box(6.4, 13.65, 40, 7.4, 1.1, 6, 'metal:#72767b')
  for (const x of [3.6, 6.4, 9.2]) louvre(k, x - 1.2, 13.25, 43.01, 2.4, 0.8, 0.13, 'metal:#8a8e92', shade)
  for (const z of [6, 16, 26]) {
    k.box(6.2, 13.29, z, 2.6, 0.36, 1.5, coping)
    k.box(6.2, 13.5, z, 2.4, 0.04, 1.3, glass)
  }
  box(k)
  entrance(k)
}

export default {
  id: 'w26987089',
  name: 'Institute of Criminology',
  aliases: ['Radzinowicz Library', 'Criminology'],
  view: [-534, 262.5, -521.8, 269.8, 5],
  mass(k, site) {
    k.at(garden.at[0], 0, garden.at[1], garden.turn, () => paint(k, site))
    birchGarden(k)
    return true
  },
} satisfies BuildingDetail
