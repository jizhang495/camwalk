import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { kiteGlass } from '../regional/kiteJoinery'
import { tramBar } from '../regional/kiteTaprooms'
import { lid } from '../regional/prospectParts'
import { offset, plate, type Point } from '../regional/magdaleneRiver'
import { downpipe } from '../regional/quaysideParts'
import {
  black,
  block,
  box,
  crest,
  darkGlass,
  doors,
  eachWall,
  gault,
  gaultDark,
  gold,
  gutter,
  iron,
  lead,
  red,
  scanOf,
  sides,
  slate,
  slopes,
  walling,
  type Light,
} from '../regional/tramYardParts'
import { depot, porch, verandaOut, verandaPosts } from '../regional/tramYardPlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Tram Depot, Dover Street: stables of the Cambridge Street Tramway, from
// 1880 to 1914, and a public house since 1986.
// https://capturingcambridge.org/the-kite/dover-street/tram-shed-5-dover-street/
// The front to the yard, its veranda, porch and board: N Chadwick, 16 February 2015
// https://www.geograph.org.uk/photo/4372828 https://www.geograph.org.uk/photo/4372829
// The end to Dover Street, its red door and hanging sign: John Sutton, 28 May 2024
// https://www.geograph.org.uk/photo/7784233
// The long back with its piers: Keith Edkins, 11 May 2008
// https://www.geograph.org.uk/photo/797506
// Eaves and ridge follow the Environment Agency height survey of 2019. The places
// of doors and windows are scaled from the photographs, those at the back and the
// north end are estimates.
const eaves = 4.32,
  fall = 0.62,
  over = 0.24,
  /** The clerestory: ends along the roof, and both sides across it. */
  lantern = { l: 3.8, r: 32.4, near: 3.75, far: 5.6 },
  /** Well cut into the slope over the double doors. */
  well = { l: 26.1, r: 29.1, near: 0.85, far: 2.75 },
  grey = 'enamel:#5d6865',
  letters = { font: '"Gill Sans","Gill Sans MT",Optima,"Segoe UI",sans-serif', border: false }
const slope = (d: number) => eaves + fall * d
const roofAt = (s: number, d: number): Point => [s, d, slope(d)]

/** Barred window of the street end. */
const barred = (x: number): Light => ({
  x,
  sill: 2.3,
  w: 1.36,
  h: 1.44,
  arch: 0.16,
  cols: 4,
  rows: 4,
  rails: [0.72],
  glass: kiteGlass,
  paint: grey,
  head: gault,
  ledge: 'brick:#8a8b90',
})

function streetEnd(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const foot = ground(4.6) + 0.06,
    door: Light = {
      x: 4.62,
      sill: foot,
      w: 1.06,
      h: 3.74 - foot,
      arch: 0.13,
      head: gault,
      deep: 0.16,
      fill(kit, o) {
        const split = foot + 2.34
        doors(
          kit,
          { ...o, h: split - foot, arch: 0 },
          { paint: 'enamel:#7d1d25', pane: kiteGlass, glass: 0.42, cols: 2, rows: 1 }
        )
        // Red stile, letterplate and notices on the right-hand pane.
        const { x, w: wide } = o
        kit.box(x, foot + 1.615, -0.122, 0.062, 1.156, 0.048, 'enamel:#7d1d25')
        kit.box(x, foot + 0.981, -0.095, 0.315, 0.073, 0.026, 'metal:#b3935a')
        kit.box(x, foot + 0.981, -0.08, 0.247, 0.034, 0.01, '#402e20')
        kit.box(x + 0.199, foot + 1.694, -0.161, 0.215, 0.291, 0.008, '#e7e4d9')
        kit.box(x + 0.199, foot + 1.36, -0.161, 0.124, 0.124, 0.008, '#e7e4d9', 0, 0, Math.PI / 4)
        // Small panes in the tall light over the door.
        plate(kit, box(x - wide / 2, split, x + wide / 2, 3.62), [], kiteGlass, -0.15)
        plate(kit, box(x - wide / 2, 3.58, x + wide / 2, 3.74), [], grey, -0.12)
        for (const s of sides)
          kit.box(x + (s * (wide - 0.07)) / 2, (split + 3.6) / 2, -0.11, 0.07, 3.6 - split, 0.08, grey)
        kit.box(x, split + 0.03, -0.1, wide, 0.08, 0.1, grey)
        for (const i of [-1, 0, 1])
          kit.box(x + i * 0.23, (split + 3.6) / 2, -0.13, 0.022, 3.6 - split, 0.03, grey)
        for (const i of [1, 2, 3]) kit.box(x, split + (i * (3.6 - split)) / 4, -0.13, wide, 0.022, 0.03, grey)
      },
    }
  walling(k, box(0, base, w, eaves), gault, [barred(1.98), door, barred(7.33)])
  k.box(4.62, foot - 0.05, 0.1, 1.2, 0.12, 0.34, 'stone:#a9a294')
  k.box(8.66, 3.38, 0.02, 0.52, 0.5, 0.05, '#dcdad0')
  for (let i = 0; i < 8; i++) k.box(8.66, 3.19 + i * 0.054, 0.05, 0.42, 0.03, 0.03, '#b9b8b0', 0.5)
  k.box(5.55, 1.55, 0.04, 0.16, 0.22, 0.08, 'metal:#b3935a')
  for (const x of [2.2, 4.4]) {
    k.box(x, 4, 0.1, 0.05, 0.05, 0.2, iron)
    k.box(x, 3.94, 0.2, 0.15, 0.11, 0.17, iron)
  }
}

