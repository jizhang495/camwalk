import type { Kit } from '../kit'
import {
  coat,
  door,
  endWall,
  flightOf,
  front,
  iron,
  parapet,
  placed,
  railings,
  range,
  sectionRoof,
  slates,
  smallPanes,
  type Look,
  type Vec2,
} from '../regional/causewayParts'
import { corner, cornerArea, cornerSteps } from '../regional/causewayPlan'
import { backSlopes, glassGable } from '../regional/napierParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Offices of the 1980s at the corner of Newmarket Road and James Street, in brown brick with red arches.
// Its present name, number and use are not recorded here: no dated source gave them.
//
// Seen: https://britishlistedbuildings.co.uk/101338846 (undated) and the pictures of the former Zebra opposite,
// in the dossier of this district: brown walls, red soldier courses, white windows of small panes,
// half basement behind rails, and glazed gables with red bargeboards behind the parapet.
// Measured: parapet, three gables, main ridge and rear wing in the Environment Agency survey of 11 December 2019.
// Estimates: the number of windows on James Street, its door and steps, and the walls to the yard.
const brick = coat('brick:#94664e'),
  redTint = 'brick:#a94f3c',
  look: Look = { brick, red: coat(redTint), stone: 'stone:#b8aa95', frame: '#efece2' },
  board = '#93372c'
const W = 17.6,
  D = 13.6,
  top = 7.8

type Hole = { x: number; w: number; low: number; top: number; rise?: number }
const hole = (x: number, w: number, low: number, high: number, rise = 0): Hole => ({ x, w, low, top: high, rise: rise || undefined }) // prettier-ignore

/** Brown wall with small-paned windows under red arches, and red bands. */
function bays(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  xs: number[],
  extra?: (w: number) => void,
  skipped = -1,
  low = false
) {
  const ground = xs.filter((_, i) => i !== skipped)
  const holes = [
    ...ground.map((x) => hole(x, 1.5, 1.45, 3.45, 0.24)),
    ...xs.map((x) => hole(x, 1.5, 4.5, 6.2, 0.24)),
    ...(low ? ground.map((x) => hole(x, 1.5, 0.08, 0.62)) : []),
  ]
  const way =
    skipped < 0
      ? []
      : [{ x: xs[skipped], w: 1.5, foot: cornerSteps.steps * cornerSteps.rise, top: 3.75, deep: 0.3 }]
  front(k, a, b, tops, look, {
    doors: [...holes.map((h) => ({ ...h, foot: h.low, deep: 0.12 })), ...way],
    more: (w) => {
      for (const h of holes) {
        smallPanes(k, h.x, h.w, h.low, h.top, 2, 2, h.low < 1 ? 1 : 4)
        if (h.low > 1) k.box(h.x, h.low - 0.05, 0.03, h.w + 0.12, 0.1, 0.16, redTint)
      }
      for (const [y, h] of [[0.98, 0.12], [3.95, 0.2], [7.15, 0.22]]) k.box(w / 2, y, 0.012, w, h, 0.05, redTint) // prettier-ignore
      extra?.(w)
    },
  })
}

function facade(k: Kit) {
  const middles = [3.2, 8.8, 14.4]
  bays(k, [0, 0], [W, 0], top, middles.flatMap((x) => [x - 1.25, x + 1.25]), (w) => {
    parapet(k, w, 6.9, top, brick, redTint)
    railings(k, [[cornerArea.from, 0], [cornerArea.from, cornerArea.out], [cornerArea.to, cornerArea.out], [cornerArea.to, 0]], { curb: redTint, spears: false }) // prettier-ignore
    for (const x of [6, 11.6]) downpipe(k, x, 6.9, 0, iron)
    k.at(0, 0, -0.95, 0, () => {
      for (const x of middles) gable(k, x)
    })
  }, -1, true) // prettier-ignore
}

