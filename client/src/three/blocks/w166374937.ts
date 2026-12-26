import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, coat, crest, dim, flat, on, panel, slope, wall, white, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { apron, casement, chimney, climb, dark, eavesOn, lead, onFront, pitched, shopfront, spikes } from '../regional/mitchamsParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import { avenueShops } from '../regional/mitchamsPlan'
import type { BuildingDetail } from './types'

// Shops at 9 to 15 Victoria Avenue. Number 9 is a tall yellow house with a
// carved white board in its north gable. Two painted storeys follow, and the
// butcher's corner with its blue tiles turns into Trafalgar Street.
// Oxyman, 30 May 2008: https://www.geograph.org.uk/photo/823322
// Martin Tester, 28 July 2022: https://www.geograph.org.uk/photo/7239997 and
// https://www.geograph.org.uk/photo/7240008
// Richard Humphrey, 30 September 2016: https://www.geograph.org.uk/photo/5137790
// 29 October 2009: https://www.geograph.org.uk/photo/1559898
// Trafalgar Street, 15 July 2015: https://www.geograph.org.uk/photo/4577980
const gault = coat('gault:#c4aa70'),
  stock = coat('gault:#9c8a68'),
  cement = coat('render:#94836a'),
  slate = coat('slate:#62656c'),
  limewash = coat('painted:#dcd8cd'),
  cream = coat('painted:#cfc4b2')
const stone = '#c5b79b',
  tile = '#262d50',
  tileLight = '#3d4672',
  maroon = '#4c1d22',
  brown = '#2f2521'
const tall: Look = { brick: gault, red: gault, stone, frame: brown }
const end = 10.5,
  { south } = avenueShops,
  eaves = 5.3,
  ridge = 7.55,
  at = 4.7
const hole = (x: number, w: number, low: number, top: number): Light => ({ x, w, low, top, panes: 'open', head: 'none' })
/** The south wall follows Trafalgar Street: a point on it, by its distance from the corner. */
const street = (v: number): Vec2 => [south - (2.08 * v) / 23.08, v]

/** Glazed bricks, laid as a flat face with a few pale courses. */
function tiles(k: Kit, l: number, r: number, low: number, top: number, z: number, deep = 0.12) {
  k.box((l + r) / 2, (low + top) / 2, z - deep / 2, r - l, top - low, deep, tile)
  const rows = Math.round((top - low) / 0.16)
  for (let i = 1; i < rows; i++) k.box((l + r) / 2, low + (i * (top - low)) / rows, z + 0.001, r - l, 0.012, 0.006, tileLight)
  const n = Math.round((r - l) / 0.16)
  for (let i = 1; i < n; i++) k.box(l + (i * (r - l)) / n, (low + top) / 2, z + 0.001, 0.012, top - low, 0.006, tileLight)
}

/** Carved board which fills the north gable of number 9. */
function carved(k: Kit, w: number, y: number, top: number) {
  const m = w / 2,
    white = '#e6decb'
  k.tri([0.1, y, 0.02], [w - 0.1, y, 0.02], [m, top - 0.1, 0.02], '#a79e8b')
  const turn = Math.atan2(top - y, m),
    l = Math.hypot(top - y, m)
  for (const s of [-1, 1]) k.box(m + (s * m) / 2, (y + top) / 2 + 0.02, 0.09, l + 0.35, 0.24, 0.07, white, 0, 0, -s * turn)
  k.box(m, y - 0.02, 0.07, w - 0.1, 0.12, 0.07, white)
  const n = 18
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, y - 0.11, 0.06, (w / n) * 0.62, 0.16, 0.05, white, 0, 0, Math.PI / 4)
  // Stem with leaves, then two scrolls each side.
  const line = (points: Vec2[], r = 0.035) => {
    for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], 0.05, ...points[i], 0.05, r, white, 5)
  }
  line([[m, y], [m, top - 0.35]], 0.045)
  for (const s of [-1, 1]) {
    line([[m, y + 1.2], [m + s * 0.17, y + 1.42], [m + s * 0.1, y + 1.62]])
    line([[m, y + 0.95], [m + s * 0.28, y + 1.12]])
    for (const [x, h, r, from] of [
      [0.62, 0.62, 0.34, 2.6],
      [1.5, 0.36, 0.24, 2.2],
    ]) {
      const scroll: Vec2[] = Array.from({ length: 11 }, (_, i) => {
        const a = from - i * 0.62,
          q = r * (1 - i * 0.07)
        return [m + s * (x - q * Math.cos(a)), y + h + q * Math.sin(a)]
      })
      line(scroll)
      line([[m + s * (x - r * 1.5), y + 0.04], scroll[0]])
      k.ball(m + s * x, y + h, 0.05, 0.075, 0.075, 0.04, white)
    }
    line([[m + s * 1.9, y + 0.1], [m + s * 2.2, y + 0.24], [m + s * 2.45, y + 0.1]])
  }
}