/** A lantern on a scrolled bracket. */
function lamp(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.24, 0, x, y + 0.24, 0.34, 0.018, iron, 5)
  k.rod(x, y - 0.12, 0, x, y + 0.22, 0.22, 0.014, iron, 5)
  k.cyl(x, y + 0.13, 0.34, 0.03, 0.17, 0.14, iron, 6)
  k.cyl(x, y - 0.08, 0.34, 0.15, 0.09, 0.3, 'glass:#c9c5ad', 6)
  k.cyl(x, y - 0.25, 0.34, 0.09, 0.05, 0.05, iron, 6)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6
    k.rod(
      x + 0.155 * Math.cos(a),
      y + 0.06,
      0.34 + 0.155 * Math.sin(a),
      x + 0.095 * Math.cos(a),
      y - 0.23,
      0.34 + 0.095 * Math.sin(a),
      0.011,
      iron,
      4
    )
  }
}

/** Hanging sign at the corner, seen along Dover Street. */
function sign(k: Kit, x: number) {
  const maroon = 'enamel:#6f1f2a'
  k.box(x, 4.02, 0.6, 0.06, 0.06, 1.2, iron)
  k.box(x, 3.0, 0.72, 0.05, 1.32, 0.98, maroon)
  k.box(x, 4.22, 0.72, 0.05, 0.3, 0.92, maroon)
  k.cyl(x, 4.35, 0.72, 0.25, 0.25, 0.05, maroon, 16, 0, 0, Math.PI / 2)
  for (const z of [0.36, 1.08]) k.box(x, 3.76, z, 0.025, 0.24, 0.025, iron)
  for (const s of sides)
    k.at(x + s * 0.027, 0, 0.72, (s * Math.PI) / 2, () => {
      const type = { ...letters, weight: 600, height: 0.8, pixelsPerMetre: 420 }
      k.box(0, 3.2, 0.004, 0.84, 0.84, 0.008, '#d9d2ba')
      // The tram on the sign, in a few flat shapes.
      k.box(0.02, 3.2, 0.012, 0.44, 0.2, 0.01, '#6d2f33')
      k.box(0.02, 3.35, 0.012, 0.4, 0.09, 0.01, '#8f8571')
      for (const i of [-2, -1, 0, 1, 2]) k.box(0.02 + i * 0.08, 3.22, 0.019, 0.05, 0.08, 0.006, '#d9d2ba')
      for (const i of [-1, 1]) k.box(0.02 + i * 0.12, 3.09, 0.014, 0.07, 0.07, 0.01, '#3b332d')
      k.box(0.33, 3.16, 0.012, 0.12, 0.09, 0.01, '#5c5042')
      k.sign(0, 2.66, 0.006, 0.4, 0.1, 'THE', 'transparent', '#eee6d2', 0, type)
      k.sign(0, 2.5, 0.006, 0.88, 0.16, 'TRAM DEPOT', 'transparent', '#eee6d2', 0, type)
      k.sign(0, 4.25, 0.006, 0.84, 0.3, 'Everards', 'transparent', '#eee6d2', 0, {
        border: false,
        weight: 600,
        height: 0.72,
        pixelsPerMetre: 420,
      })
    })
}

