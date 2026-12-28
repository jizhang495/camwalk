import { collegeGlazing } from '../../blocks/collegeGlazing'
import type { Kit } from '../../kit'
import { coat, dim, panel, sheet, soldiers, type Coat, type Point } from '../homeFinish'
import { bar, paintWall, spandrels, voussoirs, type Hole } from '../homeFronts'
import { homePlans, type HomePlan } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { paintHome, threshold, type HomeWallPainter } from '../suburbanHome'
import { bentinckDoor, frontCut, sideCut } from './plans/bentinckCorner'

// Former shop, Coronation Street at Bentinck Street. John Sutton, 3 February 2019
// https://www.geograph.org.uk/photo/6046077. Only the ground floor is cut back.
// The two window positions, door splay and joinery colours are estimates. The
// blank fascia and domestic door give no evidence for a current trading name.
const board = '#8e887f'
const joinery = '#aea795'
const head = 2.59

/** The painted board runs round the square corner above the angled door. */
function fascia(k: Kit, from: number, to: number, stops: number[]) {
  const x = (from + to) / 2
  k.box(x, head + 0.18, 0.033, to - from, 0.36, 0.106, board)
  k.box(x, head + 0.375, 0.055, to - from + 0.06, 0.048, 0.14, '#625e54')
  k.box(x, head + 0.02, 0.061, to - from + 0.04, 0.04, 0.112, joinery)
  for (const at of stops) k.box(at, head + 0.193, 0.088, 0.06, 0.316, 0.036, joinery)
  for (const y of [head + 0.057, head + 0.327]) sheet(k, from, to, y - 0.009, y + 0.009, 0.09, '#696459')
}

/** Curved bars around two concentric lights, with a little fan in the centre. */
function archBars(k: Kit, x: number, y: number, z: number, radius: number) {
  for (const [r, width] of [
    [radius, 0.046],
    [radius * 0.65, 0.023],
    [radius * 0.34, 0.023],
  ]) {
    const at = (i: number, rad: number): Point => [
      x + rad * Math.cos((i * Math.PI) / 16),
      y + rad * Math.sin((i * Math.PI) / 16),
      z,
    ]
    for (let i = 0; i < 16; i++) {
      k.tri(at(i, r), at(i + 1, r), at(i, r - width), joinery)
      k.tri(at(i, r - width), at(i + 1, r), at(i + 1, r - width), joinery)
    }
  }
  for (let i = 1; i < 6; i++) {
    const angle = (i * Math.PI) / 6
    const at = (r: number, side: number): Point => [
      x + Math.cos(angle) * r - Math.sin(angle) * side,
      y + Math.sin(angle) * r + Math.cos(angle) * side,
      z + 0.003,
    ]
    const a = at(0, -0.011),
      b = at(0, 0.011)
    // The long ribs continue across the outer lights, leaving two short spokes in the fan.
    const end = (i === 1 || i === 5 ? 0.34 : 0.96) * radius
    const c = at(end, -0.011),
      d = at(end, 0.011)
    k.tri(a, c, d, joinery)
    k.tri(a, d, b, joinery)
  }
}

function roundWindow(k: Kit, o: Hole, wall: Coat, seed: number) {
  const { x, w, low, top, deep } = o
  const r = w / 2,
    spring = top - r,
    z = -deep + 0.022
  spandrels(k, x, spring, r, wall)
  voussoirs(k, x, spring, r, deep, coat('gault:#b09c70:#978366:0.74'), wall)
  collegeGlazing(k, x, (low + top) / 2, -deep, w, top - low, { style: 'sash', seed, curtain: 'drawn' })
  archBars(k, x, spring, z, r)
  for (let i = 0; i <= 8; i++) {
    const u = x - r + 0.02 + ((w - 0.04) * i) / 8
    bar(k, u, (low + spring) / 2, z, i === 0 || i === 8 ? 0.04 : 0.025, spring - low, 0.026, joinery)
  }
  for (let i = 0; i <= 4; i++)
    bar(k, x, low + ((spring - low) * i) / 4, z + 0.009, w, i === 0 || i === 4 ? 0.042 : 0.026, 0.025, joinery)
  // Dark projecting sill, with the individual brick ends visible below the grille.
  const left = x - r - 0.05,
    right = x + r + 0.05
  k.box(x, low - 0.054, -0.01, w + 0.1, 0.108, 0.22, '#665d4d')
  soldiers(
    k,
    [
      [left, low - 0.108, 0.104],
      [right, low - 0.108, 0.104],
      [right, low, 0.104],
      [left, low, 0.104],
    ],
    coat('gault:#665c4c:#91826a:0.8'),
    0.108,
    left,
    right
  )
}