function nine(k: Kit) {
  const top = 7.85,
    peak = 9.95,
    deep = 5.6
  // Number 9 keeps its old front. The windows of the first floor sit at uneven heights.
  wall(k, [0, 0], [end, 0], top, tall, {
    base: 2.9,
    lights: [
      ...[1.65, 4, 6.3, 8.6].map((x): Light => ({ x, w: 0.92, low: 6.05, top: 7.45, panes: [1, 1], head: 'none' })),
      { x: 2.55, w: 0.95, low: 3.98, top: 5.05, panes: [1, 1], head: 'none' },
      { x: 5.8, w: 0.95, low: 3.12, top: 4.65, panes: 'open', head: 'none' },
      { x: 8.45, w: 0.95, low: 3.12, top: 5.08, panes: 'open', head: 'none' },
    ],
    more: (w) => {
      for (const [x, head] of [
        [5.8, 4.65],
        [8.45, 5.08],
      ]) {
        leaves(k, x, 3.14, 0.95, head - 3.18, -0.06, 2, brown, [
          [0.12, 0.5, false],
          [0.6, head - 3.3, true],
        ])
        spikes(k, [x - 0.55, -0.12], [x + 0.55, -0.12], 3.12, 0.62, '#1f2022')
      }
      for (const [x, y] of [
        [2.55, 5.05],
        [5.8, 4.65],
        [8.45, 5.08],
      ]) {
        k.box(x, y + 0.13, 0.015, 1.35, 0.26, 0.06, stone)
        k.box(x, y + 0.22, 0.05, 0.14, 0.18, 0.05, dim(stone, 0.9))
      }
      for (const x of [1.65, 4, 6.3, 8.6]) k.box(x, 6.01, 0.03, 1.08, 0.09, 0.12, stone)
      // Stone frieze over the windows, corbels under the gutter and a block at each end.
      k.box(w / 2, 7.53, 0.02, w, 0.14, 0.09, stone)
      k.box(w / 2, 7.79, 0.06, w, 0.12, 0.17, stone)
      const n = 24
      for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, 7.66, 0.045, 0.13, 0.14, 0.12, dim(stone, i % 2 ? 0.95 : 0.88))
      for (const x of [0.24, w - 0.24]) {
        k.box(x, 6.6, 0.04, 0.42, 1.9, 0.09, gault.tint)
        k.box(x, 7.5, 0.09, 0.5, 0.42, 0.2, stone)
        for (let i = 0; i < 3; i++) k.box(x, 7.24 - i * 0.12, 0.075 - i * 0.018, 0.44 - i * 0.08, 0.1, 0.16 - i * 0.03, stone)
      }
      downpipe(k, 0.06, 7.6, 3.75, dark, 0.13)
    },
  })
  const gable: Vec2[] = [
    [0, top],
    [deep / 2, peak],
    [deep, top],
  ]
  wall(k, [-0.02, deep], [0, 0], gable, tall, {
    base: -0.3,
    lights: [{ x: deep - 2.35, w: 0.85, low: 3.98, top: 5.05, panes: [1, 1], head: 'none' }],
    more: (w) => {
      k.box(deep - 2.35, 5.18, 0.015, 1.25, 0.26, 0.06, stone)
      carved(k, w, top - 0.02, peak + 0.02)
    },
  })
  wall(k, [end, 0], [end, deep], gable, { ...tall, brick: cement }, { base: 4.5 })
  wall(k, [end, deep], [0, deep], top, tall, {
    base: 4.6,
    lights: [{ x: 9.1, w: 0.9, low: 6, top: 7.3, panes: [1, 1] }],
  })
  pitched(k, [[-0.14, -0.22], [end + 0.05, -0.22], [end + 0.05, deep + 0.2], [-0.14, deep + 0.2]], [climb([0, 0], [1, 0], top, 0.75), climb([1, deep], [0, deep], top, 0.75)], slate)
  eavesOn(k, [0, 0], [end, 0], top - 0.12, 0.2)
  crest(k, [-0.1, peak + 0.03, -deep / 2], [end, peak + 0.03, -deep / 2], '#94503b')
  // Later rooms behind, painted white toward the terrace on the lower roof.
  const wing: [Vec2, Vec2, Vec2] = [
    [2.9, 6.88],
    [9.6, 8.36],
    [9.6, deep - 1.2],
  ]
  const slant = (v: number) => 9.35 - (v - 4.4) * 0.3
  const pale: Look = { ...tall, brick: limewash, frame: white }
  wall(k, wing[0], [2.9, 4.4], [[0, slant(6.88)], [2.48, slant(4.4)]], pale, { base: 4.6 })
  wall(k, wing[1], wing[0], [[0, slant(8.36)], [Math.hypot(6.7, 1.48), slant(6.88)]], { ...tall, brick: stock }, {
    base: -0.2,
    lights: [
      { x: 1.8, w: 1.1, low: 6.2, top: 7.4, panes: [1, 1] },
      { x: 4.8, w: 1.1, low: 3.7, top: 4.9, panes: [1, 1] },
      hole(1.7, 1, 0.05, 2.15),
    ],
    more: () => leaves(k, 1.7, 0.05, 1, 2.1, -0.05, 1, '#4c5256', [[0.2, 1.9, false]]),
  })
  wall(k, wing[2], wing[1], [[0, slant(4.4)], [3.96, slant(8.36)]], { ...tall, brick: stock }, { base: -0.2 })
  slope(
    k,
    [
      [2.8, slant(4.4), -4.4],
      [9.7, slant(4.4), -4.4],
      [9.7, slant(8.5), -8.5],
      [2.8, slant(7), -7],
    ],
    flat('#5b5f63')
  )
  // Flat roof with a railing over the north end.
  const yard: Vec2[] = [
    [-0.85, 6.09],
    [2.9, 6.88],
    [2.9, deep],
    [-0.79, deep],
  ]
  wall(k, yard[1], yard[0], 4.9, tall, { base: -0.2 })
  wall(k, yard[0], [-0.79, deep], 4.9, tall, { base: -0.2 })
  slope(k, yard.map(([u, v]): Point => [u, 4.88, -v]), flat('#7a7873'))
  spikes(k, [2.8, 6.8], [-0.8, 6.02], 4.9, 0.85, '#2c2e30')
  chimney(k, { u: [9.7, 10.45], v: [3.55, 5.15], foot: 7, top: 10.25, brick: coat('gault:#a99464'), pots: 4, tint: ['#c9a466', '#d0ad72'], high: 0.42 })
}