/** Black iron veranda with a glass roof and a lattice under its beam. */
function veranda(k: Kit, foot: (s: number, out: number) => number) {
  const [first, last] = [verandaPosts[0] - 0.12, verandaPosts[4] + 0.12],
    [high, low, z] = [3.92, 3.12, verandaOut],
    pitch = Math.atan2(high - low, z),
    long = Math.hypot(high - low, z) + 0.12,
    mid = (first + last) / 2
  for (const x of verandaPosts) {
    const g = foot(x, z)
    k.cyl(x, (g + low) / 2, z, 0.05, 0.062, low - g, iron, 10)
    k.cyl(x, g + 0.1, z, 0.085, 0.11, 0.26, iron, 10)
    k.cyl(x, g + 1.04, z, 0.085, 0.085, 0.07, iron, 10)
    k.cyl(x, low - 0.56, z, 0.09, 0.055, 0.12, iron, 10)
    // Scrolled brackets towards both sides and the wall.
    for (const s of sides)
      if (x + s * 0.4 > first && x + s * 0.4 < last)
        k.rod(x, low - 0.75, z, x + s * 0.4, low - 0.42, z, 0.016, iron, 5)
    k.box(x, low - 0.03, z / 2, 0.07, 0.12, z, iron)
  }
  k.box(mid, low, z, last - first, 0.14, 0.1, iron)
  k.box(mid, low - 0.4, z, last - first, 0.04, 0.05, iron)
  k.box(mid, high, 0.05, last - first, 0.14, 0.1, iron)
  // Lattice between the beam and the lower rail.
  const web = (from: number, to: number) => {
    const n = Math.round((to - from) / 0.17)
    for (let i = 0; i < n; i++)
      for (const s of sides)
        k.box(from + ((i + 0.5) * (to - from)) / n, low - 0.23, z, 0.018, 0.4, 0.014, iron, 0, 0, s * 0.47)
  }
  for (let i = 1; i < 5; i++) web(verandaPosts[i - 1] + 0.05, verandaPosts[i] - 0.05)
  for (const x of [first, last])
    k.at(x, 0, 0, Math.PI / 2, () => {
      const n = 17
      for (let i = 0; i < n; i++)
        for (const s of sides)
          k.box(-((i + 0.5) * z) / n, low - 0.23, 0, 0.018, 0.4, 0.014, iron, 0, 0, s * 0.47)
      k.box(-z / 2, low - 0.4, 0, z, 0.04, 0.05, iron)
      plate(
        k,
        [
          [-z, low],
          [0, low],
          [0, high],
        ],
        [],
        'plateGlass:#b9ccc8'
      )
    })
  // Glass between bars.
  k.box(mid, (high + low) / 2 + 0.05, z / 2 + 0.05, last - first, 0.012, long, 'plateGlass:#b9ccc8', pitch)
  const n = 20
  for (let i = 0; i <= n; i++)
    k.box(
      first + ((last - first) * i) / n,
      (high + low) / 2 + 0.045,
      z / 2 + 0.05,
      0.04,
      0.06,
      long,
      iron,
      pitch
    )
  k.box(mid, low + 0.02, z + 0.13, last - first + 0.1, 0.09, 0.1, iron)
}

