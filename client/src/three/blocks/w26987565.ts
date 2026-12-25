import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archedSash, block, coat, dim, flat, panel, quoins, sheet, sides, slope, splay, wall, white, type Coat, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { areaFront, lastFlight } from '../regional/mitchamsEdges'
import { apron, casement, chimney, dark, eavesOn, flatTop, gabledDormer, leanTop, onFront, spikes, stoneBay, type Storey } from '../regional/mitchamsParts'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The tall terrace on the north side of Chesterton Road at Mitcham's Corner:
// twelve houses in seven designs, all with a flight of steps over a basement
// area. Two red brick houses with pedimented piers stand at the west end, then
// brown, cream and white fronted ones, and four lower houses at Milton Road.
// From both ends, 28 July 2022: https://www.geograph.org.uk/photo/7240118 and
// https://www.geograph.org.uk/photo/7240110
// From the east, 13 February 2023: https://www.geograph.org.uk/photo/7405410
// The same end, 15 July 2015: https://www.geograph.org.uk/photo/4577936
// Part of the back, 15 March 2015: https://www.geograph.org.uk/photo/4444993
const face = 0.75,
  back = 8.87,
  mid = 4.95,
  floor = 1.7
const slate = coat('slate:#5f5e5e'),
  grime = coat('gault:#6f6655')
const cream = '#e3d9bf',
  stucco = '#e6e3d9',
  sandstone = '#c9a585'
const buff = ['#c9ad7d', '#bf9f6c', '#d3b98c']

type Opening = { x: number; w?: number; low: number; top: number; rise?: number; trim?: 'lintel' | 'surround' | 'arch' | 'none' }
type House = {
  at: Vec2
  brick: Coat
  red?: Coat
  stone: string
  frame?: string
  eaves: number
  ridge: number
  /** Eaves on the side of the garden. */
  rear: number
  windows: Opening[]
  door: { x: number; end?: number; tint: string; w?: number; arched?: string; surround?: string; lintel?: string }
  bay?: { x: number; half?: number; storeys: Storey[]; top: number; stone?: string; brick?: Coat; teeth?: string; slates?: boolean }
  /** Stone cornice under the gutter with this many brackets. */
  cornice?: [tint: string, brackets: number]
  /** Low wall and railing in front, or a boarded fence on the wall. */
  fence?: 'rail' | 'boards'
  more?: (k: Kit, w: number) => void
}
/** Head, sill and jambs of a window in the plane of the wall. */
function dress(k: Kit, o: Opening, h: House) {
  const { x, w = 0.95, low, top, rise = 0, trim = 'lintel' } = o
  if (rise) {
    const hole = { x, w, sill: low, head: top, rise }
    archedSash(k, hole, -0.11, h.frame ?? white, 1)
    arch(k, hole, 0.2, trim === 'arch' ? h.stone : '#9c8a66')
  }
  if (trim === 'lintel') k.box(x, top + 0.13, 0.015, w + 0.3, 0.26, 0.07, h.stone)
  if (trim === 'surround') {
    k.box(x, top + 0.1, 0.03, w + 0.4, 0.2, 0.12, h.stone)
    k.box(x, top + 0.23, 0.06, w + 0.5, 0.07, 0.2, h.stone)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.09), (low + top) / 2, 0.02, 0.18, top - low, 0.08, h.stone)
  }
}

/** Stone over the lights of a bay which gives them round heads. */
function roundHeads(k: Kit, x: number, half: number, y: number, tint: string) {
  sides(k, splay(x, half, half * 0.46, face), (l, side) => {
    const pier = side === 1 ? 0.17 : 0.136,
      r = l / 2 - pier
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++) {
        const [a, b] = [i, i + 1].map((n) => (n * Math.PI) / 12)
        const at = (t: number): Point => [l / 2 + s * r * Math.cos(t), y - 0.72 * r + 0.72 * r * Math.sin(t), -0.03]
        const top: Point = [l / 2 + s * r, y, -0.03]
        if (s > 0) k.tri(top, at(b), at(a), tint)
        else k.tri(top, at(a), at(b), tint)
      }
  })
}