/** Ground floor of number 9: the end of the showroom next door, then the old double front. */
function shops(k: Kit) {
  shopfront(k, {
    at: [0, 4.55],
    head: 2.95,
    board: 0.72,
    paint: '#e4e4e0',
    fascia: '#2b3638',
    cornice: '#22292b',
    stall: 0.22,
    lights: 2,
    transom: 2.42,
    pier: 0.24,
    seed: 2,
  })
  const grey = '#3f4347'
  for (const [l, r, seed] of [
    [4.62, 7.4, 1],
    [7.4, 10.42, 4],
  ])
    shopfront(k, {
      at: [l, r],
      head: 2.6,
      board: 0.42,
      paint: grey,
      fascia: '#55585b',
      cornice: grey,
      stall: 0.55,
      lights: 2,
      transom: 2.1,
      small: 2,
      door: { at: l + 0.75, tint: '#33363a', deep: 0.6 },
      seed,
    })
  // Consoles at the ends of the cornice.
  for (const x of [4.72, 10.32]) {
    k.box(x, 2.85, 0.13, 0.24, 0.62, 0.3, grey)
    k.box(x, 2.52, 0.09, 0.2, 0.16, 0.2, grey)
    k.box(x, 3.19, 0.15, 0.3, 0.09, 0.36, grey)
  }
  shopfront(k, {
    at: [10.55, 15.6],
    head: 2.62,
    board: 0.55,
    paint: '#2a2625',
    stall: 0.62,
    riser: 'tile:#7d3b2e',
    lights: 3,
    door: { at: 11.35, tint: '#5e2520', deep: 0.4 },
    blind: ['#212224', 0.55],
    seed: 5,
  })
  shopfront(k, {
    at: [15.7, 20.6],
    head: 2.62,
    board: 0.62,
    paint: '#e6e7e6',
    fascia: '#c9cccd',
    stall: 0.16,
    lights: 4,
    transom: 2.12,
    door: { at: 16.35, tint: '#e6e7e6', deep: 0.3 },
    room: '#a7b0b0',
    seed: 0,
  })
}