/** Glazed black porch under a curved lead hood. */
function entrance(k: Kit, foot: number) {
  const { l, r, out } = porch,
    x = (l + r) / 2,
    w = r - l,
    head = foot + 2.28,
    brow = head + 0.34,
    rise = 0.34
  for (const s of sides) {
    for (const z of [0.09, out - 0.09])
      k.box(x + s * (w / 2 - 0.09), (foot + brow) / 2, z, 0.18, brow - foot, 0.18, black)
    k.at(x + s * (w / 2 - 0.02), 0, out / 2, (s * Math.PI) / 2, () => {
      const wide = out - 0.36
      k.box(0, foot + 0.38, -0.04, wide, 0.76, 0.06, black)
      k.box(0, foot + 0.4, -0.005, wide - 0.24, 0.5, 0.03, black)
      k.box(0, (foot + 0.76 + head) / 2, -0.05, wide, head - foot - 0.76, 0.02, kiteGlass)
      k.box(0, foot + 0.78, -0.02, wide, 0.09, 0.08, black)
      k.box(0, head - 0.28, -0.02, wide, 0.05, 0.05, black)
      k.box(0, (foot + 0.76 + head) / 2, -0.03, 0.05, head - foot - 0.76, 0.05, black)
    })
  }
  k.at(0, 0, out - 0.04, 0, () =>
    doors(
      k,
      { x, sill: foot + 0.03, w: w - 0.34, h: head - foot - 0.03 },
      { leaves: 2, pane: kiteGlass, glass: 0.34, cols: 1, rows: 1, pull: true }
    )
  )
  k.box(x, (head + brow) / 2, out - 0.08, w, brow - head, 0.14, black)
  k.box(x, foot - 0.03, out / 2, w, 0.12, out, 'stone:#8f8a80')
  // Curved head: the board with its name, and the lead over it back to the wall.
  const half = w / 2 + 0.14,
    n = 12,
    R = (half * half + rise * rise) / 2 / rise
  const arc = (lift: number): Vec2[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const u = -half + (2 * half * i) / n
      return [x + u, brow + lift + Math.sqrt(R * R - u * u) - (R - rise)]
    })
  const line = arc(0.02),
    front = out + 0.12
  plate(k, [[x - half, brow - 0.06], [x + half, brow - 0.06], ...line.slice().reverse()], [], black, front)
  for (let i = 0; i < n; i++) {
    const [a, b] = [line[i], line[i + 1]]
    k.tri([a[0], a[1], front], [b[0], b[1], front], [b[0], b[1], 0], lead)
    k.tri([a[0], a[1], front], [b[0], b[1], 0], [a[0], a[1], 0], lead)
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      front,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01,
      0.06,
      0.08,
      black,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  k.box(x, brow - 0.05, front / 2, 2 * half, 0.05, front, black)
  k.sign(x, brow + 0.12, front + 0.012, 1.1, 0.24, 'ENTRANCE', 'transparent', gold, 0, {
    ...letters,
    weight: 600,
    height: 0.78,
    tracking: 0.03,
    pixelsPerMetre: 420,
  })
}

