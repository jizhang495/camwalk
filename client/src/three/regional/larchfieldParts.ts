import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { paintBlockPlan } from './homeBlockPaint'
import { foliage, leafCard, leafyShrub } from '../plants'
import { blockPlans, type Opening } from './homeBlockPlan'
import { toWorld } from './homePlan'
import { along } from './wallFrame'
import { glass, hole } from './wychfieldParts'

const white = '#ecebe6'
const paint = '#dbd5c7'

// Ground floor glazing and visible corners, after the two photographs,
// the room list and the 5.68 m living room on the plan for No. 8. This
// is a representative layout. The brochure gives no apartment key.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/FAn1mkNhII8ntQx_mkIGzzOI-Ik/Brochure/%5B0%5D/wOnoZxzLEE23okXtnChHbw.pdf
function lounge(k: Kit, right: boolean) {
  const s = right ? -1 : 1
  k.box(0, 0.026, -2.914, 3.938, 0.108, 5.612, '#ae8b66')
  k.box(0, 2.583, -2.914, 3.938, 0.088, 5.612, paint)
  k.box(s * 1.357, 1.3, -5.747, 1.246, 2.497, 0.096, '#c8c1b4')
  k.box(-s * 1.712, 1.3, -5.747, 0.535, 2.497, 0.096, '#d2ccbf')
  k.box(-s * 0.348, 2.343, -5.747, 2.34, 0.426, 0.178, paint)
  for (const side of [-1, 1]) {
    k.box(side * 1.902, 1.298, -2.913, 0.13, 2.491, 5.622, paint)
    k.box(side * 1.121, 1.24, -0.238, 0.321, 2.356, 0.152, right ? '#b6ac99' : '#909889')
  }
  // Sofa with a folded throw opposite the plant stand.
  const upholstery = right ? '#767977' : '#525759'
  k.box(-s * 1.218, 0.284, -2.825, 1.017, 0.405, 2.595, upholstery)
  k.box(-s * 1.629, 0.639, -2.809, 0.22, 0.573, 2.544, upholstery)
  for (const z of [-1.574, -4.042]) k.box(-s * 1.16, 0.466, z, 1.024, 0.485, 0.195, upholstery)
  for (const z of [-1.99, -2.776, -3.567])
    k.box(-s * 1.088, 0.513, z, 0.791, 0.175, 0.759, right ? '#878881' : '#676d6e')
  k.box(-s * 1.179, 0.726, -1.589, 0.595, 0.057, 0.28, right ? '#536f80' : '#d5a436')
  k.box(s * 1.542, 0.47, -2.882, 0.479, 0.801, 2.057, '#845738')
  k.box(s * 1.54, 0.886, -2.882, 0.535, 0.052, 2.091, '#a17554')
  for (const z of [-2.164, -2.93]) {
    k.cyl(s * 1.508, 1.027, z, 0.135, 0.091, 0.225, '#aa8d65', 8)
    leafyShrub(k, [s * 1.508, 1.317, z], 0.426, 0.495, foliage('#627e44'), { cards: 13, size: 0.127 })
  }
  // Two small nesting tables and the plant pots in the return view.
  for (const [z, h] of [
    [-2.243, 0.401],
    [-2.782, 0.518],
  ]) {
    k.box(0, h, z, 0.582, 0.039, 0.519, h < 0.5 ? '#dcd7ce' : '#413c32')
    for (const x of [-0.262, 0.262])
      for (const d of [-0.235, 0.235])
        k.box(x, (h + 0.058) / 2, z + d, 0.021, h - 0.083, 0.019, 'metal:#987b4c')
    k.cyl(0, h + 0.127, z, 0.118, 0.087, 0.213, '#bba681', 8)
    const g = foliage(h < 0.5 ? '#808944' : '#396046')
    for (let j = 0; j < 12; j++) {
      const a = j * 2.398
      leafCard(
        k,
        (u, v) => [
          Math.cos(a) * v * 0.135 - Math.sin(a) * u * 0.059,
          h + 0.217 + v * (h < 0.5 ? 0.146 : 0.328),
          z + Math.sin(a) * v * 0.135 + Math.cos(a) * u * 0.059,
        ],
        g.tints[j % 4]
      )
    }
  }
  // The opening behind the sofa frames the smaller light beyond.
  k.box(-s * 0.504, 0.064, -6.634, 2.823, 0.101, 1.947, '#aa896c')
  k.box(-s * 0.504, 2.471, -6.634, 2.823, 0.107, 1.938, paint)
  k.box(-s * 0.534, 1.251, -7.61, 2.799, 2.474, 0.117, '#cfc8b7')
  for (const x of [-1.863, 0.817]) k.box(s * x, 1.252, -6.62, 0.104, 2.416, 1.936, paint)
  k.box(-s * 0.457, 1.51, -7.526, 1.491, 1.458, 0.101, white)
  for (const x of [-0.833, -0.116]) k.box(s * x, 1.504, -7.466, 0.648, 1.282, 0.025, 'glass:#819181')
  k.box(-s * 0.445, 1.349, -7.441, 1.443, 0.055, 0.047, white)
  k.box(-s * 0.448, 0.862, -6.715, 1.263, 0.071, 0.561, '#795231')
  for (const x of [-0.956, 0.068]) k.box(s * x, 0.473, -6.709, 0.058, 0.737, 0.427, '#70503b')
  for (const z of [-2.088, -2.708, -3.321]) {
    k.box(s * 1.291, 0.463, z, 0.036, 0.587, 0.561, '#9c7047')
    k.box(s * 1.258, 0.71, z, 0.036, 0.039, 0.168, 'metal:#98734d')
  }
  k.cyl(s * 1.371, 0.979, -1.182, 0.019, 0.017, 1.8, 'metal:#ac9681', 6)
  k.cyl(s * 1.371, 1.846, -1.182, 0.186, 0.091, 0.155, '#e5d9b1', 10)
}

