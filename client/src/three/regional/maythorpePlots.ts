import { frameAt } from './solidSpans'
import type { Quad } from './yardPlan'

export type Row = [
  id: string,
  n: number | undefined,
  front: number,
  form: 'low' | 'high' | 'wide' | 'avenue',
  join?: 'left' | 'right',
]

// The party edge belongs to both footprints. Detached houses have
// four exposed walls. Leave unsurveyed numbers off the bend.
export const homes: Row[] = [
  ['w995663228', 26, 2, 'low', 'right'],
  ['w995663229', undefined, 2, 'low', 'left'],
  ['w995663230', undefined, 2, 'low'],
  ['w995663231', undefined, 3, 'wide'],
  ['w995663232', undefined, 3, 'wide'],
  ['w995663233', 14, 3, 'high', 'left'],
  ['w995663234', 16, 3, 'high', 'right'],
  ['w995663235', 2, 3, 'high'],
  ['w995663236', 4, 3, 'low', 'left'],
  ['w995663237', 6, 3, 'low', 'right'],
  ['w995663238', 8, 3, 'low', 'left'],
  ['w995663239', 10, 3, 'low', 'right'],
  ['w995663240', 12, 3, 'low'],
  ['w1165312469', 273, 3, 'avenue', 'right'],
  ['w1165312470', 275, 3, 'avenue', 'left'],
  ['w1165312471', 277, 3, 'avenue', 'right'],
  ['w1165312472', 279, 3, 'avenue', 'left'],
  ['w1165312473', 281, 3, 'avenue', 'right'],
  ['w1165312474', 283, 3, 'avenue', 'left'],
  ['w1165312475', 285, 3, 'avenue'],
  ['w1165312476', 287, 3, 'avenue'],
  ['w1165312477', 289, 3, 'avenue'],
]

export const avenue = frameAt([-909.1, 4239.9], Math.atan2(-28.6, 38.5))
export const eastern = frameAt([-859.8, 4276.4], Math.atan2(-28.2, 37.1))

// 257 and 271 are detached. The intervening houses follow the
// photographed pairs beyond the junction. Keep the four gaps gated.
const run = Math.hypot(28.6, 38.5)
const width = 5.189
const gap = (run - 8 * width) / 4
export const row = [0, 1, 3, 5, 7].flatMap((start, i) => {
  const x = start * width + i * gap
  const single = i === 0 || i === 4
  return Array.from({ length: single ? 1 : 2 }, (_, j) => {
    const a = x + j * width,
      b = a + width
    const ring: Quad = [avenue(a, 0), avenue(b, 0), avenue(b, -11.221), avenue(a, -11.221)]
    return { n: 257 + 2 * (start + j), a, b, ring, single }
  })
})

// The mapped north edge of w995663242 overlaps the carriageway by
// up to 41 cm. Keep the 6.22 m return and fit its closed doors to
// the straight kerb of Maythorpe Road, 4.12 m off the centre line.
// drawnWalls uses this same ring for the whole private garage row.
export const studios: Quad = [
  [-856.778, 4250.765],
  [-895.954, 4222.628],
  [-899.582, 4227.681],
  [-860.406, 4255.817],
]

export const stairStart = (4 * Math.hypot(37.3, 27.7)) / 7 + 0.718
const steps = frameAt([-849.8, 4263.5], Math.atan2(-27.7, 37.3))
export const stairRing: Quad = [
  steps(stairStart - 0.136, 0),
  steps(stairStart + 4.573, 0),
  steps(stairStart + 4.573, 1.124),
  steps(stairStart - 0.136, 1.124),
]
