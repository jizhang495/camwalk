import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { curvedShelter } from '../girtonGarden'
import { kerb, low, stripe, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import plan, {
  angle,
  barrier,
  bay,
  bollards,
  cars,
  cornerPost,
  cover,
  lamps,
  pitch,
  wallAngle,
  west,
} from './plans/shireForecourt'

// Stephen Craven, 27 April 2024. https://www.geograph.org.uk/photo/7796869
// The gully, black post and first lamp fix the corner on the near side of
// the photograph. Widths, occupancy and the far kerb are estimates.
const worn = 'marking:#a6a28b',
  grey = 'metal:#929692',
  iron = 'enamel:#2e302d'

function forecourt(k: Kit) {
  // The mapped private parking surface w127815624 spans both sides of the
  // drive. Retain the service ribbons where they run on beyond its edge.
  pave(
    k,
    [
      [-284.53, -1014.85],
      [-278.12, -1002.04],
      [-270.05, -1005.7],
      [-266.52, -1013.18],
      [-247.13, -1021.41],
      [-260.33, -1041.27],
    ],
    -0.014,
    'asphalt:#978e80'
  )
  const corner = [
    bay(-2.24, -4.92),
    bay(-2.24, -2),
    bay(-2.11, -1.35),
    bay(-1.79, -0.82),
    bay(-1.25, -0.38),
    bay(-0.65, -0.1),
    bay(0, 0),
  ]
  const foot = [
    bay(14, 0),
    west(-1, 3.24),
    west(15.9, 3.24),
    west(18, 3.6),
    west(22.5, 3.47),
    west(35, 2.62),
    west(40, 2.3),
  ]
  // Flare into the permissive branch w378294934 at the bend. Return to
  // the 3.6 m service ribbon just beyond the south corner of the building.
  pave(
    k,
    [
      bay(-8.7, -6.2),
      bay(-2.9, -7.65),
      ...corner.slice(1),
      ...foot,
      west(45.5, 3.18),
      west(45.5, 6.66),
      west(40, 8.07),
      west(1, 9.34),
      bay(8.9, 5.72),
      bay(-5, 6.2),
      bay(-7, 3.8),
    ],
    -0.009,
    'asphalt:#837c69'
  )
  // Flagstones turn around the car park and continue under the side stair.
  pave(k, [...corner, bay(0, -4.92)], 0.012, 'flags:#cfc097')
  pave(k, [...foot, west(40, -0.1), west(0, -0.1), west(-2.7, -0.1)], 0.012, 'flags:#c8bda7')
  terrain(k, () => {
    // Flush mouths for the bays, with low kerbs only alongside the walks.
    for (const line of [corner, foot])
      kerb(k, low({ line, lift: line.map(() => 1) }, 0.4), -1, false, 'pavement:#aea594')
    for (const r of [0.2, 0.36]) stripe(k, foot, r, 0.072, 'marking:#d5af46')
    stripe(k, [bay(-4, 3.36), bay(4.95, 2.29)], 0, 0.099, 'marking:#c7be9d', 3.14, 1.76)
    for (let i = 0; i <= 6; i++) stripe(k, [bay(i * pitch, -0.1), bay(i * pitch, -4.87)], 0, 0.047, worn)
    for (let i = 0; i <= 4; i++)
      stripe(k, [bay(4.15 + 2.5 * i, 5.15), bay(4.15 + 2.5 * i, 10.04)], 0, 0.047, worn)
    stripe(k, [bay(0, -0.1), bay(14, -0.1)], 0, 0.058, worn)
    stripe(k, [bay(4.15, 5.15), bay(14.15, 5.15)], 0, 0.058, worn)
    // Dark repairs and paired pale panels on the approach to the raised arm.
    const span = [west(6.7, 6.12), west(14, 5.92)]
    strip(k, span, -2.38, 2.51, -0.003, -0.003, 'asphalt:#5e564c')
    for (const r of [-1.22, 1.22])
      strip(k, [west(7.5, 6.1), west(13.2, 5.94)], r - 0.92, r + 0.92, 0.003, 0.003, 'asphalt:#bcb49e')
  })
  stand(k, bay(0.23, 0.25), angle, () => {
    k.box(0, -0.01, 0, 0.52, 0.022, 0.39, iron)
    for (let i = -3; i <= 3; i++) k.box(i * 0.067, 0.004, 0, 0.031, 0.009, 0.34, 'metal:#665d4e')
  })
}

function lantern(k: Kit, at: Vec2, index: number) {
  stand(k, at, -1.77, () => {
    const steel = 'metal:#c7c8bf'
    k.cyl(0, 0.56, 0, 0.062, 0.071, 1.26, steel, 8)
    k.cyl(0, 2.73, 0, 0.033, 0.052, 3.18, steel, 8)
    // The three narrow stays hold the reflector above a flared light.
    k.cyl(0, 4.25, 0, 0.105, 0.04, 0.13, grey, 10)
    k.cyl(0, 4.464, 0, 0.15, 0.105, 0.3, 'glass:#e3e5da', 10)
    for (const turn of [0, 2.094, 4.189])
      k.at(0, 0, 0, turn, () => k.rod(0, 4.28, 0.1, 0, 4.62, 0.18, 0.009, steel, 5))
    k.cyl(0, 4.63, 0, 0.304, 0.26, 0.026, grey, 16)
    k.cyl(0, 4.66, 0, 0.092, 0.31, 0.035, steel, 16)
    if (index > 1) return
    // Keep the parking symbol. Permit terms and prices are indistinct.
    const w = index ? 0.29 : 0.46
    k.box(0, 2.58, 0.078, w, 0.59, 0.035, 'enamel:#e3e3d9')
    k.box(0, 2.44, 0.102, w - 0.03, 0.24, 0.017, 'enamel:#264a82')
    k.sign(0, 2.44, 0.115, 0.2, 0.2, 'P', 'transparent', '#faf8e8', 0, { font: 'Arial,sans-serif' })
    if (!index) k.box(0, 2.6, 0.102, 0.43, 0.048, 0.017, 'enamel:#a53842')
  })
}

function furniture(k: Kit) {
  stand(k, cornerPost, angle, () => k.cyl(0, 0.45, 0, 0.056, 0.062, 1.06, iron, 10))
  for (const [i, at] of bollards.entries())
    stand(k, at, wallAngle, () => {
      const tint = i === 1 ? 'castConcrete:#d2cdba' : 'castConcrete:#807965'
      k.cyl(0, 0.26, 0, 0.077, 0.091, 0.67, tint, 10)
      k.cyl(0, 0.55, 0, 0.082, 0.082, 0.047, 'metal:#c2bda9', 10)
      k.cyl(0, 0.62, 0, 0.076, 0.084, 0.08, iron, 10)
    })
  for (const [i, at] of lamps.entries()) lantern(k, at, i)
  // Park the arm upright on the pavement edge, clear of the circulation lane.
  stand(k, barrier, wallAngle, () => {
    k.box(0, 0.45, 0, 0.48, 1, 0.37, 'enamel:#e1a82e')
    k.box(0, 0.96, 0, 0.5, 0.055, 0.38, grey)
    k.cyl(0, 0.83, 0.205, 0.104, 0.104, 0.08, iron, 10, Math.PI / 2)
    for (let i = 0; i < 13; i++)
      k.box(0, 1.03 + 0.3 * i, 0.235, 0.095, 0.3, 0.058, i % 2 ? 'enamel:#b23d32' : 'enamel:#f3efe3')
  })
}

// A sparse lower fork over the bend. The April photograph catches a few
// hanging tips below the surveyed crown. Keep the sprays above the drive.
function lowFork(k: Kit) {
  const random = rng(7796869)
  const { tints } = foliage('#73843c')
  function limb(a: P3, b: P3, radius: number, sprays = 0) {
    k.rod(...a, ...b, radius, 'bark:#635441', 5)
    for (let i = 0; i < sprays; i++) {
      const t = (i + random()) / sprays
      const angle = i * 2.4 + random()
      const dx = Math.cos(angle) * 0.32
      const dz = Math.sin(angle) * 0.32
      const drop = random(0.27) - 0.1
      leafCard(
        k,
        (u, v) => [
          a[0] + (b[0] - a[0]) * t + dx * v - dz * u * 0.24,
          a[1] + (b[1] - a[1]) * t - drop * v + 0.031 * u,
          a[2] + (b[2] - a[2]) * t + dz * v + dx * u * 0.24,
        ],
        tints[i % tints.length]
      )
    }
  }
  const bend: P3 = [1.78, 5.91, 1.96]
  const fork: P3 = [3.12, 5.61, 3.64]
  const near: P3 = [3.89, 5.28, 4.93]
  const tip: P3 = [4.05, 4.95, 5.41]
  const far: P3 = [2.12, 5.21, 6.26]
  limb([0.61, 4.75, -0.14], bend, 0.093)
  limb(bend, fork, 0.063)
  limb(fork, near, 0.031)
  limb(near, tip, 0.014, 9)
  limb(tip, [5.16, 4.6, 5.47], 0.007, 8)
  limb(near, [3.31, 4.79, 6.45], 0.013, 18)
  limb(fork, far, 0.024)
  limb(far, [2.68, 4.86, 7], 0.008, 10)
  limb(far, [1.81, 4.78, 7.13], 0.011, 9)
}

export default {
  *paint(k) {
    forecourt(k)
    yield
    furniture(k)
    yield
    rigid(k, k.ground(...cover), () => k.at(cover[0], 0, cover[1], angle, () => curvedShelter(k, 5.1, 2.14)))
    const [x, z] = plan.trees[0]
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => lowFork(k)))
    yield* paintYard(k, { cars })
  },
} satisfies Place
