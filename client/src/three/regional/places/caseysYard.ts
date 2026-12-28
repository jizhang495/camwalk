import { rigid, type Kit } from '../../kit'
import { blockPlans } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { gardenWall, sheet } from '../placeParts'
import { thicket } from '../ruralParts'
import { beds, east, point, yaw } from './plans/caseysYard'

// Street-side details of w171906799, drawn with the study in w4188078.
// Mr Ignavy, 27 October 2020 https://www.geograph.org.uk/photo/6660596
// N Chadwick, 16 February 2015 https://www.geograph.org.uk/photo/4372868
// Heights and finishes below the hedge are estimates. The photographed
// gates are private. Keep the openings beside the house passable.
const iron = 'enamel:#282829',
  cream = 'paintedStock:#d6cfbf'

function roofDetails(k: Kit) {
  // Dark inset under the main verge. Each course finishes at the rake.
  sheet(
    k,
    [
      [1.81, 8.55, 0.024],
      [5.17, 8.55, 0.024],
      [3.49, 9.78, 0.024],
    ],
    'plainClay:#48302a'
  )
  k.box(3.49, 8.55, 0.042, 3.28, 0.06, 0.06, 'matte:#49332c')
  // A coping and two flanking pots on the study's central stack.
  k.box(4.39, 10.79, -3.42, 1.02, 0.21, 0.86, 'stock:#826f5f')
  for (const side of [-1, 1]) {
    k.cyl(4.39 + side * 0.335, 11.09, -3.42, 0.107, 0.119, 0.41, '#714334', 7)
    k.cyl(4.39 + side * 0.335, 11.29, -3.42, 0.12, 0.12, 0.075, '#462e26', 7)
    // The small dormer projects its verge past both cheeks. Lead
    // returns across the base above the bottom courses of slate.
    const slope = -side * Math.atan2(1.24, 1.735)
    k.box(10.325 + side * 0.94, 8.7, -0.63, 2.34, 0.11, 0.34, '#443d38', 0, 0, slope)
    k.box(10.325 + side * 0.91, 8.61, -0.57, 2.28, 0.145, 0.2, '#d1c5ae', 0, 0, slope)
  }
  k.box(10.325, 6.92, -0.75, 3.56, 0.13, 0.22, 'metal:#4b4a4a')
}

function porch(k: Kit) {
  // Slender white posts under the hipped hood, behind the clipped hedge.
  for (const x of [0.76, 3.61, 6.72, 9.11, 11.56]) {
    k.box(x, 1.33, 0.94, 0.105, 2.83, 0.105, '#e2dfd7')
    k.box(x, 2.64, 0.94, 0.165, 0.17, 0.16, '#dfdcd2')
  }
  k.box(6.38, 2.71, 1.01, 11.58, 0.1, 0.16, '#d2cdc3')
  k.box(6.38, 3.68, 0.018, 9.41, 0.1, 0.1, 'plainClay:#8d533d')

  // White side arch and blue gate folded into the reveal.
  for (const x of [-1.39, -0.045]) k.box(x, 1.28, 0.18, 0.17, 2.78, 0.28, cream)
  k.box(-0.72, 2.6, 0.18, 1.53, 0.23, 0.28, cream)
  for (const side of [-1, 1]) {
    k.box(-0.72 + side * 0.415, 2.82, 0.18, 0.9, 0.13, 0.39, '#d4c9af', 0, 0, -side * 0.265)
  }
  sheet(
    k,
    [
      [-1.47, 2.71, 0.32],
      [0.03, 2.71, 0.32],
      [-0.72, 2.92, 0.32],
    ],
    cream
  )
  k.box(-1.39, 1.09, 0.82, 0.08, 2.2, 1.03, 'matte:#43626a')
  for (const y of [0.19, 1.15]) k.box(-1.33, y, 0.84, 0.04, 0.06, 1.08, iron)
  for (let i = 0; i < 8; i++) k.box(-1.31, 0.66, 0.36 + i * 0.14, 0.03, 1.37, 0.03, iron)
  // A climber turns over the portal, above the open side passage.
  for (const side of [-1, 1]) {
    k.ball(-0.72 + 0.68 * side, 2.44, 0.47, 0.26, 0.49, 0.3, 'foliage:#435334')
    k.ball(-0.72 + 0.38 * side, 2.81, 0.48, 0.48, 0.26, 0.29, 'foliage:#465a37')
  }
}

function yardGate(k: Kit) {
  const wood = 'matte:#392c27'
  for (const x of [-1.02, 1.02]) {
    k.box(x, 1.04, 0, 0.16, 2.24, 0.16, 'matte:#4c4039')
    k.box(x, 2.16, 0, 0.19, 0.08, 0.19, 'matte:#413730')
  }
  k.box(0, 1, 0, 1.92, 1.93, 0.1, wood)
  for (let i = -5; i <= 5; i++) k.box(i * 0.17, 1, 0.053, 0.013, 1.93, 0.01, '#271e19')
  for (const y of [0.32, 1.68]) k.box(0, y, -0.06, 1.94, 0.105, 0.065, 'matte:#4a3830')
  k.box(0, 1.34, 0.072, 0.65, 0.32, 0.04, 'stone:#c4b296')
  k.box(0, 1.34, 0.097, 0.4, 0.075, 0.016, '#63574e')
}

export default {
  *paint(k) {
    const { datum, frame } = blockPlans.get('w171906799')!
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, yaw, () => {
        roofDetails(k)
        porch(k)
      })
    )
    yield
    for (const [left, right, high] of beds) {
      gardenWall(k, [point(left, 1.36), point(right, 1.36)], 0.5, 'stock:#a69379', 'stone:#9f957f')
      thicket(k, [point(left + 0.19, 1.01), point(right - 0.19, 1.01)], 0.57, high, {
        rough: 0.065,
        size: 0.39,
        sprays: 6,
        core: ['#384b31', '#354329', '#415132'],
        tints: ['#8b9d6a', '#74835e', '#634c37', '#768c5a'],
      })
      yield
    }
    const [x, z] = point(14.795, 1.06)
    rigid(k, k.ground(...east[0]), () => k.at(x, 0, z, yaw, () => yardGate(k)))
  },
} satisfies Place
