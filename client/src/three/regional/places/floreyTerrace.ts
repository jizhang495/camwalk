import type { Feature } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { coat, panel as facing, sheet } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { tuft } from '../ruralParts'
import { paintHome, type HomeWallPainter } from '../suburbanHome'
import west, {
  bridges as westernBridges,
  lamp,
  north as inlet,
  point,
  planter,
  timberBed,
  south as outlet,
  yaw,
} from './plans/floreyTerrace'

// The swales and little bridges between the homes of Florey Terrace.
// Alison Brooks Architects, 25 August 2023, and Stephen Platt's evaluation,
// 1 June 2024, p 55. The shifts of the OSM path from one side to the other and
// the door pairs set the beds out. Widths, deck boards and plants estimated.
// https://alisonbrooksarchitects.com/knights-park-reconnaisance-eddington-cambridge/
// https://www.thinkhouse.org.uk/site/assets/files/3030/cqp0824.pdf#page=55
// The boards and drainage margins stay at walking level. The western railings
// stop beside the path and leave the shared aprons clear at each threshold.
type Walk = {
  left: number
  right: number
  path: number
  apron: number
  north: number
  south: number
  bridges: [centre: number, wide: number][]
}
const walks: Walk[] = [
  {
    left: -72.55,
    right: -37,
    path: 45.88,
    apron: 52.11,
    north: inlet,
    south: outlet,
    bridges: westernBridges,
  },
  {
    left: 33.6,
    right: 79.3,
    path: 52.62,
    apron: 45.87,
    north: 47.1,
    south: 50.85,
    bridges: [
      [41.22, 4.77],
      [56.45, 4.77],
      [71.7, 4.77],
    ],
  },
]

function panel(k: Kit, l: number, r: number, n: number, s: number, y: number, finish: string) {
  k.convexGround([point(l, n), point(l, s), point(r, s), point(r, n)], y, finish)
}

const leaf = ['#778343', '#a5a054', '#768540', '#849451', '#a49652']
function bed(k: Kit, l: number, r: number, n: number, s: number) {
  panel(k, l, r, n, s, -0.009, 'aggregate:#a59d83')
  panel(k, l + 0.14, r - 0.14, n + 0.2, s - 0.2, -0.003, 'grass:#76834a')
  // A darker strip of sedges lies in the bottom of the shallow channel.
  const v = (n + s) / 2
  panel(k, l + 0.18, r - 0.18, v - 0.53, v + 0.53, 0.002, 'grass:#586c41')
  const count = Math.max(2, Math.floor((r - l) * 2.15))
  for (let j = 0; j < count; j++) {
    const u = l + 0.48 + ((r - l - 0.96) * j) / (count - 1)
    for (let row = -2; row <= 2; row++) {
      const a = j * 2.39 + row * 4.28
      const [x, z] = point(u + 0.103 * Math.sin(a), v + row * 0.555 + 0.137 * Math.cos(a))
      const h = 0.54 + 0.16 * Math.sin(a * 2.14) - 0.106 * Math.abs(row)
      tuft(k, x, z, h, leaf[(j + 2 + row) % leaf.length])
    }
  }
}

const boards = ['wood:#99846c', 'wood:#aa9179', 'wood:#a18c75', 'wood:#a99279']
function crossing(k: Kit, l: number, r: number, n: number, s: number) {
  panel(k, l, r, n, s, -0.005, 'wood:#53493f')
  const count = 22
  const at = (i: number) => n + ((s - n) * i) / count
  for (let i = 0; i < count; i++)
    panel(k, l + 0.077, r - 0.077, at(i) + 0.009, at(i + 1) - 0.009, 0.008, boards[i % boards.length])
  for (const x of [l, r - 0.067]) panel(k, x, x + 0.067, n, s, 0.014, 'wood:#806c55')
}

// The crossing beside the lamp has timber posts at the ends and middle.
// A low stone bed marks its neighbour. Keep the surface flush for walking.
function timber(k: Kit, u: number) {
  const span = outlet - inlet
  const [x, z] = point(u, (inlet + outlet) / 2)
  k.at(x, 0, z, yaw, () => {
    const wood = 'wood:#92775a'
    for (const t of [-1, 0, 1]) k.box(0, 0.45, (t * (span - 0.1)) / 2, 0.1, 1.1, 0.1, wood)
    for (let i = 1; i < 28; i++)
      if (i !== 14) k.box(0, 0.58, span * (i / 28 - 0.5), 0.044, 0.87, 0.044, 'wood:#9c805e')
    k.box(0, 0.17, 0, 0.075, 0.1, span, wood)
    k.box(0, 1, 0, 0.134, 0.08, span + 0.096, 'wood:#b9a287')
  })
}

function garden(k: Kit) {
  for (const [u, w] of westernBridges) {
    timber(k, u - w / 2)
    timber(k, u + w / 2)
  }
}

