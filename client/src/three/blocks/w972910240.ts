import type { Kit } from '../kit'
import { roof } from '../regional/defrevilleParts'
import {
  archedDoor,
  coat,
  cream,
  door,
  dormer,
  endWall,
  flightOf,
  front,
  iron,
  overcoat,
  parapet,
  placed,
  railings,
  range,
  slates,
  sootyLook,
  whitewash,
  type Look,
  type Sash,
  type Vec2,
} from '../regional/causewayParts'
import { pair, pairArea, pairFlights, reach, type Flight } from '../regional/causewayPlan'
import { stack } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 6 and 8 Newmarket Road, a mirrored pair of the early nineteenth century, listed Grade II.
//
// Seen: https://britishlistedbuildings.co.uk/101338846-6-and-8-newmarket-road-cambridge-market-ward
// (undated photograph) and https://search.savills.com/property-detail/gbcarscas250331 (undated,
// read on 25 December 2026): the painted basement, doors at both ends on steps between white
// walls, two dormers and the middle stack. No 8, on the left, has sashes with six panes in
// each half, and No 6 later ones with two. The Kite Conservation Area Appraisal (draft of 26 November 2013) says the same.
// Measured: parapet, ridge and rear wings in the Environment Agency survey of 11 December 2019.
// Estimates: the rear walls and their windows.
const floor = 1.3,
  spring = 3.3,
  top = 7.45
const [left, right] = pairFlights
const windows: Sash[] = [
  { x: 3.2, w: 1.2, low: 1.94, top: 3.64, cols: 3, rows: 2 },
  { x: 7.05, w: 1.2, low: 1.94, top: 3.64, cols: 2, rows: 1 },
  { x: 0.9, w: 0.98, low: 4.84, top: 6.3, cols: 3, rows: 2 },
  { x: 3.2, w: 0.98, low: 4.84, top: 6.3, cols: 3, rows: 2 },
  { x: 7.05, w: 0.98, low: 4.84, top: 6.3, cols: 2, rows: 1 },
  { x: 9.42, w: 0.98, low: 4.84, top: 6.3, cols: 2, rows: 1 },
]
const cellar: Sash[] = [3.2, 7.05].map((x) => ({
  x,
  w: 1.15,
  low: 0.28,
  top: 1,
  cols: 3,
  rows: 1,
  head: 'none',
}))
const black = '#1d1f21'

/** Sloping white wall beside the steps, with its coping. */
function cheek(k: Kit, x: number, f: Flight) {
  const far = reach(f) + 0.1,
    high = f.steps * f.rise + 0.55,
    low = 0.95
  for (const s of [-1, 1]) {
    const u = x + s * 0.1
    k.tri([u, -0.4, 0], [u, -0.4, far], [u, low, far], whitewash.tint)
    k.tri([u, -0.4, 0], [u, low, far], [u, high, 0], whitewash.tint)
  }
  k.box(x, (low - 0.4) / 2, far, 0.2, low + 0.4, 0.02, whitewash.tint)
  const run = Math.hypot(far, high - low)
  k.box(
    x,
    (high + low) / 2 + 0.02,
    far / 2,
    0.27,
    0.06,
    run + 0.08,
    'stone:#dcd8cc',
    Math.atan2(high - low, far)
  )
}

