import type { Kit } from '../kit'
import { escalatorBank } from './courtFurniture'
import { libraryWell } from './libraryDeck'
import { libraryLiftHall } from './libraryLift'
import { libraryFloorFinish } from './libraryFloor'
import {
  libraryBase,
  libraryEscalators,
  libraryFloor,
  libraryHeights,
  libraryLevels,
  libraryLift,
} from './libraryPlan'
import { libraryWalls } from './libraryWalls'
import { liftDepth, liftWidth } from './liftPlan'
import { libraryStairs } from './libraryStairs'

const rail = 'metal:#bdc8cd'
const silver = 'metal:#9faeb7'
const pane = 'plateGlass:#bcd5de'
const white = '#ecece8'

// Glazed level guard looking into the well. The darker handrails travel
// with the two narrow up escalators and can be seen through the sides.
function guard(k: Kit, length: number, thickness: number) {
  k.box(0, -thickness / 2, 0, length, thickness, 0.076, white)
  k.box(0, 0.048, 0, length, 0.096, 0.078, silver)
  k.box(0, 0.568, 0, length, 0.975, 0.018, pane)
  k.rod(-length / 2, 1.061, 0, length / 2, 1.061, 0, 0.028, rail, 8)
  const n = Math.ceil(length / 1.52)
  for (let j = 0; j <= n; j++) {
    const x = length * (j / n - 0.5)
    k.box(x, 0.564, 0, 0.036, 1.01, 0.045, rail)
    for (const y of [0.19, 0.946]) k.box(x, y, 0, 0.095, 0.036, 0.054, silver)
  }
}

function well(k: Kit) {
  const { left, right, near, far } = libraryWell
  const length = right - left,
    width = far - near
  const x = (left + right) / 2,
    s = (near + far) / 2
  // Seal the space below the first belt above the ground-floor shops.
  k.box(x, libraryFloor - 0.043, -s, length, 0.054, width, '#344f85')
  for (const [i, y] of libraryHeights.entries()) {
    const depth = i ? 0.22 : 0.07
    for (const side of [-1, 1]) {
      k.at(x, y, -s + side * (width / 2 + 0.039), 0, () => guard(k, length, depth))
    }
    if (i !== 1) k.at(i === 0 ? right : left, y, -s, Math.PI / 2, () => guard(k, width, depth))
  }
}

export function libraryCore(k: Kit, night: boolean) {
  for (const level of libraryLevels)
    k.at(0, libraryBase(level), 0, 0, () => {
      k.later(() => libraryWalls(k, level, night))
      libraryFloorFinish(k, level)
    })
  k.box(
    libraryLift.x,
    libraryFloor - 0.18,
    -libraryLift.s - liftDepth / 2,
    liftWidth,
    0.02,
    liftDepth,
    '#323943'
  )
  libraryLiftHall(k)
  k.later(() => libraryStairs(k))
  k.later(() => well(k))
  for (const e of libraryEscalators) k.later(() => escalatorBank(k, e))
}