/** The way up to a door: nine steps between two sloping walls. */
function steps(k: Kit, x: number, brick: Coat, stone: string, end = areaFront) {
  const run = face - end - 0.35,
    n = 9,
    w = 1.25
  for (let i = 0; i < n; i++) {
    const h = (floor * (n - i)) / n
    k.box(x, h / 2 - 0.1, 0.35 + ((i + 0.5) * run) / n, w, h + 0.2, run / n + 0.02, i % 2 ? '#a9a294' : '#a19a8c')
  }
  k.box(x, floor / 2 - 0.05, 0.16, w, floor + 0.1, 0.4, '#a59e90')
  const look: Look = { brick, red: brick, stone }
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.11)
    // Side walls of the flight, seen from both sides.
    for (const d of [-1, 1]) {
      const a: Vec2 = [u + d * 0.11, d > 0 ? -(run + 0.35) : 0],
        b: Vec2 = [u + d * 0.11, d > 0 ? 0 : -(run + 0.35)]
      const low: Vec2 = [0, 0.75],
        high: Vec2 = [0, floor + 0.5]
      wall(k, a, b, d > 0 ? [low, [run + 0.35, high[1]]] : [[0, high[1]], [run + 0.35, low[1]]], look, { base: -0.2 })
    }
    const rise = floor - 0.25,
      l = Math.hypot(run + 0.35, rise)
    k.box(u, 0.75 + rise / 2 + 0.03, (run + 0.35) / 2, 0.3, 0.07, l + 0.06, stone, Math.atan2(rise, run + 0.35))
    block(k, [u - 0.16, u + 0.16], [-(run + 0.42), -(run + 0.12)], [-0.2, 1.05], brick, flat(stone))
  }
  k.rod(x + w / 2 - 0.05, floor + 0.95, 0.1, x + w / 2 - 0.05, 0.95, run + 0.3, 0.022, '#202224', 6)
  for (const t of [0.05, 0.5, 0.95]) k.rod(x + w / 2 - 0.05, 0.1 + floor * (1 - t), 0.1 + t * run, x + w / 2 - 0.05, floor + 0.95 - t * floor, 0.1 + t * (run + 0.2), 0.016, '#202224', 5)
}

function house(k: Kit, h: House) {
  const [l, r] = h.at,
    w = r - l,
    { door, bay } = h
  const look: Look = { brick: h.brick, red: h.red ?? h.brick, stone: h.stone, frame: h.frame ?? white }
  const dw = door.w ?? 0.98,
    head = 4.02
  const lights: Light[] = h.windows.map(({ x, w = 0.95, low, top, rise }) => ({ x, w, low, top, rise, panes: rise ? 'open' : [1, 1], head: 'none' }))
  lights.push({ x: door.x, w: dw, low: floor + 0.02, top: head + (door.arched ? 0.32 : 0), rise: door.arched ? dw / 2 : 0, panes: 'open', head: 'none', deep: 0.22 })
  wall(k, [l, face], [r, face], h.eaves, look, {
    base: -0.3,
    lights,
    more: () => {
      for (const o of h.windows) dress(k, o, h)
      // Door with a light above it, set back in the wall.
      const leaf = 2.02
      leaves(k, door.x, floor + 0.04, dw - 0.06, leaf, -0.2, 1, door.tint, [
        [0.15, 0.85, false],
        [1, 1.85, false],
      ])
      k.box(door.x, floor + leaf + 0.1, -0.17, dw, 0.09, 0.1, stucco)
      k.box(door.x, (floor + leaf + 0.12 + head + 0.3) / 2, -0.21, dw, head + 0.3 - floor - leaf - 0.12, 0.02, 'glass:#45515a')
      if (door.arched) {
        const o = { x: door.x, w: dw, sill: floor, head: head + 0.32, rise: dw / 2 }
        arch(k, o, 0.24, door.arched)
        arch(k, { ...o, w: dw + 0.48, head: o.head + 0.24, rise: dw / 2 + 0.24 }, 0.09, dim(door.arched, 0.82))
        for (const s of [-1, 1]) k.box(door.x + s * (dw / 2 + 0.13), o.head - dw / 2 - 0.05, 0.03, 0.34, 0.14, 0.12, door.arched)
      }
      if (door.surround) {
        for (const s of [-1, 1]) {
          k.box(door.x + s * (dw / 2 + 0.13), (floor + head) / 2, 0.05, 0.26, head - floor, 0.18, door.surround)
          k.box(door.x + s * (dw / 2 + 0.13), head + 0.1, 0.14, 0.2, 0.26, 0.24, door.surround)
        }
        k.box(door.x, head + 0.17, 0.06, dw + 0.54, 0.34, 0.2, door.surround)
        k.box(door.x, head + 0.4, 0.14, dw + 0.8, 0.12, 0.38, door.surround)
      }
      if (door.lintel) k.box(door.x, head + 0.17, 0.02, dw + 0.45, 0.34, 0.08, door.lintel)
      k.box(door.x + dw / 2 + 0.22, floor + 1.35, 0.03, 0.12, 0.2, 0.05, '#d5d3ca')
      if (h.cornice) {
        const [tint, n] = h.cornice
        k.box(w / 2, h.eaves - 0.42, 0.04, w, 0.12, 0.13, tint)
        k.box(w / 2, h.eaves - 0.25, 0.025, w, 0.28, 0.07, dim(tint, 0.93))
        k.box(w / 2, h.eaves - 0.07, 0.13, w, 0.15, 0.36, tint)
        for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, h.eaves - 0.26, 0.11, 0.13, 0.26, 0.2, tint)
      }
      if (bay) {
        const { x, half = 1.32, storeys, top, stone = h.stone, brick = h.brick, teeth, slates } = bay
        const line = stoneBay(k, { x, half, front: half * 0.46, out: face, base: -0.3, storeys, top, brick, stone, frame: h.frame, teeth, pier: 0.17 })
        if (slates) leanTop(k, line, top, 0.62, slate)
        else flatTop(k, line, top)
        // Window of the basement in the front of the bay.
        k.box(x, 0.72, face + 0.005, 1, 1.02, 0.05, stone)
        k.at(x, 0, face + 0.03, 0, () => casement(k, 0, 0.27, 0.86, 1.17, { lights: 1, z: 0 }))
        k.box(x, 0.19, face + 0.06, 1.1, 0.08, 0.16, stone)
      }
      steps(k, door.x, coat('gault:#978665'), '#b9ae97', door.end)
      h.more?.(k, w)
    },
  })
}