/** Glazed gable with white bars, a red board and slates behind it. */
function gable(k: Kit, x: number) {
  const half = 2.5,
    [eaves, peak] = [7.35, 10.35]
  k.box(x, 7.35, 0, 2 * half, 0.4, 0.1, brick.tint)
  glassGable(k, x, half, eaves + 0.2, peak, 4.2, slates, board)
  for (let i = -3; i <= 3; i++) {
    const u = (i / 4) * (half - 0.2),
      h = (peak - eaves - 0.45) * (1 - Math.abs(u) / half)
    k.box(x + u, eaves + 0.2 + h / 2, 0.08, i ? 0.05 : 0.09, h, 0.05, '#efece2')
  }
  for (const t of [0.3, 0.6]) k.box(x, eaves + 0.2 + t * (peak - eaves), 0.079, 2 * (half - 0.12) * (1 - t), 0.05, 0.045, '#efece2') // prettier-ignore
  backSlopes(k, x, half, eaves + 0.2, peak, 0.1, 4.2, slates)
}

function side(k: Kit) {
  // Gable on James Street.
  const line: Vec2[] = [[0, top], [1.2, top], [1.21, 7.55], [5.7, 11.3], [10.6, 7.6], [D, 7.4]] // prettier-ignore
  bays(k, [W, 0], [W, D], line, [1.9, 4.2, cornerSteps.x, 9.4, 11.8], (w) => {
    const f = cornerSteps,
      foot = f.steps * f.rise
    door(k, { x: f.x, w: 1.5, foot, top: 3.4, paint: '#efece2', style: 'glazed', light: 0.32, z: -0.24 })
    k.box(f.x, 3.98, 0.32, 2.1, 0.12, 0.7, board)
    flightOf(k, f, 'stone:#a79c8b', redTint)
    railings(k, [[f.x - f.half - 0.05, 0.1], [f.x - f.half - 0.05, 1.7]], { foot: 0.5, spears: false }) // prettier-ignore
    railings(k, [[f.x + f.half + 0.05, 0.1], [f.x + f.half + 0.05, 1.7]], { foot: 0.5, spears: false }) // prettier-ignore
    // Glazing in the gable with its red boards.
    k.at(5.7, 0, 0, 0, () => glassGable(k, 0, 2.2, 8.5, 10.35, 0.2, slates, board))
    for (const x of [-1.1, 0, 1.1]) k.box(5.7 + x, 8.5 + (1.85 * (1 - Math.abs(x) / 2.2)) / 2, 0.08, 0.06, 1.85 * (1 - Math.abs(x) / 2.2), 0.05, '#efece2') // prettier-ignore
    downpipe(k, w - 0.2, 7.2, 0, iron)
  }, 2) // prettier-ignore
  endWall(k, 0, -1, line, look, -0.6)
  sectionRoof(k, [0, W], [[0.26, 7.35], [1.2, 7.5], [5.7, 11.25], [10.6, 7.55], [D, 7.35]], slates) // prettier-ignore
}

function rear(k: Kit) {
  const flat = [7.6, 10.4, 13.2, 15.9]
  front(k, [W, D], [0, D], 7.35, look, {
    doors: flat.flatMap((u) => [
      { x: W - u, w: 1.3, foot: 4.5, top: 6.1, deep: 0.12 },
      { x: W - u, w: 1.3, foot: 1.45, top: 3.3, deep: 0.12 },
    ]),
    more: (w) => {
      for (const u of flat) for (const [a, b] of [[4.5, 6.1], [1.45, 3.3]]) smallPanes(k, W - u, 1.3, a, b, 2, 2, 4) // prettier-ignore
      k.box(w / 2, 7.3, 0.08, w, 0.14, 0.18, iron)
    },
  })
  range(k, { u: [-0.2, 5.3], v: [D, 25.2], look, along: 'v', eaves: 6.3, ridge: 7.9, ends: ['plain', 'gable'], skip: ['front'], board, sashes: { right: [2.2, 5.4, 8.6].flatMap((x) => [{ x, w: 1.3, low: 4, top: 5.5, cols: 4, rows: 2 }, { x, w: 1.3, low: 1.2, top: 2.9, cols: 4, rows: 2 }]), back: [{ x: 2.7, w: 1.3, low: 4, top: 5.5, cols: 4, rows: 2 }] } }) // prettier-ignore
}

export default {
  id: corner.id,
  name: 'Offices at Newmarket Road and James Street',
  view: [992.4, -461.8, 998.4, -447.4, 5],
  eaves: top,
  roofRise: 3.5,
  mass: (k) => {
    placed(k, corner, () => {
      facade(k)
      side(k)
      rear(k)
    })
    return true
  },
} satisfies BuildingDetail
