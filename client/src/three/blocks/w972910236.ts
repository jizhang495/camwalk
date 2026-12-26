import type { Kit } from '../kit'
import {
  archedDoor,
  coat,
  cream,
  door,
  dormer,
  endWall,
  flightOf,
  front,
  gault,
  iron,
  overcoat,
  parapet,
  placed,
  railings,
  range,
  sectionRoof,
  slates,
  sooty,
  sootyLook,
  whitewash,
  type Door,
  type Look,
  type Sash,
  type Vec2,
} from '../regional/causewayParts'
import { parties, rowAreas, rowFlights, terrace } from '../regional/causewayPlan'
import { stack } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 10 to 18 Newmarket Road, a terrace of the middle of the nineteenth century between No 8 and Christchurch Street.
//
// Seen: only No 10, at the right-hand end, at the edge of the picture on
// https://search.savills.com/property-detail/gbcarscas250331 (undated, read on 25 December 2026): the blue
// yard doors in a white pedimented surround, the narrow blue house door, and slates with a dormer behind a parapet.
// https://britishlistedbuildings.co.uk/101338846 (undated) shows its last window from the other side.
// The Kite Conservation Area Appraisal (draft of 26 November 2013) describes the terraces of this road in general: gault brick, sashes and slate roofs.
// Measured: the lower house at the corner, the parapets and the two shapes of roof in the
// Environment Agency survey of 11 December 2019.
// Estimates: every door and window of Nos 12 to 18, their colours, and all of the rear.
const blue = '#2f6fb4'
const [corner, ...rest] = parties
const look: Look[] = [
  { ...sootyLook, brick: gault },
  sootyLook,
  { ...sootyLook, brick: coat('gault:#a8946d') },
  sootyLook,
  { ...sootyLook, brick: coat('gault:#a59067'), red: coat('gault:#cdb98a') },
]
/** Parapet, foot of the slates, their knee and the ridge of Nos 16, 14, 12 and 10. */
const tops = [6.75, 6.85, 7, 7.1]
const floor = 1.12

function cornerHouse(k: Kit) {
  const w = rest[0],
    [eaves, ridge] = [5.75, 7.55]
  const upper: Sash[] = [1.5, 3.45, 5.55].map((x) => ({ x, w: 0.95, low: 3.75, top: 5.3, cols: 3, rows: 2 }))
  const way = archedDoor(5.55, 0.92, 0.12, 2.15)
  range(k, {
    u: [corner, w],
    v: [0, 9.6],
    look: look[0],
    eaves,
    ridge,
    at: 4.7,
    ends: ['hip', 'plain'],
    hip: 3.4,
    skip: ['left', 'right'],
    sashes: { front: [...upper, ...[1.5, 3.45].map((x) => ({ x, w: 1.05, low: 0.95, top: 2.7, cols: 3, rows: 2 }))], back: [{ x: 1.6, w: 0.95, low: 3.75, top: 5.2, cols: 3, rows: 2 }] }, // prettier-ignore
    doors: { front: [way] },
    more: {
      front: () => {
        door(k, { x: 5.55, w: 0.92, foot: 0.12, top: 2.15, paint: '#2c3f35', fan: 0.44, style: 'four' })
        k.box(5.55, -0.05, 0.2, 1.15, 0.3, 0.4, 'stone:#aba394')
        downpipe(k, w - 0.12, eaves - 0.2, -0.1, iron)
      },
    },
  })
  // Side towards Christchurch Street, with the lower wing behind.
  front(k, [0, 9.6], [0, 0], eaves, look[0], {
    sashes: [
      { x: 2.6, w: 0.95, low: 3.75, top: 5.3, cols: 3, rows: 2 },
      { x: 7.2, w: 0.95, low: 3.75, top: 5.3, cols: 3, rows: 2 },
      { x: 7.2, w: 1.05, low: 0.95, top: 2.7, cols: 3, rows: 2 },
    ],
  })
  range(k, { u: [0, 6.85], v: [9.6, 12.7], look: look[0], along: 'u', eaves: [5, 3.7], ridge: 5.1, at: 9.75, ends: ['plain', 'plain'], over: [0, 0.2], skip: ['front'], sashes: { left: [{ x: 1.6, w: 0.9, low: 1, top: 2.5, cols: 2, rows: 1 }], back: [{ x: 1.7, w: 1, low: 1, top: 2.5, cols: 2, rows: 1 }, { x: 4.8, w: 1, low: 1, top: 2.5, cols: 2, rows: 1 }] } }) // prettier-ignore
}