const red = coat('brick:#87493a'),
  redDark = coat('brick:#763f33')
/** One of the two red houses: a tall pier with an oculus and pediment over the door. */
const redHouse = (at: Vec2, tint: string): House => ({
  at,
  brick: red,
  red: redDark,
  stone: sandstone,
  eaves: 11.2,
  ridge: 14.4,
  rear: 10.9,
  windows: [{ x: 0.95, w: 0.62, low: 5.85, top: 7.6, trim: 'lintel' }],
  door: { x: 0.95, tint, w: 0.94, arched: '#b58a6c' },
  bay: {
    x: 3.45,
    half: 1.5,
    storeys: [
      { sill: 2.3, head: 4.3 },
      { sill: 5.65, head: 7.55 },
    ],
    top: 8.15,
    brick: red,
  },
  fence: 'rail',
  more: (k, w) => {
    // White timber window over the bay.
    k.box(3.45, 9.55, 0.12, 2.5, 2.5, 0.3, '#e9e7df')
    k.at(3.45, 0, 0.28, 0, () => casement(k, 0, 8.75, 2.2, 10.55, { lights: 3, z: 0, vents: [0, 2], vent: 0.36 }))
    k.box(3.45, 8.32, 0.18, 2.6, 0.1, 0.5, '#e9e7df')
    // Stone bands across the front, and dentils below the upper one.
    for (const [y, t] of [
      [4.92, 0.12],
      [8.2, 0.16],
    ]) {
      k.box(0.98, y, 0.04, 1.95, t, 0.14, sandstone)
      k.box(w - 0.28, y, 0.04, 0.56, t, 0.14, sandstone)
    }
    for (let i = 0; i < 9; i++) k.box(0.15 + i * 0.21, 8.02, 0.03, 0.1, 0.14, 0.1, redDark.tint)
    // The pier: brick strip, round window and pediment.
    panel(k, 0.12, 1.78, 8.3, 10.25, 0.12, red)
    for (const x of [0.12, 1.78]) k.box(x, 9.28, 0.06, 0.02, 1.95, 0.12, redDark.tint)
    for (let i = 0; i < 14; i++) {
      const [a, b] = [(i * Math.PI) / 7, ((i + 1) * Math.PI) / 7]
      k.rod(0.95 + 0.27 * Math.cos(a), 9.2 + 0.27 * Math.sin(a), 0.14, 0.95 + 0.27 * Math.cos(b), 9.2 + 0.27 * Math.sin(b), 0.14, 0.05, '#e9e7df', 5)
    }
    k.cyl(0.95, 9.2, 0.125, 0.25, 0.25, 0.03, 'glass:#46525c', 16, Math.PI / 2)
    k.box(0.95, 10.3, 0.16, 1.9, 0.12, 0.32, redDark.tint)
    k.tri([0.05, 10.36, 0.14], [1.85, 10.36, 0.14], [0.95, 11.05, 0.14], red.tint)
    for (const s of [-1, 1]) k.box(0.95 + s * 0.45, 10.72, 0.16, 1.2, 0.12, 0.36, redDark.tint, 0, 0, -s * Math.atan2(0.69, 0.9))
    downpipe(k, 0.05, 11, 1.9, '#2a2c2e', 0.09)
  },
})