/** Number 15. The door stands on the cut corner under the overhanging floor. */
function corner(k: Kit) {
  const head = 2.72,
    top = 3.27,
    lit = '#7c7364'
  const window = (l: number, r: number, seed: number) => {
    shopfront(k, { at: [l, r], head, board: top - head, paint: maroon, fascia: '#bda983', cornice: maroon, stall: 0.62, lights: 1, transom: 2.05, small: 5, pier: 0.05, room: lit, seed })
    tiles(k, l, r, -0.2, 0.6, 0.075)
  }
  window(21.15, 24.35, 6)
  tiles(k, 20.72, 21.17, -0.2, head, 0.08, 0.3)
  tiles(k, 24.33, 25.1, -0.2, head, 0.08, 0.3)
  // The fascia runs on to the corner and round it.
  for (const [l, r] of [
    [20.72, 21.15],
    [24.35, south + 0.12],
  ]) {
    k.box((l + r) / 2, (head + top) / 2, 0.03, r - l, top - head, 0.16, r > 25 ? '#bda983' : maroon)
    k.box((l + r) / 2, head + 0.03, 0.075, r - l, 0.05, 0.13, maroon)
    k.box((l + r) / 2, top + 0.05, 0.075, r - l + 0.02, 0.11, 0.26, maroon)
  }
  const [a, b] = [street(0), street(3.75)]
  on(k, a, b, (l) => {
    window(1.65, 3.35, 3)
    tiles(k, 1.02, 1.67, -0.2, head, 0.08, 0.3)
    tiles(k, 3.33, l, -0.2, head, 0.08, 0.2)
    for (const [p, q] of [
      [-0.04, 1.65],
      [3.35, l],
    ]) {
      k.box((p + q) / 2, (head + top) / 2, 0.03, q - p, top - head, 0.16, p < 1 ? '#bda983' : maroon)
      k.box((p + q) / 2, head + 0.03, 0.075, q - p, 0.05, 0.13, maroon)
      k.box((p + q) / 2, top + 0.05, 0.075, q - p + 0.05, 0.11, 0.26, maroon)
    }
    // The blue board above, left without words.
    k.box(0.95, 4, 0.03, 1.6, 1.2, 0.05, '#285f8f')
    k.box(0.95, 4, 0.058, 1.5, 1.1, 0.006, '#2b6697')
  })
  // Diagonal: the door between two slim jambs, its step and the ceiling.
  on(k, ...avenueShops.door, (l) => {
    k.box(l / 2, (head + 2.2) / 2, -0.32, l, head - 2.2, 0.02, 'glass:#4a565c')
    k.box(l / 2, 2.18, -0.3, l, 0.09, 0.08, maroon)
    leaves(k, l / 2, 0.04, l - 0.2, 2.1, -0.32, 2, maroon, [[0.35, 2, true]])
    for (const x of [0.06, l - 0.06]) k.box(x, head / 2, -0.24, 0.12, head, 0.2, maroon)
    k.box(l / 2, -0.04, -0.12, l, 0.12, 0.5, '#8f8a80')
  })
  slope(k, [[24.9, head + 0.01, 0.05], [south + 0.05, head + 0.01, 0.05], [south + 0.05, head + 0.01, -1.2], [24.9, head + 0.01, -1.2]], flat('#cfc8b6'))
  k.box(25.6, head - 0.02, -0.55, 1.2, 0.03, 1.15, '#cfc8b6')
}

