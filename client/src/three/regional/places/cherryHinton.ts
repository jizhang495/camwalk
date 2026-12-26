import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { footwayBack } from '../footwayBack'
import { homePlans, toWorld } from '../homePlan'
import { closeBoards } from '../closeBoards'
import { parkedCar } from '../parking'
import { boardFence, glazed, hedge, pave, shrub, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { footWidth } from '../roadSection'
import { cars, fences, heading, hedges, panels, paths, potted, rails, stub } from './plans/cherryHinton'

// What stands between the homes of Cherry Hinton Road around Neville Road and Lichfield
// Road. The street file w436110096.ts has the homes with their front gardens.
//
// - 287 from the front, from the rear and from the end of its garden: tarmac up to the
//   front boundary, a red car beside the lean-to of 285, a red shrub in an orange pot, the
//   round window, dark doors onto a deck, new board panels on both sides, a slab path with
//   a birch beside it, and a grey garden room (letting particulars, no date, seen in December 2026)
//   https://www.rightmove.co.uk/properties/166527875
// - The council's plan of 2023 has the garden lines of 285 to 293, the plot of the house on
//   Lichfield Road, and no verge between the kerb and the front gardens of either side.
//   https://democracy.cambridge.gov.uk/documents/s63539/Rooftop%20Development%20with%20associated%20retrofit%20to%20high%20efficiency%20standards%20report.pdf#page=13
// - Trees, tall hedges, and the shrubs along the end of the northern gardens are in the
//   Environment Agency survey of 11 December 2019. Heights are up to a metre more here,
//   because bare branches read low. No source names the species except the birch.
//
// Estimates: which boundaries are boards, all of them west of 285 and on the south side,
// where the southern gardens end, and every car but the red one.
const tarmac = 'asphalt:#aaa6a0'
const weathered = ['#8b775f', '#84725c', '#7e6e5a', '#917d64']
const besideFootway = new Set(['265', '267', 'lichfield', 'way-in'])

/**
 * Back edge of the footway and the front boundary, from the east. The tarmac comes down from
 * the raised footway to the forecourts within half a metre.
 */
const strips: { back: Vec2[]; foot: Vec2[]; front: Vec2[] }[] = [
  // 295 to 317
  {
    back: [
      [2380.39, 1901.38],
      [2369.69, 1898.74],
      [2341.75, 1891.66],
      [2308.7, 1882.85],
      [2301.68, 1881.17],
    ],
    foot: [
      [2380.49, 1900.93],
      [2369.8, 1898.3],
      [2341.86, 1891.21],
      [2308.82, 1882.4],
      [2301.79, 1880.73],
    ],
    front: [
      [2380.72, 1899.86],
      [2370.07, 1897.23],
      [2342.14, 1890.15],
      [2309.08, 1881.33],
      [2302.04, 1879.66],
    ],
  },
  // 267 to 293
  {
    back: [
      [2290.4, 1878.49],
      [2234.8, 1865.24],
      [2177.51, 1850.12],
    ],
    foot: [
      [2290.5, 1878.04],
      [2234.91, 1864.8],
      [2177.62, 1849.67],
    ],
    front: [
      [2291.05, 1875.73],
      [2235.48, 1862.5],
      [2178.17, 1847.36],
    ],
  },
  // 265
  {
    back: [
      [2167.65, 1847.69],
      [2166.72, 1847.47],
      [2159.14, 1845.75],
    ],
    foot: [
      [2167.76, 1847.24],
      [2166.83, 1847.02],
      [2159.26, 1845.32],
    ],
    front: [
      [2168.34, 1844.78],
      [2167.4, 1844.58],
      [2159.88, 1843.03],
    ],
  },
  // 260 to 276, from the west. The end is cut off towards the lawn beside 276.
  {
    back: [
      [2162.92, 1859.21],
      [2169.74, 1860.76],
      [2213.53, 1872.33],
      [2215, 1872.72],
    ],
    foot: [
      [2162.82, 1859.66],
      [2169.63, 1861.21],
      [2213.43, 1872.78],
      [2214.49, 1873.05],
    ],
    front: [
      [2162.6, 1860.69],
      [2169.37, 1862.23],
      [2213.19, 1873.8],
      [2213.3, 1873.83],
    ],
  },
]

/**
 * The footways round the corner of Neville Road and of Lichfield Road, where a strip ends at one:
 * along the forecourt, then where the footway comes down to the road.
 */
const corners: { along: [Vec2, Vec2]; down: Vec2 }[] = [
  // 265
  {
    along: [
      [2168.34, 1844.78],
      [2167.65, 1847.67],
    ],
    down: [2167.3, 1849.14],
  },
  // 267
  {
    along: [
      [2177.57, 1850.06],
      [2178.21, 1847.36],
    ],
    down: [2177.22, 1851.51],
  },
  // 293
  {
    along: [
      [2290.94, 1875.73],
      [2290.26, 1878.61],
    ],
    down: [2289.92, 1880.07],
  },
  // 295
  {
    along: [
      [2301.75, 1881.31],
      [2302.14, 1879.66],
    ],
    down: [2301.4, 1882.78],
  },
]

/** Usual height of the back of a footway. It drops to the road at the corners. */
const raised = 0.066
const road = 'w436110096'
const street = ([-1, 1] as const).map((side) => footwayBack(road, side))
const wide = footWidth(region.roads.find((f) => f.id === road)!)
type Mark = { at: Vec2; t: number; y: number }

/** Height of the footway of Cherry Hinton Road at a point, which rises from the kerb to the back. */
function onFootway([x, z]: Vec2) {
  let best = { off: Infinity, y: raised }
  for (const line of street)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        [u, v] = [b.at[0] - a.at[0], b.at[1] - a.at[1]]
      const t = Math.min(1, Math.max(0, ((x - a.at[0]) * u + (z - a.at[1]) * v) / (u * u + v * v)))
      const off = Math.hypot(x - a.at[0] - t * u, z - a.at[1] - t * v)
      if (off < best.off) best = { off, y: a.y + t * (b.y - a.y) }
    }
  const lift = (best.y + 0.037) / 0.103
  return -0.037 + lift * (0.067 + 0.036 * Math.max(0, 1 - best.off / wide))
}