// Low bushes and flowers cluster in the western swale between the
// boardwalks. Each is rooted at terrain height, like the stone bed.
function shrubs(k: Kit) {
  const spans = [
    [-70.9, -66.32],
    [-62.38, -55.1],
    [-51.07, -44.01],
    [-40.73, -38.68],
  ]
  for (const [a, b] of spans) {
    const n = Math.round((b - a) / 1.02)
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * (b - a)) / n
      const [x, z] = point(u, 49.36 + 0.82 * Math.sin(u * 2.81))
      rigid(k, k.ground(x, z), () => {
        leafyShrub(k, [x, -0.04, z], 1.35, 0.69 + 0.12 * Math.sin(i), foliage(i % 2 ? '#85913e' : '#6a7d34'), {
          seed: i + 2,
          cards: 18,
        })
        if (!(i % 3)) clump(k, [x, 0.34, z], 0.37, 0.68, '#85364d', { seed: i, cards: 6 })
      })
    }
  }
}

// Bidwells, photograph 01. A long boarded planter against the side fence.
function rearBed(k: Kit) {
  k.at(timberBed[0], 0, timberBed[1], yaw, () => {
    k.box(0, 0.29, 0, 0.61, 0.72, 3.38, '#59412d')
    for (let i = 0; i < 6; i++) k.box(0, 0.106 * i + 0.025, 0, 0.66, 0.1, 3.42, 'wood:#ac7346')
    for (let j = 0; j < 7; j++)
      clump(k, [0, 0.62, j * 0.44 - 1.32], 0.36, 0.57, j % 3 ? '#899449' : '#954935', {
        seed: j * 42,
        cards: 9,
      })
  })
}

function planterBox(k: Kit) {
  k.at(planter[0], 0, planter[1], yaw, () => {
    k.box(0, 0.15, 0, 1.8, 0.56, 1.34, 'stone:#b4a897')
    k.box(0, 0.414, 0, 1.84, 0.092, 1.38, 'stone:#d3c5b0')
    k.box(0, 0.458, 0, 1.56, 0.028, 1.08, '#574c3c')
    for (let i = 0; i < 4; i++)
      clump(k, [i * 0.39 - 0.585, 0.41, 0], 0.49 + 0.11 * Math.sin(i), 0.82, '#8f9e3b', {
        seed: i * 12,
        cards: 10,
      })
  })
}

// Bidwells, CAL250166, photograph 02. Behind the lower screen there
// is a glazed opening. The pale screen above stands in front of a
// deeper open loggia. Approximate the pierced pattern with staggered slots.
// https://www.bidwells.co.uk/properties/reapit/lettings/cb3/florey-terrace-cambridge/
const bronze = '#584737'
function screen(k: Kit, hole: Hole, upper = false) {
  const { x, w, low } = hole
  const left = x - w / 2
  const metal = upper ? '#b2a38d' : '#473a37'
  const y = low + (upper ? 0.3 : 0.125),
    top = low + 1.29
  const z = upper ? -0.051 : 0.086
  k.box(x, (y + low) / 2, z, w, y - low, 0.04, metal)
  k.box(x, top - 0.04, z, w, 0.08, 0.052, metal)
  const pitch = w / 20
  for (let i = 0; i < 20; i++) {
    const l = left + i * pitch
    const r = l + pitch
    const a = l + pitch * (0.46 + 0.19 * Math.cos(i * 1.8))
    sheet(k, l, a, y, top - 0.076, z, metal)
    const j = y + 0.11 + 0.094 * ((i * 5) % 7)
    sheet(k, a, r, j, j + 0.073, z, metal)
    if (i % 4 === 0) sheet(k, a, r, j + 0.09, j + 0.21, z, metal)
  }
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.022), low + 0.65, z, 0.044, 1.28, 0.046, metal)
}

function windowBay(x: number, w: number, low: number, top: number, deep = 0.14): Hole {
  return { x, w, low, top, deep, lights: 1, kind: 'window' }
}

