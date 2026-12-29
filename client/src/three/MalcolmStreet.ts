import type { Feature } from '../geo'
import { surveyHeight } from '../geo/heights'
import { foundationLevel } from './foundations'
import type { Kit } from './kit'
import { malcolmHouse, type MalcolmHouse } from './regional/malcolmHouses'

// Historic England 1347815, Malcolm Street conservation area appraisal.
// https://historicengland.org.uk/listing/the-list/list-entry/1347815
// https://www.greatercambridgeplanning.org/media/mvcnbknb/malcolm-street.pdf
// South-facing views by John Sutton, March 2021 and May 2023, show how little
// of the dormers projects over the cornice and the two patterns of iron guard.
// https://commons.wikimedia.org/?curid=153224321
// https://commons.wikimedia.org/?curid=162700120
// The reverse view by Robert Lamb, 13 November 2021, shows the lower
// end stack, slate hip and the two six-pot groups behind it at Nos 16–18.
// https://www.geograph.org.uk/photo/7017908
type House = Pick<MalcolmHouse, 'number' | 'gable' | 'stacks'> & {
  /** Street left, street right, yard right, yard left. */
  corners: [number, number, number, number]
}

// One stack per party line. Pot counts hidden by the viewing angle are estimates.
// No. 25 owns the northern stack beside No. 24. No. 21 has two intermediate
// points along its flank walls and three bays across its wider front.
const houses: Record<string, House> = {
  w100322389: { number: 7, corners: [2, 1, 0, 3], gable: 'right', stacks: [['left', 4]] },
  w100322397: { number: 8, corners: [1, 0, 3, 2], stacks: [['left', 4]] },
  w100322395: { number: 9, corners: [1, 0, 3, 2], stacks: [['left', 4]] },
  w100322394: { number: 10, corners: [1, 0, 3, 2], stacks: [['left', 4]] },
  w100322391: { number: 11, corners: [1, 0, 3, 2], gable: 'left', stacks: [['left', 3]] },
  w100322362: { number: 16, corners: [3, 0, 1, 2], gable: 'right', stacks: [['right', 4]] },
  w100322364: { number: 17, corners: [2, 3, 0, 1], stacks: [['right', 6]] },
  w100322363: { number: 18, corners: [2, 3, 0, 1], gable: 'left', stacks: [['right', 6]] },
  w100322372: { number: 19, corners: [0, 1, 2, 3], gable: 'right', stacks: [['right', 4]] },
  w100322368: { number: 20, corners: [0, 1, 2, 3], stacks: [['right', 4]] },
  w100322366: { number: 21, corners: [0, 1, 3, 4], stacks: [['right', 5]] },
  w100322369: { number: 22, corners: [3, 2, 1, 0], stacks: [['right', 5]] },
  w100322370: { number: 23, corners: [3, 2, 1, 0], stacks: [['right', 4]] },
  w100322371: { number: 24, corners: [3, 2, 1, 0], stacks: [['right', 4]] },
}

const iron = 'metal:#252425'
const lime = '#efeadd'
const stock = ['stock:#f6fcfa:#a69f90:0.59', 'stock:#f3fef9:#aba597:0.58', 'stock:#ecf5ed:#aba492:0.61']

// Horizontal fit of the visible pot groups against the two views. Most
// west stacks stand beyond the ridge. The east stacks step at the bend.
const setbacks: Record<number, number> = {
  10: 3.82,
  11: 2.32,
  16: 4.18,
  17: 3.24,
  18: 3.49,
  19: 2.88,
  20: 3.13,
  21: 4.61,
}

// Raised elements register with the 46 mm frame and 56 mm meeting rail
// in the procedural sash. The glazing and both leaves sit behind the reveal.
function glaze(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box(x, y, z + 0.008, w, h, 0.024, 'sash:#d7d5d3')
  for (const s of [-1, 1]) k.box(x + (s * (w - 0.046)) / 2, y + 0.023, z + 0.033, 0.046, h - 0.046, 0.05, lime)
  k.box(x, y + h / 2 - 0.023, z + 0.033, w - 0.092, 0.046, 0.05, lime)
  // The lower rail extends to the sill, 23 mm below the opening.
  k.box(x, y - h / 2 + 0.011, z + 0.033, w, 0.07, 0.05, lime)
  k.box(x, y, z + 0.036, w - 0.092, 0.056, 0.05, lime)
}

// Straight rails on most sills, deep flower guards with a curled lip on
// the nearer pair in the west row and the run approaching the east corner.
function guard(k: Kit, x: number, sill: number, n: number) {
  const cage = n === 7 || n === 8 || n === 19 || n === 20 || n === 23
  const high = cage ? 0.425 : 0.26,
    front = cage ? 0.275 : 0.192,
    count = cage ? 10 : n === 21 ? 8 : 3
  for (const h of [0.055, high]) {
    k.box(x, sill + h, front, 1.23, 0.021, 0.024, iron)
    for (const s of [-1, 1]) k.box(x + s * 0.605, sill + h, front / 2, 0.021, 0.021, front, iron)
  }
  for (let i = 0; i <= count; i++) {
    const u = x + 1.21 * (i / count - 0.5)
    k.box(u, sill + high / 2, front, 0.015, high, 0.015, iron)
    if (cage) k.box(u, sill + high + 0.036, front + 0.04, 0.014, 0.014, 0.12, iron, -0.73)
  }
  if (cage) {
    k.box(x, sill + high + 0.072, front + 0.084, 1.23, 0.018, 0.018, iron)
    k.box(x, sill + 0.085, 0.134, 1.145, 0.17, 0.19, '#302c29')
  }
}

/** Only the mapped central stretch, leaving the Jesus Lane houses with their own painter. */
export function malcolmMass(k: Kit, b: Feature) {
  const house = houses[b.id]
  if (!house) return false
  const heights = surveyHeight(b.id)
  if (!heights) return false
  const { number: n, corners } = house
  // Level cornices along each run. The road rises around the turn at 18.
  // The ridge and upper roof break retain their individual survey datums.
  const datum = n < 16 ? 2.41 : n <= 18 ? 2.61 : 2.18
  return malcolmHouse(k, b, {
    ...house,
    shift: datum - foundationLevel(b),
    slope: heights.eaves,
    ridge: heights.ridge,
    central: {
      corners,
      tint: stock[n % stock.length],
      stack: setbacks[n] ?? (n < 16 ? 4.08 : 3.12),
      glaze,
      guard,
    },
  })
}