const gault = coat('gault:#c4ae7c'),
  brown = coat('gault:#8f7a5a'),
  sooty = coat('gault:#6d6250')
const round = (xs: number[], low: number, top: number, w = 0.8): Opening[] => xs.map((x) => ({ x, w, low, top, rise: w / 2, trim: 'arch' as const }))
const square = (xs: number[], low: number, top: number, trim: Opening['trim'], w = 0.9): Opening[] => xs.map((x) => ({ x, w, low, top, trim }))

/** The mirrored cream pair, fourth and fifth from the west. `side` is where the door stands. */
const creamHouse = (at: Vec2, side: 'l' | 'r', tint: string): House => {
  const w = at[1] - at[0],
    x = side === 'l' ? 1.05 : w - 1.05,
    far = (u: number) => (side === 'l' ? u : w - u)
  return {
    at,
    brick: gault,
    stone: cream,
    eaves: 11.05,
    ridge: 14.4,
    rear: 12.3,
    windows: [...round([x], 5.5, 7.9, 0.86), ...square([far(1.05), far(3.2), far(5.2)], 9.15, 10.35, 'surround', 0.8)],
    door: { x, tint, arched: cream },
    bay: {
      x: far(4.35),
      half: 1.62,
      storeys: [
        { sill: 2.3, head: 4.25 },
        { sill: 5.6, head: 7.55 },
      ],
      top: 8.2,
      stone: cream,
      teeth: '#d8c79b',
    },
    cornice: [cream, 11],
    fence: 'boards',
    more: (k) => {
      k.box(w / 2, 5.02, 0.03, w, 0.14, 0.1, cream)
      k.box(w / 2, 8.75, 0.03, w, 0.12, 0.1, cream)
      for (const y of [4.25, 7.55]) roundHeads(k, far(4.35), 1.62, y, cream)
    },
  }
}
/** The pair with white stucco bays and quoins, seventh and eighth from the west. */
const whiteHouse = (at: Vec2, side: 'l' | 'r', tint: string): House => {
  const w = at[1] - at[0],
    x = side === 'l' ? 0.98 : w - 0.98,
    far = (u: number) => (side === 'l' ? u : w - u)
  return {
    at,
    brick: coat('gault:#bda672'),
    stone: stucco,
    eaves: 11.05,
    ridge: 14.4,
    rear: 12.3,
    windows: [...square([x], 5.55, 7.75, 'surround', 0.9), ...square([far(0.98), far(3.1), far(5.15)], 9.05, 10.35, 'surround', 0.86)],
    door: { x, tint, surround: stucco },
    bay: {
      x: far(4.1),
      half: 1.6,
      storeys: [
        { sill: 2.25, head: 4.3 },
        { sill: 5.6, head: 7.75 },
      ],
      top: 8.45,
      stone: stucco,
      brick: flat(stucco),
      teeth: '#efece3',
    },
    cornice: [stucco, 13],
    fence: 'rail',
    more: (k) => {
      k.box(w / 2, 5, 0.03, w, 0.16, 0.12, stucco)
      k.box(w / 2, 8.7, 0.03, w, 0.14, 0.12, stucco)
      quoins(k, side === 'l' ? 0 : w, side === 'l' ? 1 : -1, 0.4, 10.5, flat(stucco))
      sheet(k, 0, w, -0.3, 1.55, 0.012, stucco)
      k.box(w / 2, 1.6, 0.04, w, 0.12, 0.14, stucco)
    },
  }
}
const low = { eaves: 10.6, ridge: 12.95, rear: 10.6 }
const yellow = coat('gault:#c2aa74')
const houses: House[] = [
  redHouse([0, 5.5], '#b07a3a'),
  redHouse([5.5, 11], '#3f8f72'),
  {
    at: [11, 17.2],
    brick: brown,
    stone: '#cfc3a8',
    eaves: 10.7,
    ridge: 13.75,
    rear: 10.6,
    windows: [...square([1.05, 3.1, 5.1], 5.6, 7.6, 'lintel', 0.86), ...square([1.05, 3.1, 5.1], 8.75, 10.15, 'lintel', 0.86)],
    door: { x: 1.05, tint: '#24272a', arched: '#a8997b' },
    bay: { x: 4.1, half: 1.5, storeys: [{ sill: 2.3, head: 4.2 }], top: 4.75, slates: true },
    fence: 'rail',
  },
  creamHouse([17.2, 24.4], 'l', '#2f3a35'),
  creamHouse([24.4, 31.2], 'r', '#1f2426'),
  {
    at: [31.2, 37.7],
    brick: gault,
    stone: cream,
    eaves: 11.05,
    ridge: 14.4,
    rear: 12.3,
    windows: [...round([5.4], 5.5, 7.8, 0.86), ...square([2, 5.1], 9.05, 10.4, 'surround', 0.95)],
    door: { x: 5.4, tint: '#2b2f33', arched: cream },
    bay: {
      x: 2,
      half: 1.6,
      storeys: [
        { sill: 2.3, head: 4.25 },
        { sill: 5.6, head: 7.6 },
      ],
      top: 8.25,
      stone: cream,
      teeth: '#d8c79b',
    },
    cornice: [cream, 0],
    fence: 'boards',
    more: (k, w) => {
      for (const y of [4.25, 7.6]) roundHeads(k, 2, 1.6, y, cream)
      k.box(w / 2, 5.02, 0.03, w, 0.14, 0.1, cream)
      downpipe(k, w - 0.08, 10.6, 0.1, '#d9cfb4', 0.1)
    },
  },
  whiteHouse([37.7, 44.1], 'l', '#23262a'),
  whiteHouse([44.1, 50.5], 'r', '#1d2023'),
  {
    at: [50.5, 53.2],
    brick: sooty,
    stone: '#d6cfbe',
    ...low,
    windows: [
      { x: 1.2, w: 0.85, low: 8.7, top: 10.05, trim: 'lintel' },
      { x: 1.2, w: 0.85, low: 5.75, top: 7.5, trim: 'lintel' },
      { x: 0.72, w: 0.72, low: 2.35, top: 4.02, trim: 'lintel' },
    ],
    door: { x: 1.9, w: 0.84, tint: '#1f2224', lintel: '#d6cfbe' },
    fence: 'rail',
  },
  {
    at: [53.2, 58.4],
    brick: coat('gault:#a8946a'),
    stone: cream,
    ...low,
    windows: [...square([0.85, 3.35], 8.7, 10.05, 'lintel', 0.86), { x: 0.85, w: 0.82, low: 5.7, top: 7.45, trim: 'lintel' }],
    door: { x: 0.95, tint: '#202427', lintel: cream },
    bay: {
      x: 3.35,
      half: 1.42,
      storeys: [
        { sill: 2.35, head: 4.2 },
        { sill: 5.7, head: 7.55 },
      ],
      top: 8.15,
      stone: '#e6dfbf',
      teeth: '#c0ab7c',
    },
    fence: 'rail',
    more: (k, w) => {
      // Flowers on the lead of the bay, as in the view of 2022.
      for (let i = 0; i < 7; i++) k.ball(2.75 + i * 0.2, 8.33, 0.4, 0.1, 0.1, 0.1, i % 2 ? '#a8455a' : '#55703c')
      downpipe(k, w - 0.06, 10.4, 0.1, '#26282a', 0.1)
    },
  },
  {
    at: [58.4, 64.7],
    brick: coat('render:#dfd9cf'),
    stone: '#e8e3da',
    ...low,
    windows: [...square([1, 3.95], 8.65, 10, 'none', 0.9), { x: 1, w: 0.86, low: 5.6, top: 7.4, trim: 'none' }],
    door: { x: 1.05, tint: '#1e2123' },
    bay: {
      x: 3.95,
      half: 1.5,
      storeys: [
        { sill: 2.3, head: 4.25 },
        { sill: 5.65, head: 7.6 },
      ],
      top: 8.3,
      stone: '#e6e0d6',
      brick: flat('#dfd9cf'),
      teeth: '#ece7de',
    },
    fence: 'rail',
    more: (k, w) => {
      for (const y of [5.02, 8.35]) k.box(w / 2, y, 0.02, w, 0.1, 0.08, '#e8e3da')
      downpipe(k, w - 0.6, 10.4, 0.1, '#1f2123', 0.1)
      k.box(w - 0.6, 7.95, 0.09, 0.2, 0.24, 0.16, '#1f2123')
    },
  },
  {
    at: [64.7, 70.9],
    brick: yellow,
    stone: stucco,
    ...low,
    windows: [...square([1.95, 4.75], 8.6, 10, 'lintel', 0.95), { x: 4.75, w: 0.95, low: 5.5, top: 7.4, trim: 'lintel' }],
    door: { x: 4.75, end: lastFlight.front, tint: '#dcdbd4', lintel: stucco },
    bay: {
      x: 1.95,
      half: 1.55,
      storeys: [
        { sill: 2.3, head: 4.25 },
        { sill: 5.7, head: 7.6 },
      ],
      top: 8.25,
      stone: stucco,
      teeth: '#b69f6b',
    },
    fence: 'rail',
    more: (k, w) => {
      downpipe(k, 3.7, 10.7, 0.1, '#c6ab84', 0.12)
      k.rod(3.7, 8.2, 0.14, w - 0.35, 8.42, 0.12, 0.05, '#c6ab84', 6)
      k.box(w / 2, 5, 0.012, w, 0.07, 0.04, '#a8915f')
      k.box(4.02, 3.1, 0.03, 0.2, 0.32, 0.06, '#d8d8d2')
    },
  },
]