function yardFront(k: Kit, w: number, base: number, ground: (x: number, out?: number) => number) {
  const arch = (
    x: number,
    wide: number,
    high: number,
    rise: number,
    style: Parameters<typeof doors>[2]
  ): Light => {
    const sill = ground(x) + 0.05
    return {
      x,
      sill,
      w: wide,
      h: high,
      arch: rise,
      head: red,
      high: 0.25,
      deep: 0.14,
      fill: (kit, o) => doors(kit, o, { ...style, pane: kiteGlass }),
    }
  }
  const sill = ground(7.6)
  const lights: Light[] = [
    arch(4.05, 1.36, 2.5, 0.16, { leaves: 2, glass: 0.36, cols: 2, rows: 4 }),
    {
      x: 7.75,
      glass: kiteGlass,
      sill: sill + 0.95,
      w: 2.15,
      h: 1.55,
      arch: 0.22,
      cols: 2,
      rows: 3,
      leaves: 3,
      paint: black,
      head: red,
      high: 0.25,
      ledge: 'brick:#8a8b90',
    },
    arch(12.8, 2.8, 2.5, 0.24, { leaves: 4, glass: 0.36, cols: 2, rows: 4 }),
    // Continue the glazed porch through the yard wall to the bar.
    {
      x: (porch.l + porch.r) / 2,
      sill: ground(16.7, 1.9) + 0.03,
      w: porch.r - porch.l - 0.34,
      h: 2.25,
      fill: () => {},
    },
    arch(19.05, 0.98, 2.3, 0.14, { glass: 0.18, cols: 2, rows: 5 }),
    arch(24.8, 3.1, 2.45, 0.26, { leaves: 4, glass: 0.42, cols: 3, rows: 3 }),
  ]
  walling(k, box(0, base, w, eaves), gault, lights)
  const g = ground(24.8)
  k.box(24.8, g - 0.02, 0.24, 3.3, 0.14, 0.5, 'brick:#a5806a')
  // The black board with notched ends and raised gilt letters.
  k.box(24.8, 3.6, 0.05, 5.9, 0.56, 0.08, black)
  k.box(24.8, 3.6, 0.05, 5.62, 0.84, 0.08, black)
  k.sign(24.8, 3.58, 0.096, 5.45, 0.74, 'THE TRAM DEPOT', 'transparent', gold, 0, {
    ...letters,
    weight: 500,
    height: 0.7,
    tracking: 0.055,
    raised: true,
    pixelsPerMetre: 340,
  })
  lamp(k, 22.75, g + 2.35)
  lamp(k, 29.5, g + 2.25)
  k.box(21.2, g + 1.65, 0.03, 0.95, 1.2, 0.05, '#7b6a55')
  k.box(21.2, g + 1.65, 0.058, 0.85, 1.1, 0.012, '#d1b48f')
  k.box(1.5, ground(1.5) + 1.95, 0.03, 0.86, 1.55, 0.06, '#8a6a3c')
  k.box(1.5, ground(1.5) + 1.95, 0.062, 0.76, 1.45, 0.012, '#1c1d1d')
  k.box(27.35, g + 1.95, 0.02, 0.38, 0.42, 0.05, '#dcdad0')
  k.box(27.35, g + 1.95, 0.05, 0.28, 0.32, 0.014, '#4a4b48')
  k.box(27.7, g + 0.42, 0.13, 0.36, 0.62, 0.26, '#1d1e1f')
  k.box(32.3, g + 1.35, 0.02, 0.4, 0.38, 0.03, '#c9807e')
  for (const [x, from] of [
    [0.32, 0],
    [18.1, 0],
    [29.05, 0],
    [35.7, 0],
  ])
    downpipe(k, x, ground(x) + from, 4.2, iron, 0.09)
  k.rod(27.9, g + 2.35, 0.08, 29.05, g + 1.95, 0.08, 0.05, iron, 6)
  sign(k, 0.62)
  const level = (s: number, out: number) => ground(s, out)
  veranda(k, level)
  entrance(k, ground(16.7, 1.9))
  // Baskets of flowers from the front beam.
  for (const s of [4.15, 7.25, 10.35, 13.45]) {
    k.rod(s, 3.05, verandaOut, s, 2.62, verandaOut, 0.008, iron, 4)
    k.ball(s, 2.48, verandaOut, 0.24, 0.16, 0.24, 'foliage:#6d8a4c')
    for (const [u, y, q] of [
      [0.17, 2.55, 0.12],
      [-0.16, 2.44, -0.1],
      [0.03, 2.36, 0.19],
    ])
      k.ball(s + u, y, verandaOut + q, 0.09, 0.08, 0.09, u > 0.1 ? '#b8485c' : '#d8a5ac')
  }
}

/** Long back to the car park: brick piers with blind arches between some of them. */
function back(k: Kit, w: number, base: number) {
  const bays = 9,
    each = w / bays
  const blind = (i: number, wide = 1.3): Light => ({
    x: (i + 0.5) * each,
    sill: 1.35,
    w: wide,
    h: 1.75,
    arch: 0.22,
    head: gault,
    deep: 0.07,
    fill: (kit, o) =>
      kit.at(0, 0, -0.07, 0, () => walling(kit, box(o.x - wide / 2, 1.35, o.x + wide / 2, 3.1), gaultDark)),
  })
  const board: Light = {
    x: 6.5 * each,
    sill: 1.1,
    w: 1.15,
    h: 2.15,
    arch: 0.5,
    head: gault,
    deep: 0.08,
    cols: 1,
    rows: 1,
    rim: 0.12,
    paint: 'enamel:#2f4a3c',
    glass: '#23282a',
  }
  walling(k, box(0, base, w, eaves), gault, [blind(1), blind(2), blind(4), blind(5), board, blind(7)])
  for (let i = 0; i <= bays; i++) {
    const x = Math.min(w - 0.24, Math.max(0.24, i * each))
    block(k, x, (base + 3.95) / 2, 0.06, 0.47, 3.95 - base, 0.14, gault)
    block(k, x, 3.97, 0.03, 0.47, 0.1, 0.07, gault)
  }
  for (const x of [4.6, 20.1, 32.2]) downpipe(k, x, base + 0.15, 4.2, iron, 0.09)
}