const alongWalk: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face === 'rear') {
    for (const o of wall.holes) {
      // A bronze lintel under the pale metal cladding of the terrace.
      if (o.x < 2 && o.low > 3) {
        k.box(o.x, o.low - 0.033, 0.017, o.w + 0.19, 0.071, 0.16, 'stone:#d1c6b5')
        k.box(o.x, o.top + 0.22, 0.038, o.w - 0.026, 0.36, 0.091, 'zinc:#cdbd9b')
      }
    }
  }
  if (edge.face !== 'front') return false
  const door = wall.holes.find((h) => h.kind === 'door')
  if (!door) return false
  const { x, low } = door
  const s = plan.side
  const floor = wall.holes.filter((h) => h.kind === 'window' && h.low < 4 && Math.abs(h.x - x) > 1.8)
  const narrow = plan.side < 0
  const lobby = {
    ...door,
    x: narrow ? x + 0.13 : x,
    w: narrow ? 1.28 : 1.98,
    top: 2.34,
    deep: narrow ? 0.21 : 0.65,
  }
  const balcony = windowBay(x, 2.04, 2.64, 5.25, 0.25)
  const loggia = windowBay(x, 2.04, 5.47, plan.eaves - 0.14, 1.83)
  const corner = plan.id === 'w906215711'
  const top = corner
    ? [windowBay(1.12, 0.54, 6.84, 7.63), windowBay(3.28, 1.51, 6.36, 8.09)]
    : [windowBay(wall.w / 2 - s * 0.99, 1.26, 6.48, 8.11)]
  paintWall(k, { ...wall, holes: [lobby, balcony, loggia, ...floor, ...top], sills: undefined })

  for (const o of [...floor, ...top, balcony]) {
    const h = o.top - o.low
    casement(k, o.x, o.low, o.w, h, -o.deep, o === balcony ? 2 : 1, 'plain', bronze, plan.seed)
    if (o.lights > 1)
      bar(k, o.x - s * o.w * 0.26, o.low + h / 2, 0.043 - o.deep, 0.061, h - 0.05, 0.071, bronze)
    k.box(o.x, o.low - 0.016, 0.02 - o.deep / 2, o.w + 0.044, 0.038, o.deep + 0.084, bronze)
  }
  if (corner)
    k.at(x - 1.006, 0, -0.56, Math.PI / 2, () => {
      casement(k, 0, 6.36, 1.08, 1.73, 0, 1, 'plain', bronze, plan.seed)
    })
  const rear = -loggia.deep
  casement(k, x, loggia.low, loggia.w, 2.64, rear, 2, 'plain', bronze, plan.seed)
  facing(k, x - 1.02, x + 1.02, loggia.low + 2.64, loggia.top, rear, coat('render:#bfb09f'))
  screen(k, balcony)
  screen(k, loggia, true)

  // Dark door, utility cupboard and bright return carrying the number.
  const end = lobby.x - (s * lobby.w) / 2
  const sign = end - s * 0.34
  k.box(end - s * 0.63, (2.34 + wall.base) / 2, 0.017, 1.26, 2.34 - wall.base, 0.04, 'render:#f0e3d3')
  const number =
    plan.id === 'w640386498'
      ? '2'
      : plan.id === 'w906215712'
        ? '4'
        : plan.id === 'w906215711'
          ? '6'
          : plan.id === 'w906215710'
            ? '8'
            : undefined
  if (number)
    k.sign(sign, low + 1.11, 0.048, 0.23, 0.23, number, 'transparent', '#252221', 0, {
      height: 0.77,
      weight: 600,
    })
  const paint = plan.options.paint!
  const back = -lobby.deep
  k.box(lobby.x, (lobby.top + low) / 2, back + 0.014, lobby.w, lobby.top - low, 0.056, '#292423')
  k.box(x, low + 1.085, back + 0.066, 0.96, 2.17, 0.06, paint)
  k.box(x, low + 0.74, back + 0.11, 0.32, 0.062, 0.044, 'metal:#b9b5a9')
  k.box(x + 0.33, low + 1, back + 0.14, 0.134, 0.034, 0.087, 'metal:#c6b29b')
  if (narrow) casement(k, x + 0.626, low + 0.12, 0.274, 2.06, back + 0.053, 1, 'plain', bronze, plan.seed)
  else {
    k.box(x + 0.743, (lobby.top + low) / 2, -0.33, 0.49, lobby.top - low, 0.62, 'zinc:#493f39')
    for (let i = 0; i < 4; i++) k.box(x + 0.743, low + 0.44 * (i + 1), -0.016, 0.49, 0.012, 0.014, '#2c2826')
  }
  k.box(x, low - 0.06, 0.09, 1.1, 0.13, 0.37, '#5e5951')
  for (let i = 0; i < 6; i++)
    clump(
      k,
      [end - s * (0.38 + 0.53 * i), -0.09, 0.44],
      0.54 + 0.12 * Math.sin(i * 1.8),
      0.75,
      plan.side < 0 && i < 2 ? '#6c4241' : '#67813a',
      { seed: plan.seed + i, cards: 9 }
    )
  return true
}
function house(k: Kit, site: Feature) {
  for (const plan of homePlans.get(site.id)!) paintHome(k, plan, false, alongWalk)
}

export default {
  homes: Object.fromEntries(west.homes.map((id) => [id, house])),
  *paint(k) {
    terrain(k, () => {
      garden(k)
      panel(k, -70.11, -38.51, 66.29, 68.38, 0.004, 'flags:#b7ac9b')
    })
    rigid(k, k.ground(...planter), () => planterBox(k))
    rigid(k, k.ground(...timberBed), () => rearBed(k))
    yield
    shrubs(k)
    lampColumn(k, lamp[0], lamp[1], yaw + Math.PI, 5.78, 'metal:#cfcabf')
    yield
    for (const { left, right, path, apron, north, south, bridges } of walks) {
      terrain(k, () =>
        panel(k, left, right, Math.min(path, apron), Math.max(path, apron), -0.026, 'flags:#d5c8b4')
      )
      let start = left
      for (const [centre, wide] of bridges) {
        const l = centre - wide / 2,
          r = centre + wide / 2
        terrain(k, () => {
          bed(k, start, l, north, south)
          crossing(k, l, r, north, south)
        })
        start = r
        yield
      }
      terrain(k, () => bed(k, start, right, north, south))
      yield
    }
  },
} satisfies Place