function roofs(k: Kit) {
  // Runs of equal height: from, to, eaves in front, ridge, eaves at the back.
  const runs: [number, number, number, number, number][] = [
    [0, 11, 11.2, 14.4, 10.9],
    [11, 17.2, 10.7, 13.75, 10.6],
    [17.2, 50.5, 11.05, 14.4, 12.3],
    [50.5, 70.9, 10.6, 12.95, 10.6],
  ]
  runs.forEach(([l, r, front, ridge, rear], i) => {
    const slant = (ridge - front) / (mid - face),
      fall = (ridge - rear) / (back - mid),
      o = 0.24
    slope(k, [[l, front - o * slant, -face + o], [r, front - o * slant, -face + o], [r, ridge, -mid], [l, ridge, -mid]], slate)
    slope(k, [[r, rear - o * fall, -back - o], [l, rear - o * fall, -back - o], [l, ridge, -mid], [r, ridge, -mid]], slate)
    eavesOn(k, [l, face], [r, face], front - o * slant, o, i === 0 ? '#31543f' : dark, i === 2 ? cream : '#cfcabd')
    eavesOn(k, [r, back], [l, back], rear - o * fall, o)
    k.rod(l, ridge + 0.03, -mid, r, ridge + 0.03, -mid, 0.08, i === 2 ? '#7a6a5c' : '#5a5c60', 6)
  })
  // Gable ends. The one at 50.5 stands over the lower houses, hung with slates, under a red ridge.
  const gable = (u: number, [, , front, ridge, rear]: number[], look: Look, east: boolean, base: number, more?: (w: number) => void) => {
    const a: Vec2 = [u, east ? face : back],
      b: Vec2 = [u, east ? back : face]
    const peak = east ? mid - face : back - mid
    wall(k, a, b, [[0, east ? front : rear], [peak, ridge], [back - face, east ? rear : front]], look, { base, more })
  }
  const rough: Look = { brick: coat('dash:#8f8070'), red: brown, stone: '#8f8070' }
  gable(0, runs[0], rough, false, -0.4, (w) => {
    k.box(w - 0.12, 5.5, 0.03, 0.2, 11, 0.05, '#7f7162')
    k.box(4.4, 8.6, 0.02, 0.2, 0.14, 0.03, '#3b3631')
  })
  gable(11, runs[0], { brick: redDark, red: redDark, stone: sandstone }, true, 10)
  gable(17.2, runs[2], { brick: gault, red: gault, stone: cream }, false, 10)
  gable(50.5, runs[2], { brick: coat('slate:#6a6d74'), red: brown, stone: cream }, true, 9.8)
  k.rod(45, 14.46, -mid, 50.6, 14.46, -mid, 0.1, '#a8482f', 6)
  gable(70.9, runs[3], { brick: coat('gault:#ab9871'), red: yellow, stone: stucco }, true, -0.3, () => {
    // The top of the gable was built up later in browner brick.
    const at = (v: number, y: number): Point => [v - face, y, 0.012]
    k.tri(at(face + 0.4, 10.72), at(back - 0.4, 10.72), at(mid, 12.7), '#8d6b52')
    k.rod(6, 10.4, 0.12, 6, 15.4, 0.12, 0.022, '#6c6f72', 5)
    for (const y of [14.4, 15.2]) for (let i = 0; i < 5; i++) k.rod(5.55 + i * 0.2, y + 0.03 * i, 0, 5.55 + i * 0.2, y + 0.03 * i, 0.3, 0.008, '#6c6f72', 4)
    for (const y of [14.4, 15.2]) k.rod(5.4, y - 0.02, 0.12, 6.5, y + 0.16, 0.12, 0.011, '#6c6f72', 4)
  })
  // Party walls above the slates where the roof steps.
  const cap = (u: number, front: number, ridge: number, tint: string) => {
    k.rod(u, front + 0.12, -face, u, ridge + 0.14, -mid, 0.13, tint, 4)
    k.rod(u, ridge + 0.14, -mid, u, front + 0.3, -back, 0.13, tint, 4)
  }
  cap(17.2, 11.05, 14.4, '#a5946b')
  cap(50.5, 11.05, 14.4, '#9a8f7c')
  for (const u of [58.4, 64.7]) cap(u, 10.6, 12.95, '#7d725e')
  // Stacks. Red ones over the red houses, broad yellow ones, dark ones with many pots.
  const clay = '#9c4a35'
  const put = (u: number, v: Vec2, top: number, brick: Coat, pots: number, tint: string | string[], half = 0.42) =>
    chimney(k, { u: [u - half, u + half], v, foot: 11.4, top, brick, pots, tint, high: 0.52 })
  put(1.6, [6.4, 7.5], 14.9, redDark, 4, clay)
  put(5.5, [2.5, 4.1], 16.1, redDark, 5, clay)
  put(11, [2.5, 4.1], 15.9, redDark, 5, clay)
  put(17.2, [2.9, 5.4], 15.6, grime, 6, [clay, ...buff])
  put(24.4, [2.7, 5.6], 16.3, gault, 8, buff)
  put(31.2, [2.7, 5.6], 16.1, gault, 8, buff)
  put(44.1, [3, 6.4], 16.2, grime, 9, buff)
  put(58.4, [2.6, 6.2], 14.4, grime, 8, [buff[0], '#c98a5e', buff[1], buff[2]])
  put(64.7, [2.6, 6.2], 14.8, grime, 9, ['#c0714e', buff[0], buff[2]])
  k.cyl(64.7, 15.55, -3, 0.12, 0.13, 0.7, '#c0714e', 8)
  // White gabled dormer on the eighth house, with slates on its cheeks.
  const slant = (14.4 - 11.05) / (mid - face)
  gabledDormer(k, { u: 47.2, v: face + 0.35, w: 1.7, sill: 11.05 + 0.35 * slant, eaves: 13.05, ridge: 13.85, pitch: slant, cheek: '#5b5f67', cover: slate, lights: 2, board: '#ebe9e1' })
}