function roof(k: Kit, ring: Vec2[]) {
  const f = depot,
    edge = offset(ring, () => over).map(f.local),
    low = slope(-over),
    { l, r, near, far } = lantern,
    top = slope(near)
  const o = edge.map(([s, d]): Point => [s, d, low]),
    [c0, c1, c2, c3]: Point[] = [
      [l, near, top],
      [r, near, top],
      [r, far, top],
      [l, far, top],
    ]
  const w = well
  slopes(
    k,
    f,
    [
      [o[0], roofAt(w.l, -over), roofAt(w.l, near), c0],
      [roofAt(w.r, -over), o[1], c1, roofAt(w.r, near)],
      [roofAt(w.l, -over), roofAt(w.r, -over), roofAt(w.r, w.near), roofAt(w.l, w.near)],
      [roofAt(w.l, w.far), roofAt(w.r, w.far), roofAt(w.r, near), roofAt(w.l, near)],
      [o[3], o[0], c0, c3],
      [o[1], o[2], c2, c1],
      [o[2], o[3], c3, c2],
    ],
    slate
  )
  // Lead floor of the well.
  slopes(
    k,
    f,
    [
      [
        [w.l, w.near, slope(w.near)],
        [w.r, w.near, slope(w.near)],
        [w.r, w.far, slope(w.near)],
        [w.l, w.far, slope(w.near)],
      ],
    ],
    lead
  )
  for (const [a, b] of [
    [o[0], c0],
    [o[1], c1],
    [o[2], c2],
    [o[3], c3],
  ])
    crest(k, f, a, b)
}

/** Everything that stands on the roof, in the frame of the yard front: +X along it and -Z into the building. */
function lanterns(k: Kit) {
  const { l, r, near, far } = lantern,
    x = (l + r) / 2,
    long = r - l,
    z = -(near + far) / 2,
    deep = far - near,
    foot = slope(near),
    [low, high] = [foot + 0.2, foot + 0.72]
  // Lead apron, black sill, glass and head.
  k.box(x, foot - 0.02, z, long + 0.26, 0.09, deep + 0.26, lead)
  k.box(x, foot + 0.09, z, long, 0.24, deep, black)
  k.box(x, (low + high) / 2, z, long - 0.06, high - low, deep - 0.06, 'glass:#93a1a8')
  k.box(x, high + 0.08, z, long, 0.18, deep, black)
  const bays = 25,
    each = long / bays,
    y = (low + high) / 2,
    h = high - low
  for (let i = 1; i < bays; i++) k.box(l + i * each, y, z, 0.1, h, deep, black)
  for (const u of [l + 0.05, r - 0.05])
    for (const s of sides) k.box(u, y, z + s * (deep / 2 - 0.05), 0.1, h, 0.1, black)
  for (let i = 0; i < bays; i++) {
    const c = l + (i + 0.5) * each
    // A few bays have black louvres, as in the photographs.
    if ([2, 9, 17, 22].includes(i)) k.box(c, y, z, each - 0.1, h, deep - 0.02, 'matte:#2a2b2b')
    else for (const t of [-0.25, 0, 0.25]) k.box(c + t * (each - 0.1), y, z, 0.026, h, deep - 0.03, black)
  }
  for (const t of [-0.3, -0.1, 0.1, 0.3]) k.box(x, y, z + t * (deep - 0.06), long - 0.02, h, 0.035, black)
  // Its own small slate roof.
  const eave = high + 0.17,
    out = 0.32,
    half = deep / 2 + out
  k.box(x, eave - 0.03, z, long + 2 * out - 0.04, 0.06, 2 * half - 0.04, black)
}

/** A roof light or a black flue on the front slope, D metres from the wall. */
function rooflight(k: Kit, s: number, d: number, w = 0.78, h = 1) {
  const t = Math.atan(fall)
  k.box(s, slope(d) + 0.05, -d, w, 0.1, h, lead, t)
  k.box(s, slope(d) + 0.105, -d, w - 0.14, 0.02, h - 0.16, 'glass:#a9b6bb', t)
}