/** A pale gathered curtain shows through both halves of the sash. */
function upperSash(k: Kit, plan: HomePlan, { x, w, low, top, deep }: Hole, seed: number) {
  const frame = plan.options.frame!
  const mid = (top + low) / 2,
    left = x - w / 2,
    right = x + w / 2
  collegeGlazing(k, x, mid, -deep, w, top - low, { style: 'sash', seed, curtain: 'drawn' })
  for (const [y0, y1, z] of [
    [low, mid, -deep + 0.02],
    [mid, top, -deep + 0.048],
  ]) {
    for (const side of [-1, 1]) {
      bar(k, x + side * (w / 2 - 0.028), (y0 + y1) / 2, z, 0.056, y1 - y0, 0.036, frame)
      bar(k, x + (side * (w - 0.112)) / 6, (y0 + y1) / 2, z, 0.019, y1 - y0, 0.021, frame)
    }
    bar(k, x, (y0 + y1) / 2, z + 0.002, w - 0.112, 0.019, 0.022, frame)
  }
  for (const y of [low + 0.03, mid, top - 0.03]) bar(k, x, y, -deep + 0.039, w, 0.06, 0.068, frame)
  k.box(x, low - 0.035, 0.02 - deep / 2, w + 0.12, 0.07, deep + 0.1, plan.options.sill!)
  soldiers(
    k,
    [
      [left, top, 0.006],
      [right, top, 0.006],
      [right + 0.08, top + 0.22, 0.006],
      [left - 0.08, top + 0.22, 0.006],
    ],
    coat(plan.options.lintel!),
    0.22,
    left,
    right
  )
}

function doorway(k: Kit, plan: HomePlan, foot: number) {
  const [u, v] = plan.main.ring[1]
  const [a, b] = bentinckDoor(plan.main.ring)
  const step = threshold(plan, k.scope === 'district')
  k.tri([a[0], head, -a[1]], [b[0], head, -b[1]], [u, head, -v], '#5e574e')
  // Both edges of the triangular step show above the sloping pavement.
  k.tri([a[0], step, -a[1]], [u, step, -v], [b[0], step, -b[1]], '#a29a8a')
  const riser = (w: number) => sheet(k, 0, w, foot, step, 0, '#8a8173')
  alongEdge(k, a, [u, v], riser)
  alongEdge(k, [u, v], b, riser)
  alongEdge(k, a, b, (w) => {
    const x = w / 2,
      jamb = (w - 1.02) / 2
    const paint = plan.options.paint!
    const top = step + 2.09
    // The shadowed fanlight runs on behind the reveal either side of the door.
    sheet(k, 0, w, foot, head, -0.096, 'glass:#303238')
    k.box(x, (foot + step) / 2, -0.06, w, step - foot, 0.12, '#a29a8a')
    for (const s of [-1, 1]) {
      k.box(x + (s * (w - jamb)) / 2, (head + foot) / 2, -0.035, jamb, head - foot, 0.16, paint)
      k.box(x + s * 0.54, (head + step) / 2, 0.05, 0.07, head - step, 0.039, joinery)
      k.box(x + s * 0.31, (head + top) / 2, -0.05, 0.026, head - top, 0.045, paint)
    }
    k.box(x, top + 0.028, -0.013, 1.04, 0.066, 0.14, joinery)
    sheet(k, jamb, w - jamb, step, top, -0.065, paint)
    for (const s of [-1, 1])
      for (const [y0, y1] of [
        [0.12, 0.78],
        [0.94, 1.58],
        [1.68, 1.97],
      ]) {
        const at = x + s * 0.218
        sheet(k, at - 0.17, at + 0.17, step + y0, step + y1, -0.06, dim(paint, 0.66))
        sheet(k, at - 0.148, at + 0.148, step + y0 + 0.025, step + y1 - 0.023, -0.053, paint)
      }
    k.box(x, step + 0.858, -0.047, 0.26, 0.071, 0.036, 'metal:#ae8740')
    k.ball(x + 0.43, step + 0.87, -0.023, 0.038, 0.038, 0.037, 'metal:#9d7739')
  })
}

const shopWall: HomeWallPainter = (k, plan, edge, wall) => {
  const front = edge.face === 'front'
  if (!front && edge.face !== 'right') return false
  const { w, base, paint, phase } = wall
  const windows = wall.holes.filter((o) => o.kind === 'window')
  const cut = front ? frontCut : sideCut
  const corner: Hole = {
    kind: 'passage',
    x: front ? w - cut / 2 : cut / 2,
    w: cut,
    low: base,
    top: head,
    deep: 0,
    lights: 0,
  }
  paintWall(k, { ...wall, holes: [...windows, corner] })
  panel(k, front ? 0 : cut, front ? w - cut : w, base, 0.4, 0.009, coat('gault:#544c40:#807565:0.85'), phase)
  // The folded fabric reads warm on Coronation Street and blue-grey on the gable.
  const seed = front ? 0 : 1
  for (const o of windows) {
    if (o.low < head) roundWindow(k, o, paint(o.top), seed)
    else upperSash(k, plan, o, seed)
  }
  if (front) {
    fascia(k, 0, w, [0.04, 1.43, 2.84, w - frontCut, w - 0.04])
    doorway(k, plan, base)
  } else {
    fascia(k, 0, 4.33, [0.04, sideCut, 2.7, 4.29])
    k.box(0.71, 3.56, 0.019, 1.3, 0.19, 0.045, '#242329')
    k.sign(0.71, 3.56, 0.045, 1.26, 0.161, 'BENTINCK STREET', '#ede9da', '#1e2127', 0, { height: 0.76 })
  }
  return true
}

export default {
  homes: {
    w151072482(k, site) {
      for (const plan of homePlans.get(site.id)!)
        paintHome(k, plan, false, plan.side === 1 ? shopWall : undefined)
    },
  },
} satisfies Place