/** The back edge between two points with the height of the footway there, in lengths of about 5 m. */
function edge(a: Vec2, b: Vec2): Mark[] {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  const drawn = street
    .flat()
    .map(({ at: [x, z], y }) => ({
      s: (x - a[0]) * u + (z - a[1]) * v,
      r: (z - a[1]) * u - (x - a[0]) * v,
      y,
    }))
    .filter(({ r }) => Math.abs(r) < 0.3)
    .sort((p, q) => p.s - q.s)
  const level = (s: number) => {
    const i = drawn.findIndex((p) => p.s >= s)
    if (i < 1) return raised
    const [p, q] = [drawn[i - 1], drawn[i]]
    return p.y + ((q.y - p.y) * (s - p.s)) / (q.s - p.s)
  }
  const n = Math.max(1, Math.round(d / 5))
  const stops = [
    ...Array.from({ length: n + 1 }, (_, i) => (d * i) / n),
    ...drawn.map(({ s }) => s).filter((s) => s > 0.05 && s < d - 0.05),
  ].sort((p, q) => p - q)
  return stops.map((s) => ({ at: [a[0] + u * s, a[1] + v * s], t: s / d, y: level(s) }))
}

/** One strip between two lines. The first is at a height or follows the footway. */
function lay(k: Kit, a: Vec2[], up: number | 'footway', b: Vec2[], down: number) {
  terrain(k, () => {
    for (let i = 1; i < a.length; i++) {
      const marks = edge(a[i - 1], a[i])
      const high = ({ at: [x, z], y }: Mark): P3 => [x, up === 'footway' ? y : up, z]
      const low = ({ t }: Mark): P3 => [
        b[i - 1][0] + (b[i][0] - b[i - 1][0]) * t,
        down,
        b[i - 1][1] + (b[i][1] - b[i - 1][1]) * t,
      ]
      for (let j = 1; j < marks.length; j++) {
        const [p, q, r, s] = [high(marks[j - 1]), high(marks[j]), low(marks[j]), low(marks[j - 1])]
        k.tri(p, r, q, tarmac)
        k.tri(p, s, r, tarmac)
      }
    }
  })
}

const dark = '#3b3f43',
  zinc = 'zinc:#8d8378',
  deck = '#a08a6c'

/**
 * What the kit cannot give 287: the round window beside the front, dark doors at the rear
 * and in the garden room, the white window above them, the deck and the ribbed metal edge.
 * The depth of the deck is an estimate.
 */
