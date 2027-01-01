import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { lockups } from '../carisbrookeCourts'
import { blockPlans } from '../homeBlockPlan'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { rows, shrubs, table, yard, yaw } from './plans/carisbrookeCourts'

// The driveway at the bend has two surfaces. A warm aggregate slab
// ends at a dark, oblique joint against the paler garage apron.
// https://street.co.uk/platform/properties/2bbb249f-b2e7-4939-8641-8eaedf6a91c3
function bend(k: Kit) {
  const a: Vec2 = [-536, -2226.09],
    b: Vec2 = [-515.005, -2210.408]
  pave(
    k,
    [[-532.9, -2229.6], [-513.6, -2215], [-512.272, -2214.021], b, a],
    0.009,
    'aggregate:#b19b82',
    gravelUV
  )
  pave(k, [a, b, [-517.461, -2207.162], [-519.5, -2208.7], [-539.2, -2222.9]], 0.009, 'asphalt:#b3aaa1')
  pave(k, [a, b, [-515.077, -2210.315], [-536.09, -2225.98]], 0.014, 'asphalt:#655e54')
  // Tarmac widens in front of the grass island at the service turn.
  // The cover sits in this apron, between the kerb and the pavement.
  pave(
    k,
    [
      [-536.809, -2233.974],
      [-535.175, -2231.797],
      [-538.227, -2228.376],
      [-538.572, -2227.982],
      [-539.839, -2228.712],
      [-539.873, -2229.985],
    ],
    0.012,
    'asphalt:#666160'
  )
  // Low segmented kerb returns to the opening at the grass verge.
  along(
    k,
    [
      [-535.175, -2231.797],
      [-538.227, -2228.376],
    ],
    1.12,
    (w) => {
      k.box(0, -0.037, 0, w - 0.013, 0.25, 0.17, 'stone:#827b70')
    }
  )
  terrain(k, () =>
    k.at(-538.31, 0, -2229.71, -0.647, () => {
      k.box(0, -0.055, 0, 0.69, 0.15, 0.51, 'metal:#47443b')
      for (let i = -3; i <= 3; i++) {
        for (let j = -2; j <= 2; j++) {
          const x = i * 0.089,
            z = j * 0.089
          for (const d of [-0.032, 0.032]) {
            k.tri([x - d, 0.025, z], [x, 0.025, z + d], [x + d, 0.025, z], 'metal:#777367')
          }
        }
      }
    })
  )
}

// The service ends of w126289971 and w929225844 meet on a narrower
// section of concrete. Follow the staggered faces all the way to the
// shutters, tapering to leave w89902875 clear at Chatsworth Avenue.
function easternCourt(k: Kit) {
  pave(
    k,
    [
      [-489.5, -2208.8],
      [-466.8, -2239.3],
      [-470, -2241.8],
      [-464.4, -2249.3],
      [-457.9, -2245.7],
      [-464.1, -2237.1],
      [-460, -2234.1],
      [-475.1, -2214],
      [-477.39, -2213],
      [-480.47, -2211.3],
      [-484.79, -2205.3],
    ],
    0.009,
    'asphalt:#b8ada0'
  )
}

// The lawn is open right up to the casements. The paired folding
// chairs, clipped shrubs, aerial and square inspection cover are visible
// in the two sale views. The chairs need not still be in this position.
// https://www.rightmove.co.uk/house-prices/details/94ebcf16-4219-4afd-aa14-574c62c427a7
function chairs(k: Kit) {
  const [x, z] = table
  const black = 'metal:#393732',
    slat = 'weatheredOak:#947759'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      for (const s of [-1, 1]) {
        for (const v of [-0.225, 0.225]) k.rod(s * 0.226, 0.011, v, -s * 0.226, 0.72, v, 0.012, black, 5)
        k.at(s * 0.647, 0, 0, (-s * Math.PI) / 2, () => {
          for (const u of [-0.185, 0.185]) {
            k.rod(u, 0.008, -0.228, u, 0.445, 0.18, 0.012, black, 5)
            k.rod(u, 0.008, 0.207, u, 0.841, -0.298, 0.012, black, 5)
          }
          for (let i = -2; i <= 2; i++) k.box(0, 0.451, i * 0.077, 0.389, 0.027, 0.066, slat)
          for (const h of [0.738, 0.82]) k.box(0, h, 0.216 - 0.61 * h, 0.389, 0.049, 0.024, slat)
        })
      }
      for (let i = -3; i <= 3; i++) k.box(0, 0.73, i * 0.085, 0.594, 0.025, 0.073, slat)
    })
  )
}

function garden(k: Kit) {
  const { frame, datum } = blockPlans.get('w1005437513')!
  for (const [i, [x, z, w, h, colour]] of shrubs.entries()) {
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], w, h, foliage(colour), { seed: 72 + i, cards: 84 }))
  }
  const [x, z] = toWorld(frame, [12.21, -3.95])
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.007, 0, 0.949, 0.036, 0.77, 'stone:#c2bdac')
      k.box(0, 0.032, 0, 0.814, 0.019, 0.68, 'metal:#5d4638')
    })
  )
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, yaw, () => {
      const iron = 'metal:#403d3a'
      k.cyl(13.278, 2.67, 0.06, 0.042, 0.042, 5.35, 'enamel:#e2dac7', 7)
      k.rod(13.278, 5.312, 0.06, 13.278, 5.436, 0.211, 0.042, 'enamel:#e2dac7', 7)
      k.cyl(13.637, 5.45, -0.779, 0.018, 0.019, 3.032, iron, 6)
      for (const h of [4.1, 4.85]) k.box(13.572, h, -0.779, 0.188, 0.049, 0.043, iron)
      for (const h of [6.634, 6.937]) k.box(13.637, h, -0.344, 0.018, 0.018, 1.107, iron)
    })
  )
}

export default {
  homes: lockups(rows),
  *paint(k) {
    bend(k)
    yield
    easternCourt(k)
    yield
    garden(k)
    yield
    chairs(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