function range(k: Kit) {
  // Painted brick above the shops, with a black pipe at the change of colour.
  const plain: Look = { brick: limewash, red: limewash, stone: '#d6d2c8', frame: '#e9e7e0' }
  const windows = (xs: number[], sill: number, top: number, french: boolean) => ({
    base: 2.9,
    lights: xs.map((x) => hole(x, 0.95, sill, top)),
    more: () => {
      for (const x of xs) {
        casement(k, x, sill, 0.95, top, { lights: 1, z: -0.1, vents: [0], vent: french ? 0.2 : 0.34 })
        k.box(x, sill - 0.045, 0.02, 1.08, 0.09, 0.12, '#d3cfc4')
        if (french) {
          spikes(k, [x - 0.52, -0.14], [x + 0.52, -0.14], sill + 0.02, 0.5, '#1f2022')
          k.box(x, sill - 0.01, 0.1, 1.08, 0.04, 0.2, '#1f2022')
        }
      }
    },
  })
  wall(k, [end, 0], [15.65, 0], eaves, plain, windows([1.35, 3.55], 3.72, 4.95, false))
  wall(k, [15.65, 0], [20.7, 0], eaves, plain, windows([1.35, 3.6], 3.55, 4.95, true))
  wall(k, [20.7, 0], [south, 0], eaves, { ...plain, brick: cream }, windows([1.25, 3.3], 3.95, 5.02, false))
  k.at(20.7, 0, 0, 0, () => downpipe(k, 0, eaves - 0.1, 3.35, '#1d1f21', 0.09))
  eavesOn(k, [end, 0], [south, 0], eaves - 0.12, 0.24)

  // South wall along Trafalgar Street, up to the flat roof at the back.
  const [a, b] = [street(0), street(13.3)]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const rise = (ridge - eaves) / at,
    flatTop = 5.8,
    meet = at + (ridge - flatTop) / rise
  const look: Look = { brick: gault, red: gault, stone: '#cfc3a6', frame: white }
  wall(k, street(3.7), b, 3, look, {
    base: -0.3,
    lights: [
      { x: 4.6, w: 0.6, low: 0.95, top: 2.1, panes: 'open', head: 'stone' },
      { x: 6.2, w: 0.85, low: 0.7, top: 2.25, panes: 'open', head: 'stone' },
    ],
    more: () => {
      casement(k, 4.6, 0.95, 0.6, 2.1, { lights: 1, frame: '#2b2a29' })
      k.box(6.2, 1.48, -0.07, 0.8, 1.5, 0.05, '#33302d')
      for (let i = 0; i < 11; i++) k.box(6.2, 0.82 + i * 0.13, -0.03, 0.74, 0.03, 0.05, '#4b4742', 0.5)
    },
  })
  wall(
    k,
    a,
    b,
    [
      [0, eaves],
      [at, ridge],
      [meet, flatTop],
      [w, flatTop],
    ],
    look,
    {
      base: 2.95,
      lights: [hole(5.2, 0.62, 4.1, 5.05), hole(8.5, 0.6, 4.25, 4.95), hole(9.9, 0.75, 4.2, 5.05), hole(11.3, 0.55, 4.35, 5.05)],
      more: () => {
        for (const [x, wide, low, top] of [
          [5.2, 0.62, 4.1, 5.05],
          [8.5, 0.6, 4.25, 4.95],
          [9.9, 0.75, 4.2, 5.05],
          [11.3, 0.55, 4.35, 5.05],
        ]) {
          casement(k, x, low, wide, top, { lights: 1 })
          k.box(x, low - 0.04, 0.02, wide + 0.12, 0.08, 0.1, '#cfc3a6')
        }
        k.box(meet + (w - meet) / 2, flatTop + 0.02, 0.02, w - meet, 0.09, 0.14, '#3a3835')
        downpipe(k, w - 0.1, flatTop, 0.02, '#8b8d8c', 0.09)
        k.box(4.35, 1.9, 0.03, 0.16, 0.24, 0.06, '#d8d6cc')
      },
    }
  )
  pitched(
    k,
    [[end - 0.02, -0.24], [south + 0.08, -0.24], [street(meet + 0.05)[0] + 0.08, meet + 0.05], [end - 0.02, meet + 0.05]],
    [climb([0, 0], [1, 0], eaves, rise), [0, -rise, ridge + rise * at]],
    slate
  )
  k.rod(end, ridge + 0.02, -at, street(at)[0] + 0.05, ridge + 0.02, -at, 0.07, '#4d5056', 6)
  chimney(k, { u: [15.3, 16.05], v: [4.1, 5.3], foot: 6.9, top: 9.05, brick: coat('gault:#8f7f5c'), pots: 3, tint: ['#8c4635', '#6f5a48'], high: 0.42 })
  for (const u of [23.3, 24.1]) k.cyl(u, ridge + 0.2, -at, 0.1, 0.12, 0.45, '#bb8f62', 8)

  // Two-storey rooms behind with a flat roof, and a wing beside the yard.
  const back: Look = { brick: stock, red: stock, stone: '#b9ab8e', frame: white }
  wall(k, b, [18.77, 13.3], flatTop, back, {
    base: -0.2,
    lights: [hole(1.9, 0.6, 4.25, 5.25), hole(4.4, 0.6, 4.25, 5.25)],
    more: () => {
      for (const x of [1.9, 4.4]) casement(k, x, 4.25, 0.6, 5.25, { lights: 1 })
      downpipe(k, 3.1, flatTop + 0.5, 3.4, '#b9bab8', 0.1)
    },
  })
  wall(k, [18.77, 13.3], [19.01, 11.75], flatTop, back)
  wall(k, [19.01, 11.75], [13.41, 11.6], flatTop, back, {
    lights: [hole(1.5, 1.1, 3.9, 5.1), hole(3.9, 1.1, 3.9, 5.1), hole(1.6, 1, 0.05, 2.15), { x: 3.9, w: 1.2, low: 1, top: 2.2, panes: [1, 1] }],
    more: () => {
      for (const x of [1.5, 3.9]) casement(k, x, 3.9, 1.1, 5.1)
      leaves(k, 1.6, 0.05, 1, 2.1, -0.05, 1, '#44505a', [[0.2, 1.9, false]])
    },
  })
  // Wing: two storeys, then a low store.
  const side = (v: number): Vec2 => [13.41 - ((v - 11.6) * 2.08) / 10.59, v],
    other = (v: number): Vec2 => [10.53 - ((v - 8.58) * 2.58) / 10.98, v]
  wall(k, [13.41, 11.6], side(16.6), flatTop, back, { lights: [hole(2.4, 1, 3.9, 5.1)], more: () => casement(k, 2.4, 3.9, 1, 5.1) })
  wall(k, side(16.6), other(16.6), flatTop, back)
  wall(k, other(16.6), [10.53, 8.58], flatTop, back)
  wall(k, [10.53, 8.58], [10.5, meet - 0.4], [[0, flatTop], [0.8, 6.3]], back)
  // The strip up to the rooms behind number 9.
  wall(k, [10.53, 8.58], [9.6, 8.36], flatTop, back)
  slope(k, [[9.6, flatTop - 0.02, -4.4], [10.53, flatTop - 0.02, -4.4], [10.53, flatTop - 0.02, -8.58], [9.6, flatTop - 0.02, -8.36]], flat('#6b6a67'))
  slope(
    k,
    [[10.5, flatTop, -meet], [...street(meet), 0], [...b, 0], [18.77, 13.3, 0], [19.01, 11.7, 0]].map((p, i): Point => (i ? [p[0], flatTop, -p[1]] : (p as Point))),
    flat('#6b6a67')
  )
  slope(k, [[10.5, flatTop, -meet], [19.01, flatTop, -11.7], [13.41, flatTop, -11.6], [...side(16.6), 0], [...other(16.6), 0], [10.53, 8.58, 0]].map((p, i): Point => (i > 2 ? [p[0], flatTop, -p[1]] : (p as Point))), flat('#6b6a67'))
  const store = [side(16.6), [11.33, 22.19] as Vec2, [7.95, 19.56] as Vec2, other(16.6)]
  wall(k, store[0], store[1], 3.4, back, { lights: [hole(3.2, 0.95, 0.05, 2.1)], more: () => leaves(k, 3.2, 0.05, 0.95, 2.05, -0.05, 1, '#4b5a4c', [[0.2, 1.8, false]]) })
  wall(k, store[1], store[2], 3.4, back)
  wall(k, store[2], store[3], 3.4, back)
  slope(k, store.map(([u, v]): Point => [u, 3.38, -v]), flat('#74726c'))
}