function details287(k: Kit) {
  const { frame, site } = homePlans.get('w171775681')![0]
  const street = Math.atan2(-frame.dz, frame.dx)
  /** A wall of the house. X runs to the right for somebody who looks at it, Z towards them. */
  const wall = (u: number, v: number, rear: boolean, paint: () => void) => {
    const [x, z] = toWorld(frame, [u, v])
    k.at(x, 0, z, street + (rear ? Math.PI : 0), paint)
  }
  rigid(k, foundationLevel(site), () => {
    wall(-0.45, 0.9, false, () => {
      const disk = (radius: number, out: number, finish: string) =>
        k.cyl(0, 1.55, out, radius, radius, 0.03, finish, 24, Math.PI / 2)
      disk(0.36, 0.012, 'brick:#8f5a48')
      disk(0.3, 0.02, '#eceae3')
      disk(0.24, 0.026, 'glass:#46505a')
    })
    wall(3.2, 12.6, true, () => {
      for (const x of [-1.45, 1.35]) glazed(k, x, 0.1, 2.1, 2.15, { frame: dark, lights: 3, sill: '' })
      // Deck with a rail on both sides of the brick step
      k.box(0, -0.1, 1.65, 6.4, 0.4, 3.3, deck)
      for (let z = 0.3; z < 3.2; z += 0.3) k.box(0, 0.102, z, 6.4, 0.006, 0.02, '#6f5f4a')
      for (const [from, to] of rails) {
        for (const x of [from, to]) k.box(x, 0.45, 3.24, 0.1, 0.9, 0.1, deck)
        k.box((from + to) / 2, 0.86, 3.24, to - from, 0.12, 0.05, deck)
      }
      k.box(0.2, -0.13, 3.55, 1.7, 0.3, 0.5, 'brick:#b98a72')
    })
    wall(2.3, 11.8, true, () => glazed(k, 0, 3.75, 1.6, 1.15, { lights: 3, frame: '#eceae3', sill: '#eceae3' }))
    wall(2.75, 30.2, false, () => {
      glazed(k, -1.5, 0.05, 2.2, 2.25, { frame: dark, lights: 2, sill: '' })
      glazed(k, 1.7, 0.05, 2.6, 2.25, { frame: dark, lights: 3, sill: '' })
      for (let x = -3.6; x < 3.61; x += 0.45)
        if (Math.abs(x + 1.5) > 1.15 && Math.abs(x - 1.7) > 1.35) k.box(x, 1.2, 0.015, 0.03, 2.4, 0.03, zinc)
      // The edge of the roof stands out over the doors, between two cheeks.
      k.box(0, 2.66, 0.35, 7.3, 0.5, 0.7, zinc)
      for (let x = -3.6; x < 3.61; x += 0.6) k.box(x, 2.66, 0.715, 0.03, 0.5, 0.03, zinc)
      k.box(0, 2.93, 0.36, 7.4, 0.05, 0.8, '#8f9294')
      for (const x of [-3.62, 3.62]) k.box(x, 1.2, 0.12, 0.06, 2.5, 0.24, zinc)
    })
  })
  for (const slabs of paths) pave(k, slabs, 0.035, 'stone:#b9ada0')
}

export default {
  *paint(k) {
    for (const { back, foot, front } of strips) {
      lay(k, back, 'footway', foot, 0.006)
      lay(k, foot, 0.006, front, 0.001)
      yield
    }
    for (const { along, down } of corners) {
      const [a, b] = along,
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      const inside = ([x, z]: Vec2): Vec2 => [x - (0.45 * (b[1] - a[1])) / d, z + (0.45 * (b[0] - a[0])) / d]
      lay(k, along, raised, along.map(inside), 0.005)
      // The two footways come down at different places. A slope takes up the step between them.
      const last = b[1] > a[1],
        corner = last ? b : a
      const p = [corner, down, inside(down), inside(corner)].map(
        (at, i): P3 => [at[0], i ? onFootway(at) + 0.001 : raised, at[1]]
      )
      const faces = last ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]
      terrain(k, () => {
        for (let i = 0; i < 6; i += 3) k.tri(p[faces[i]], p[faces[i + 1]], p[faces[i + 2]], tarmac)
      })
    }
    for (const [i, [name, line]] of fences.entries()) {
      if (besideFootway.has(name)) closeBoards(k, line, 1.8, weathered)
      else boardFence(k, line, 1.8, weathered[i % 4])
      yield
    }
    for (const [, line] of panels) {
      boardFence(k, line, 1.8, '#b5895a')
      yield
    }
    boardFence(k, stub, 1.25, '#b79c7c')
    for (const [, line, height] of hedges) hedge(k, line, height, 0.8, '#56763f')
    yield
    for (const [centre, turn, paint] of cars) {
      parkedCar(k, {
        centre,
        yaw: heading(turn),
        paint,
        scale: 1 - (paint % 3) * 0.058,
        height: paint % 2 ? 1.05 : 0.982,
      })
      yield
    }
    const [x, z] = potted
    rigid(k, k.ground(x, z), () => k.cyl(x, 0.26, z, 0.34, 0.24, 0.54, '#c4622f', 14))
    shrub(k, x, z, 1.75, '#b0563a')
    yield
    details287(k)
  },
} satisfies Place
