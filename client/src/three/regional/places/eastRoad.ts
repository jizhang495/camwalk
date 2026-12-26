import type { Kit } from '../../kit'
import { guardRail } from '../graftonFittingsParts'
import { letterBox } from '../millFixtures'
import { signal } from '../parkStreetGround'
import { bikes, column, railFence, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { apron, guard, hoops, lamps, phones, pillarBox, rail, shrubs, signals } from './plans/eastRoad'

// Furniture and planting of East Road. plans/eastRoad.ts has the sources.
const steel = 'metal:#9aa0a2'

/** Hoop of bent tube along local Z. */
function hoop(k: Kit) {
  for (const s of [-1, 1]) k.rod(0, -0.1, s * 0.37, 0, 0.72, s * 0.37, 0.024, steel, 7)
  for (const s of [-1, 1]) k.rod(0, 0.72, s * 0.37, 0, 0.79, s * 0.3, 0.024, steel, 7)
  k.rod(0, 0.79, -0.3, 0, 0.79, 0.3, 0.024, steel, 7)
}
/** Grey telephone kiosk with glass on two sides under a rounded red cap. */
function phone(k: Kit) {
  const grey = 'metal:#6d7174',
    red = 'enamel:#c3372b'
  k.box(0, 0.03, 0, 0.92, 0.14, 0.92, 'stone:#8d8a84')
  for (const x of [-0.41, 0.41]) for (const z of [-0.41, 0.41]) k.box(x, 1.05, z, 0.07, 2, 0.07, grey)
  for (const x of [-0.41, 0.41]) {
    k.box(x, 1.2, 0, 0.012, 1.5, 0.75, 'plateGlass:#a9bcc0')
    k.box(x, 0.34, 0, 0.03, 0.22, 0.75, grey)
  }
  k.box(0, 1.05, -0.41, 0.75, 1.96, 0.05, grey)
  k.box(0, 2.1, 0, 0.94, 0.16, 0.94, grey)
  k.cyl(0, 2.25, 0, 0.44, 0.48, 0.16, red, 18)
  k.cyl(0, 2.38, 0, 0.26, 0.44, 0.1, red, 18)
  k.box(0, 1.32, -0.31, 0.34, 0.56, 0.16, 'metal:#8c9294')
  k.box(-0.12, 1.36, -0.21, 0.06, 0.24, 0.05, '#1b1c1d')
}

export default {
  *paint(k) {
    pave(k, apron, -0.012, 'pavement:#b3aea4')
    for (const { at, yaw } of lamps) column(k, at, yaw, 9.2)
    yield
    railFence(k, rail, 0.75)
    for (const line of guard) {
      guardRail(k, line)
      yield
    }
    for (const { at, yaw } of signals)
      for (const turn of [0, Math.PI]) stand(k, at, yaw + turn, () => signal(k))
    yield
    for (const { at, yaw } of phones) stand(k, at, yaw, () => phone(k))
    stand(k, pillarBox.at, pillarBox.yaw, () => letterBox(k, false))
    for (const { at, yaw } of hoops) stand(k, at, yaw, () => hoop(k))
    yield
    for (const { at, yaw, bike, kind } of hoops)
      if (bike) {
        // A bicycle leans on the right side of its hoop.
        bikes(k, [{ at: [at[0] + 0.14 * Math.cos(yaw), at[1] - 0.14 * Math.sin(yaw)], yaw, kind }])
        yield
      }
    for (const [i, bush] of shrubs.entries()) {
      shrub(k, ...bush)
      if (i % 4 === 3) yield
    }
  },
} satisfies Place