/** Lean-to and garage along Trafalgar Street. */
function yard(k: Kit) {
  const look: Look = { brick: coat('gault:#b29c6e'), red: coat('gault:#b29c6e'), stone: '#b7aa8c', frame: '#2c2b2a' }
  const [a, b, c] = [street(13.3), street(19.6), street(23.08)]
  const inner = (v: number): Vec2 => [19.01 - ((v - 11.75) * 1.58) / 10.28, v]
  wall(k, a, b, 2.75, look, {
    base: -0.3,
    lights: [hole(1.25, 0.95, 0.03, 2.05), hole(3.1, 1.25, 1.55, 2.25), hole(4.9, 1.25, 1.55, 2.25)],
    more: (w) => {
      leaves(k, 1.25, 0.04, 0.95, 2, -0.05, 1, '#2c3f78', [[0.15, 0.95, false], [1.05, 1.9, false]])
      for (const x of [3.1, 4.9]) {
        casement(k, x, 1.55, 1.25, 2.25, { lights: 2, frame: '#2c2b2a' })
        k.box(x, 1.51, 0.02, 1.4, 0.08, 0.1, '#a99c7f')
      }
      k.box(w / 2, 2.76, 0.12, w, 0.12, 0.12, dark)
    },
  })
  slope(k, [[a[0] + 0.12, 2.72, -a[1]], [b[0] + 0.12, 2.72, -b[1]], [inner(19.6)[0], 3.95, -19.6], [inner(13.3)[0], 3.95, -13.3]], slate)
  wall(k, inner(19.6), inner(13.3), 3.95, look)
  // Garage: a gable over the wide blue door.
  const w = Math.hypot(c[0] - b[0], c[1] - b[1]),
    peak = 4.35,
    low = 3.05
  const gable: Vec2[] = [
    [0, low],
    [w / 2, peak],
    [w, low],
  ]
  wall(k, b, c, gable, look, {
    base: -0.3,
    lights: [hole(w / 2 + 0.1, 2.6, 0, 2.55)],
    more: () => {
      k.box(w / 2 + 0.1, 1.27, -0.07, 2.6, 2.55, 0.05, '#2458a0')
      for (let i = 1; i < 13; i++) k.box(w / 2 - 1.2 + i * 0.2, 1.27, -0.042, 0.018, 2.5, 0.01, '#1c4681')
      for (const x of [-1.25, 1.45]) k.box(w / 2 + x, 1.3, -0.02, 0.12, 2.6, 0.12, '#e3e4e2')
      k.box(w / 2 + 0.1, 2.58, -0.02, 2.82, 0.1, 0.125, '#e3e4e2')
      // Red tiles along the edge of the gable.
      const l = Math.hypot(w / 2, peak - low)
      for (const s of [-1, 1]) k.box(w / 2 + (s * w) / 4, (peak + low) / 2 + 0.03, -0.02, l + 0.08, 0.09, 0.2, '#8b4a39', 0, 0, -s * Math.atan2(peak - low, w / 2))
    },
  })
  const [p, q] = [inner(19.6), [17.43, 22.03] as Vec2]
  wall(k, q, p, [[0, low], [1.1, peak - 0.1], [Math.hypot(p[0] - q[0], p[1] - q[1]), low]], look)
  wall(k, c, q, low, look)
  const mid = (m: Vec2, n: Vec2): Point => [(m[0] + n[0]) / 2, peak, -(m[1] + n[1]) / 2]
  slope(k, [[b[0], low, -b[1]], mid(b, c), mid(p, q), [p[0], low, -p[1]]], slate)
  slope(k, [[c[0], low, -c[1]], mid(b, c), mid(p, q), [q[0], low, -q[1]]], slate)
  on(k, b, inner(19.6), (l) => panel(k, 0, l, 2.5, 3.95, 0, look.brick))
}

const model: BuildingDetail = {
  id: 'w166374937',
  name: '9 to 15 Victoria Avenue',
  view: [558.5, -1130, 567, -1117, 4.5],
  wall: gault.tint,
  roof: 'slate:#6a6d73',
  eaves,
  mass(k) {
    onFront(k, ...avenueShops.front, () => {
      nine(k)
      shops(k)
      corner(k)
      range(k)
      yard(k)
      apron(k, [[-0.1, 0.05], [-0.1, -1.1], [south, -0.6], [south, 0.05]])
      apron(k, [[south - 0.05, 0.1], [south + 0.4, -0.6], [south + 1.2, 0.4], [street(11)[0] + 1.2, 11], [street(23.08)[0] + 0.3, 23.08], street(23.08)])
      block(k, [21.6, 22.3], [9.3, 10.2], [5.7, 6.5], flat(lead))
    })
    return true
  },
}
export default model