/** Section through the slates of house i, from behind the parapet to the rear wall. */
const section = (i: number): Vec2[] => {
  const p = tops[i]
  return i === 1
    ? [[0.28, p - 0.25], [5, 9.75], [10.4, 6.3]] // prettier-ignore
    : [[0.28, p - 0.25], [1.7, i ? 9 : 8.3], [4.9, i ? 9.6 : 8.85], [10.4, 6.2]] // prettier-ignore
}

function house(k: Kit, i: number) {
  const [l, r] = [rest[i], rest[i + 1]],
    w = r - l,
    p = tops[i],
    mine = look[i + 1],
    last = i === 3,
    f = rowFlights[i],
    x = f.x - l
  const wide = last ? 0.78 : 0.9,
    spring = last ? 3.15 : 3.05
  const way: Door = last ? { x, w: wide, foot: floor, top: spring } : archedDoor(x, wide, floor, spring, 0.43)
  const sash = last ? 1.0 : 3.35
  const sashes: Sash[] = [
    { x: sash, w: last ? 0.9 : 1.15, low: 1.78, top: 3.4, cols: 3, rows: 2 },
    { x: last ? 1.7 : x, w: 0.95, low: 4.45, top: 5.95, cols: 3, rows: 2 },
    { x: last ? 4.12 : sash, w: 0.95, low: 4.45, top: 5.95, cols: 3, rows: 2 },
    { x: sash, w: 1, low: 0.25, top: 0.86, cols: 3, rows: 1, head: 'none' },
  ]
  // The yard doors of No 10 stand on the pavement.
  const yard: Door = { x: 4.1, w: 1.72, foot: 0.02, top: 2.72 }
  front(k, [l, 0], [r, 0], p, mine, {
    sashes,
    doors: last ? [way, yard] : [way],
    more: () => {
      parapet(k, w, p - 0.9, p, mine.brick)
      k.box(w / 2, p - 0.5, 0.02, w, 0.08, 0.07, 'stock:#b3a27c')
      const holes = [sashes[3], { x, w: wide, low: floor, top: spring }, { ...yard, low: yard.foot }]
      overcoat(k, [0, last ? 3 : w], [-0.6, 1.66], holes, whitewash)
      if (last) {
        door(k, { x, w: wide, foot: floor, top: spring - 0.3, paint: blue, light: 0.28, style: 'four' })
        skew(k, x, spring, wide)
        pediment(k, yard)
      } else {
        door(k, { x, w: wide, foot: floor, top: spring, paint: ['#22262b', '#5a2a26', '#24324a'][i], fan: 0.42, style: i % 2 ? 'four' : 'six' }) // prettier-ignore
        for (const s of [-1, 1]) k.box(x + s * 0.57, spring + 0.02, 0.03, 0.26, 0.08, 0.09, cream)
      }
      flightOf(k, { ...f, x })
      k.at(-l, 0, 0, 0, () => {
        const [a, b] = rowAreas[i]
        railings(k, [[a, 0], [a, 1.1], [b, 1.1], [b, 0.0]], { curb: 'stone:#a39b8b' }) // prettier-ignore
      })
      downpipe(k, 0.1, p - 0.95, 0, iron)
    },
  })
  const line = section(i)
  sectionRoof(k, [l, r], line, slates)
  // Party walls stand a little over the slates.
  for (const [u, side] of [[l, -1], [r, 1]] as const) endWall(k, u, side, [[0, p - 0.3], ...line.map(([v, y]): Vec2 => [v, y + 0.05])], mine, i || side > 0 ? 5.2 : 4.5) // prettier-ignore
  const rear = { ...mine, brick: coat('gault:#b5a27a') }
  front(k, [r, 10.4], [l, 10.4], line.at(-1)![1] - 0.02, rear, {
    sashes: [
      { x: 1.4, w: 0.95, low: 4.2, top: 5.6, cols: 3, rows: 2 },
      { x: 3.7, w: 0.95, low: 4.2, top: 5.6, cols: 3, rows: 2 },
      { x: 1.4, w: 1.05, low: 1.2, top: 2.9, cols: 3, rows: 2 },
      { x: 3.7, w: 1, low: 0.2, top: 2.4, cols: 2, rows: 1 },
    ],
    more: () => k.box(w / 2, line.at(-1)![1] - 0.05, 0.1, w, 0.1, 0.12, '#24282a'),
  })
  const v = i === 1 ? 1.35 : 0.62
  const at = last ? [1.75] : [w * 0.28, w * 0.72]
  for (const u of at)
    dormer(k, l + u, v, i === 1 ? 7.05 : p + 0.1, { w: 1.1, h: 1.25, deep: 1.7, casement: true })
  stack(k, { u: [l - 0.35, l + 0.35], v: [4.2, 5.6], foot: 7, top: line[line.length - 2][1] + 1.25, brick: sooty, flare: 0.09, pots: 4, high: 0.5 }) // prettier-ignore
}