const model: BuildingDetail = {
  id: 'w148827006',
  name: 'The Tram Depot',
  view: [1044.8, -48.9, 1041.6, -57.3, 3.4],
  wall: scanOf(gault),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = depot
    eachWall(k, site, p, (w, i, base, ground) => {
      if (i === 0) {
        yardFront(k, w, base, ground)
        const room = p.map((point): Vec2 => {
          const [x, depth] = f.local(point)
          return [x, -depth]
        })
        const floor = ground(16.7, 1.9) + 0.03
        lid(k, room, floor, '#936c4c')
        lid(k, room, 3.965, '#d9c9ac')
        k.at(0, floor, 0, 0, () => tramBar(k, 3.965 - floor))
        // The dark window at the back of the well, its cheeks and floor.
        const { l, r, near, far } = well,
          [y0, y1] = [slope(near), slope(far)],
          c = (l + r) / 2
        k.at(0, 0, -far, 0, () => {
          plate(k, box(l, y0, r, y1), [], black, 0)
          for (let n = 0; n < 4; n++) {
            const u = l + 0.42 + n * 0.72
            k.box(u, (y0 + y1) / 2 + 0.02, 0.02, 0.6, y1 - y0 - 0.26, 0.02, darkGlass)
            for (const t of [-0.1, 0.1])
              k.box(u + t, (y0 + y1) / 2 + 0.02, 0.035, 0.022, y1 - y0 - 0.26, 0.02, black)
          }
        })
        for (const x of [l, r]) {
          k.tri([x, y0, -near], [x, y0, -far], [x, y1, -far], 'matte:#3a3b3c')
          k.box(
            x,
            (y0 + y1) / 2 + 0.02,
            -(near + far) / 2,
            0.13,
            0.1,
            Math.hypot(far - near, y1 - y0) + 0.1,
            '#c9cbc8',
            Math.atan(fall)
          )
        }
        k.box(c, y0 + 0.02, -near + 0.02, r - l + 0.13, 0.1, 0.13, '#c9cbc8', Math.atan(fall))
        k.box(c, y1 + 0.03, -far, r - l + 0.13, 0.1, 0.13, '#c9cbc8', Math.atan(fall))
        for (const [s, d] of [
          [5.1, 2.7],
          [6.4, 2.7],
          [11.9, 2.5],
          [15, 2.4],
          [19.5, 2.4],
          [23.6, 2.4],
          [31, 1.9],
          [33.3, 1.5],
        ])
          rooflight(k, s, d)
        for (const [s, d] of [
          [13.4, 2],
          [21.2, 2],
        ]) {
          k.cyl(s, slope(d) + 0.4, -d, 0.075, 0.075, 0.95, iron, 10)
          k.cyl(s, slope(d) + 0.82, -d, 0.12, 0.09, 0.16, iron, 10)
          k.cyl(s, slope(d) + 0.04, -d, 0.16, 0.22, 0.12, lead, 10)
        }
        lanterns(k)
      } else if (i === 1) {
        walling(k, box(0, base, w, eaves), gault, [
          {
            x: 2.6,
            sill: 1.3,
            glass: kiteGlass,
            w: 1.3,
            h: 1.6,
            arch: 0.18,
            cols: 4,
            rows: 3,
            paint: black,
            head: gault,
            ledge: 'brick:#8a8b90',
          },
          {
            x: 6.2,
            sill: 1.3,
            glass: kiteGlass,
            w: 1.3,
            h: 1.6,
            arch: 0.18,
            cols: 4,
            rows: 3,
            paint: black,
            head: gault,
            ledge: 'brick:#8a8b90',
          },
        ])
      } else if (i === 2) back(k, w, base)
      else streetEnd(k, w, base, ground)
      gutter(k, w, slope(-over) + 0.05, over)
    })
    roof(k, p)
    // The small roof of the clerestory.
    const { l, r, near, far } = lantern,
      out = 0.32,
      half = (far - near) / 2 + out,
      y = slope(near) + 0.89,
      c = (near + far) / 2
    const q: Point[] = [
        [l - out, near - out, y],
        [r + out, near - out, y],
        [r + out, far + out, y],
        [l - out, far + out, y],
      ],
      a: Point = [l - out + half, c, y + 0.5],
      b: Point = [r + out - half, c, y + 0.5]
    slopes(
      k,
      f,
      [
        [q[0], q[1], b, a],
        [q[1], q[2], b],
        [q[2], q[3], a, b],
        [q[3], q[0], a],
      ],
      slate
    )
    crest(k, f, a, b, 'matte:#6b5a50', 0.1)
    for (const [m, n] of [
      [q[0], a],
      [q[3], a],
      [q[1], b],
      [q[2], b],
    ])
      crest(k, f, m, n, 'matte:#6b5a50', 0.07)
    // Roof lights over the back, seen from the car park.
    along(k, p[2], p[3], () => {
      for (const s of [7, 10.5, 14, 17.5, 21, 24.5, 28]) rooflight(k, s, 2.1)
    })
    return true
  },
}
export default model