/** The garden side: plain brick, sashes with small panes and one tall projection. */
function rear(k: Kit) {
  const tones: [number, number, Coat, number][] = [
    [0, 11, coat('brick:#8f5a45'), 10.9],
    [11, 17.2, brown, 10.6],
    [17.2, 47.08, coat('gault:#b8a478'), 12.3],
    [52.36, 70.9, coat('gault:#a59169'), 10.6],
  ]
  for (const [l, r, brick, top] of tones) {
    const w = r - l,
      n = Math.round(w / 3.05)
    const lights: Light[] = []
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n
      for (const [low, high] of [
        [2.4, 4.1],
        [5.7, 7.4],
        [8.6, 10],
      ])
        lights.push({ x, w: 0.95, low, top: high, panes: brick === brown ? [3, 2] : [1, 1], head: 'brick' })
      if (i % 2) lights.push({ x, w: 1, low: 0.05, top: 2.05, panes: 'open', head: 'none' })
      else lights.push({ x, w: 1, low: 0.6, top: 1.8, panes: [1, 1], head: 'none' })
    }
    wall(k, [r, back], [l, back], top, { brick, red: brick, stone: '#c9bfa6' }, {
      base: -0.3,
      lights,
      more: () => {
        for (let i = 1; i < n; i += 2) leaves(k, ((i + 0.5) * w) / n, 0.05, 0.96, 1.98, -0.06, 1, ['#3f4d45', '#59626b', '#6b4a3c'][i % 3], [[0.15, 0.85, false], [1, 1.85, true]])
        for (let i = 1; i < n; i += 2) downpipe(k, (i * w) / n, top - 0.15, 0.05, '#2b2d2f', 0.09)
        if (brick === brown) sheet(k, 0, w, 2.12, 2.3, 0.014, '#dfdcd2')
      },
    })
  }
  // Projection behind the eighth and ninth houses. The survey gives its slope, no photograph shows it.
  const look: Look = { brick: coat('gault:#a59169'), red: coat('gault:#a59169'), stone: '#c9bfa6' }
  const [l, r, end] = [47.07, 52.35, 13.83]
  const h = [10.4, 7.9]
  const three = (x: number): Light[] => [
    { x, w: 0.9, low: 2.4, top: 4, panes: [1, 1], head: 'brick' },
    { x, w: 0.9, low: 5.3, top: 6.8, panes: [1, 1], head: 'brick' },
  ]
  wall(k, [r, back], [r, end], [[0, h[0]], [end - back, h[1]]], look, { base: -0.3, lights: three(2.4) })
  wall(k, [r, end], [l, end], h[1], look, { base: -0.3, lights: [...three(1.4), ...three(3.9)] })
  wall(k, [l, end], [l, back], [[0, h[1]], [end - back, h[0]]], look, { base: -0.3, lights: three(2.6) })
  slope(k, [[l - 0.12, h[0], -back], [r + 0.12, h[0], -back], [r + 0.12, h[1] - 0.05, -end - 0.15], [l - 0.12, h[1] - 0.05, -end - 0.15]], slate)
  eavesOn(k, [r, end], [l, end], h[1] - 0.08, 0.16)
  wall(k, [r, back], [l, back], 12.3, look, { base: 9.8 })
}