function face(k: Kit) {
  const doors = [archedDoor(left.x, 0.88, floor, spring, 0.42), archedDoor(right.x, 0.88, floor, spring, 0.42)]
  front(k, [0, 0], [10.3, 0], top, sootyLook, {
    sashes: [...windows, ...cellar],
    doors,
    more: (w) => {
      const holes = [
        ...cellar,
        ...doors.map(({ x, w: wide }) => ({ x, w: wide, low: floor, top: spring })),
        { x: 3.2, w: 1.2, low: 1.94, top: 3.64 },
      ]
      overcoat(k, [0, w], [-0.6, 1.88], holes, whitewash)
      k.box(w / 2, 6.93, 0.03, w, 0.09, 0.09, 'stock:#a59674')
      parapet(k, w, 6.4, top, sootyLook.brick)
      doors.forEach(({ x }, i) => {
        door(k, {
          x,
          w: 0.88,
          foot: floor,
          top: spring,
          paint: black,
          fan: 0.41,
          style: i ? 'four' : 'six',
          bars: 6,
        })
        // White imposts at the foot of the arch, and white reveals below them.
        for (const s of [-1, 1]) {
          k.box(x + s * 0.58, spring + 0.02, 0.03, 0.32, 0.08, 0.1, cream)
          k.box(x + s * 0.475, (floor + spring) / 2, 0.012, 0.075, spring - floor, 0.03, cream)
        }
      })
      flightOf(k, left, 'brick:#9a4a37', 'matte:#2b2826')
      flightOf(k, right, 'stone:#8d877a', 'stone:#777166')
      // Black tiles between the red ones on the steps of No 8.
      for (let i = 0; i < left.steps; i++)
        for (let j = 0; j < 4; j++) {
          const z = i ? left.landing + (i - 0.5) * left.going : left.landing / 2
          k.box(left.x - 0.4 + ((j + (i % 2) / 2) * 0.96) / 4 + 0.06, (left.steps - i) * left.rise + 0.001, z + 0.01, 0.12, 0.008, 0.13, 'matte:#26221f') // prettier-ignore
        }
      cheek(k, 0.17, left)
      cheek(k, w - 0.17, right)
      const { from, to, out } = pairArea
      railings(k, [[from, 0], [from, -out], [to, -out], [to, 0]].map(([u, v]): Vec2 => [u, -v]), { curb: 'stone:#a39b8b' }) // prettier-ignore
      // Handrails beside the steps.
      for (const [f, x] of [
        [left, left.x + left.half - 0.02],
        [right, right.x - right.half + 0.02],
      ] as const) {
        const z = reach(f)
        k.rod(x, f.steps * f.rise + 0.85, 0.05, x, 0.98, z, 0.022, iron, 6)
        for (let i = 0; i < 8; i++) {
          const t = (i + 0.5) / 8,
            y = f.steps * f.rise * (1 - t)
          k.box(x, y + 0.42, z * t, 0.018, 0.95, 0.018, iron)
        }
      }
      downpipe(k, 5.12, 6.7, 0, iron)
      k.box(5.12, 6.75, 0.1, 0.24, 0.2, 0.16, iron)
    },
  })
}

function back(k: Kit) {
  const plain: Look = { ...sootyLook, brick: coat('gault:#b09c74') }
  const rear: Vec2 = [10, 7.1]
  front(k, [10.1, 10.2], [-0.1, 10.2], rear[1], plain, {
    sashes: [1.5, 5.1, 8.6].map((x) => ({ x, w: 1, low: 4.7, top: 6.2, cols: 3, rows: 2 })),
  })
  const line: Vec2[] = [[0, 6.6], [0.3, 7.05], [5.0, 10.1], [10.2, 7.1]] // prettier-ignore
  endWall(k, 0, -1, line, plain, 4)
  endWall(k, 10.3, 1, line, plain, 4)
  roof(k, { u: [0, 10.3], v: [0.3, 10.2], along: 'u', eaves: [7.05, 7.1], ridge: 10.1, at: 5, ends: ['plain', 'plain'], over: [0, 0.22], cover: slates, gutter: '#24282a' }) // prettier-ignore
  for (const u of [2.85, 7.45]) dormer(k, u, 0.95, 7.35, { w: 1.15, h: 1.12, deep: 1.9, casement: true })
  stack(k, { u: [4.6, 5.65], v: [3.9, 5.1], foot: 8.5, top: 11.35, brick: sootyLook.brick, flare: 0.1, pots: 5, rows: 1, high: 0.5 }) // prettier-ignore
  range(k, { u: [6.95, 9.9], v: [10.2, 14.3], look: plain, along: 'v', eaves: 5.5, ridge: 6.6, ends: ['plain', 'hip'], hip: 1.6, skip: ['front'], sashes: { back: [{ x: 1.5, w: 0.95, low: 3.6, top: 5, cols: 3, rows: 2 }, { x: 1.5, w: 0.95, low: 1, top: 2.6, cols: 3, rows: 2 }] } }) // prettier-ignore
  range(k, { u: [-0.3, 3.2], v: [10.2, 14], look: plain, along: 'v', eaves: 3.9, ridge: 5.1, ends: ['plain', 'gable'], over: 0.12, skip: ['front'], sashes: { back: [{ x: 1.7, w: 1, low: 1, top: 2.5, cols: 2, rows: 1 }] } }) // prettier-ignore
}

export default {
  id: pair.id,
  name: '6 and 8 Newmarket Road',
  view: [1017.4, -459.4, 1018.6, -448.8, 4],
  eaves: top,
  roofRise: 2.6,
  mass: (k) => {
    placed(k, pair, () => {
      face(k)
      back(k)
    })
    return true
  },
} satisfies BuildingDetail