function skew(k: Kit, x: number, y: number, w: number) {
  k.box(x, y + 0.13, 0.015, w + 0.2, 0.26, 0.04, 'brick:#a5644c')
}

/** Blue yard doors with glazed upper panels in a white surround with a small gable. */
function pediment(k: Kit, { x, w, top }: Door) {
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.09), top / 2 + 0.05, 0.05, 0.2, top + 0.1, 0.14, cream)
  k.box(x, top + 0.09, 0.06, w + 0.5, 0.13, 0.2, cream)
  const half = w / 2 + 0.2,
    rise = 0.42,
    run = Math.hypot(half, rise)
  k.tri([x - half, top + 0.15, 0.05], [x + half, top + 0.15, 0.05], [x, top + 0.15 + rise, 0.05], '#d9d5c9')
  for (const s of [-1, 1]) k.box(x + (s * half) / 2, top + 0.17 + rise / 2, 0.08, run, 0.1, 0.18, cream, 0, 0, -s * Math.atan2(rise, half)) // prettier-ignore
  k.box(x, top - 0.2, -0.13, w, 0.4, 0.06, '#3a7cc0')
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    k.box(u, 1.18, -0.15, w / 2 - 0.015, 2.28, 0.06, blue)
    k.box(u, 1.62, -0.115, w / 2 - 0.2, 1.12, 0.02, 'glass:#8fa6ab')
    k.box(u, 1.62, -0.1, 0.03, 1.12, 0.02, blue)
    k.box(u, 1.62, -0.1, w / 2 - 0.2, 0.03, 0.02, blue)
    for (let i = 0; i < 4; i++)
      k.box(u + (i / 4 - 0.375) * (w / 2 - 0.2), 0.55, -0.112, 0.02, 0.8, 0.02, '#28609c')
    k.box(x + s * 0.09, 1.15, -0.09, 0.03, 0.16, 0.05, 'metal:#b39a5c')
  }
}

export default {
  id: terrace.id,
  name: '10 to 18 Newmarket Road',
  view: [1034.2, -461, 1030.6, -449.8, 4],
  eaves: 7,
  roofRise: 2.6,
  mass: (k) => {
    placed(k, terrace, () => {
      cornerHouse(k)
      for (let i = 0; i < 4; i++) house(k, i)
    })
    return true
  },
} satisfies BuildingDetail