/** Areas in front: paving, the low wall with its railing and the boarded lengths. */
function front(k: Kit) {
  const gaps = houses.map(({ at, door }) => at[0] + door.x)
  const brickwork: Look = { brick: coat('gault:#978665'), red: brown, stone: '#b9ae97' }
  const piece = (a: number, b: number, boards: boolean) => {
    if (b - a < 0.2) return
    for (const back of [false, true]) {
      const v = back ? areaFront + 0.11 : areaFront - 0.11
      wall(k, back ? [b, v] : [a, v], back ? [a, v] : [b, v], 0.42, brickwork, { base: -0.3 })
    }
    k.box((a + b) / 2, 0.45, -areaFront, b - a + 0.04, 0.07, 0.28, brickwork.stone)
    if (!boards) return spikes(k, [a, areaFront], [b, areaFront], 0.48, 0.78)
    const n = Math.max(2, Math.round((b - a) / 0.16))
    for (let i = 0; i < n; i++) k.box(a + ((i + 0.5) * (b - a)) / n, 0.86, -areaFront, (b - a) / n - 0.015, 0.76, 0.03, i % 2 ? '#3a5548' : '#354d42')
    for (const y of [0.62, 1.1]) k.box((a + b) / 2, y, -areaFront - 0.03, b - a, 0.07, 0.04, '#26463a')
  }
  houses.forEach(({ at: [l, r], fence }, i) => {
    piece(l + (i ? 0 : 0.05), Math.min(gaps[i] - 0.95, lastFlight.from), fence === 'boards')
    if (i < 11) piece(gaps[i] + 0.95, r, fence === 'boards')
  })
  spikes(k, [0.1, areaFront], [0.1, 0.7], 0.1, 1.15)
  for (const u of [0.1, lastFlight.from + 0.05]) block(k, [u - 0.17, u + 0.17], [areaFront - 0.17, areaFront + 0.17], [-0.3, 1.35], brickwork.brick, flat(brickwork.stone))
  apron(k, [[0, face + 0.05], [0, areaFront], [70.9, areaFront], [70.9, face + 0.05]], 'flags:#a29b8d')
  apron(k, [[0, areaFront], [0, -3.9], [32, -3.2], [32, areaFront]])
  apron(k, [[32, areaFront], [32, -3.2], [44, -4], [44, areaFront]])
  apron(k, [[44, areaFront], [44, -4], [64, -4.5], [70.9, -3.6], [70.9, areaFront]])
}

const model: BuildingDetail = {
  id: 'w26987565',
  name: "Terrace at Mitcham's Corner, Chesterton Road",
  view: [614.5, -1168.4, 598.8, -1177.4, 6],
  wall: gault.tint,
  roof: 'slate:#6a6d74',
  eaves: 10.8,
  mass(k) {
    onFront(k, [536.4, -1155.9], 0.3244, () => {
      houses.forEach((h) => house(k, h))
      roofs(k)
      rear(k)
      front(k)
    })
    return true
  },
}
export default model