function opening(k: Kit, o: Opening, right: boolean, corner: boolean) {
  const patio = o.letter === 'F'
  const light = hole(0, o.w, o.low, o.top - o.low)
  const clear = patio && corner
  // Render the patio lights with an asymmetric division and low transom.
  // Curtains close the smaller bedroom openings.
  glass(k, light, -0.108, {
    frame: white,
    lights: patio ? 1 : o.lights,
    bar: 0.061,
    bars: patio ? [0.323] : [],
    tint: clear ? 'plateGlass:#9aaead' : patio ? 'glass:#495754' : 'glass:#657675',
  })
  for (const x of [light.l, light.r]) k.box(x, (o.low + o.top) / 2, -0.045, 0.038, o.top - o.low, 0.138, white)
  k.box(0, o.top, -0.041, o.w + 0.038, 0.027, 0.134, white)
  k.box(0, o.low - 0.023, 0.016, o.w + 0.103, 0.049, 0.219, 'stone:#d7d6d1')
  if (!patio) {
    const side = right ? -1 : 1
    k.box(side * o.w * 0.372, (o.low + o.top) / 2, -0.101, o.w * 0.165, o.top - o.low - 0.132, 0.01, '#aaa999')
    return
  }
  const x = (right ? -1 : 1) * o.w * 0.137
  k.box(x, (o.top + o.low) / 2, -0.067, 0.066, o.top - o.low, 0.051, white)
  k.box(x + 0.057, 1.045, -0.02, 0.031, 0.186, 0.044, 'metal:#a3a39a')
  for (const y of [0.967, 1.121]) k.box(x + 0.038, y, -0.039, 0.067, 0.023, 0.039, 'metal:#a3a39a')
  if (clear) lounge(k, right)
}

// Use the original block's frames and survey datum. The ground windows
// are holes cut by the street study, so a closed entrance remains solid.
export function flats(k: Kit, { id }: Feature) {
  const plan = blockPlans.get(id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const { frame, volumes } = plan
  const wall = volumes[0].walls.find((w) => w.source.includes(2))!
  const p = toWorld(frame, wall.p),
    q = toWorld(frame, wall.q)
  along(k, p, q, (w) => {
    // A dark brick pier interrupts the white band beside the hedge.
    const north = id === 'w176193793'
    const finish = volumes[0].options.finishes!.d
    k.box(north ? w - 0.471 : 0.471, 3.87, 0.022, 0.941, 8.339, 0.113, coat(finish).tint)
    for (const o of wall.openings) {
      if (o.floor) continue
      const right = o.x > w / 2
      const corner = right === (id === 'w192966813')
      k.at(o.x, 0, 0, 0, () => opening(k, o, right, corner))
    }
  })
}
