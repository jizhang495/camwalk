import type { Feature } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { curtains } from '../clareHallParts'
import { paintBlockPlan } from '../homeBlockPaint'
import { blockPlans, type Opening } from '../homeBlockPlan'
import { coat } from '../homeFinish'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { picnicTable } from '../wolfsonFlatsParts'
import { glass, hole, pierced, white } from '../wychfieldParts'
import { picnic, south, yaw } from './plans/wolfsonFlats'

// A white sash with a dark sill and a light curtain behind it. The
// guide identifies kitchens and living rooms. The furnishing is an
// estimate and only the area visible from the garden is modelled.
function familyWindow(k: Kit, o: Opening, wall: string, [low, top]: number[]) {
  const { x, w } = o,
    h = hole(x, w, low, top - low)
  const colour = coat(wall)
  pierced(k, [h.l, h.r], [low, top], [h], colour.tint, 0.14, colour.gain)
  glass(k, h, -0.14, { bars: [0.52], bar: 0.063, frame: white, tint: 'plateGlass:#839399' })
  k.box(x, low - 0.034, -0.012, w + 0.145, 0.071, 0.276, '#564d45')
  curtains(k, h, x > 8 ? 0.52 : x < 3 ? 0.7 : 0.33, ['#c0beb8', '#888a89'])
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.44, -2.08, 2.09, 2.93, 0.082, '#877b69')
    for (const s of [-1, 1]) k.box(s * 1.011, 1.44, -1.08, 0.063, 2.92, 1.94, '#9a8b7b')
    k.box(0, 2.605, -1.08, 1.98, 0.09, 1.94, '#c1bbac')
    k.box(0, 0.47, -1.08, 1.965, 0.922, 1.905, '#72503f')
    k.box(0, 0.93, -1.08, 1.98, 0.105, 1.94, '#95704f')
    if (x < 3) {
      k.box(0, 1.59, -1.96, 1.25, 0.72, 0.102, '#584234')
      k.box(0, 1.59, -1.895, 1.17, 0.64, 0.037, '#bab099')
      return
    }
    if (x < 8) {
      // Cupboards over a kitchen shelf. A pair of jars on the return.
      for (const s of [-1, 1]) {
        k.box(s * 0.38, 2.013, -1.813, 0.736, 0.66, 0.401, '#cbc1a7')
        k.box(s * 0.071, 1.852, -1.599, 0.025, 0.165, 0.044, '#584b43')
        k.cyl(s * 0.106, 1.123, -0.504, 0.077, 0.079, 0.288, s === 1 ? '#94735b' : '#ccc4b2', 8)
        k.cyl(s * 0.106, 1.267, -0.504, 0.081, 0.081, 0.036, '#6a5845', 8)
      }
      return
    }
    k.box(-0.142, 1.595, -1.882, 1.51, 0.049, 0.31, '#865f40')
    for (const [i, tint] of ['#374d59', '#996046', '#898875', '#b39981'].entries())
      k.box(i * 0.135 - 0.42, 1.781, -1.846, 0.127, 0.333, 0.237, tint)
    k.cyl(0.167, 1.029, -0.567, 0.108, 0.124, 0.097, '#51463e', 8)
    k.cyl(0.167, 1.279, -0.567, 0.016, 0.016, 0.466, '#50463b', 6)
    k.cyl(0.167, 1.523, -0.567, 0.101, 0.163, 0.185, '#cca877', 9)
  })
}

function familyFlats(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const windows = plan.options.displayWindows![1]
  const wall = plan.options.wall!
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    // Carry the meeting rail round the garden return and the inset wing.
    for (const side of plan.volumes[0].walls) {
      if (!side.openings.length) continue
      alongEdge(k, side.p, side.q, () => {
        for (const o of side.openings) {
          if (!'wW'.includes(o.letter)) continue
          if (!o.floor && side.source.includes(1) && Array.isArray(windows)) familyWindow(k, o, wall, windows)
          else k.box(o.x, (o.low + o.top) / 2, -0.042, o.w, 0.066, 0.031, white)
        }
      })
    }
    k.rod(7.598, 0, 0.059, 7.598, 5.329, 0.059, 0.049, '#2a2928', 8)
    k.rod(7.598, 5.31, 0.061, 7.598, 5.4, 0.371, 0.049, '#2a2928', 8)
    // The white fascia turns the brick corner. A second low canopy
    // shades the timber screen on the recessed return.
    k.box(5.41, 5.351, 0.361, 11.553, 0.104, 0.084, '#e7e5dc')
    k.box(11.166, 5.302, -3.538, 0.089, 0.107, 7.751, '#e1ded7')
    k.box(13.23, 2.662, -9.437, 2.468, 0.133, 1.577, '#6e6351')
    k.box(13.23, 2.743, -9.422, 2.535, 0.047, 1.645, 'zinc:#676c69')
    for (const u of [12.292, 14.031]) {
      k.box(u, 2.432, -10.121, 0.107, 0.412, 0.119, '#635745')
      k.rod(u, 2.264, -10.121, u, 2.614, -9.326, 0.058, '#7e6f53', 4)
    }
  })
}

export default {
  homes: { w117302485: familyFlats },
  *paint(k) {
    const at = south.at
    const flags = 'flags:#b6aa98'
    pave(
      k,
      [at(-0.23, 1.01), at(10.82, 0.98), at(11.58, 0.85), at(11.58, 1.85), at(-0.28, 1.94)],
      -0.023,
      flags
    )
    pave(k, [at(11.58, 3.34), at(11.58, -8.64), at(12.78, -8.64), at(12.81, 3.35)], -0.023, flags)
    pave(k, [at(11.01, -8.63), at(11.01, -10.23), at(14.36, -10.12), at(14.38, -8.61)], -0.023, flags)
    pave(k, [at(0.01, 0), at(10.8, 0), at(10.82, 0.98), at(-0.02, 1.01)], -0.017, 'soil:#62503f')
    rigid(k, k.ground(...picnic), () => k.at(picnic[0], 0, picnic[1], yaw, () => picnicTable(k)))
    yield
    for (const [u, out, h] of [
      [1.34, 0.52, 0.63],
      [3.63, 0.44, 0.9],
      [4.37, 0.54, 0.72],
      [7.79, 0.49, 0.92],
      [8.64, 0.53, 0.52],
      [9.66, 0.64, 0.63],
      [10.21, 0.59, 0.46],
      [11.19, -0.49, 1.16],
      [11.25, -1.45, 1.07],
      [11.21, -2.65, 0.97],
      [15.05, 0.71, 1.56],
      [15.12, 2.02, 1.36],
      [15.2, 3.49, 1.85],
    ]) {
      const [x, z] = at(u, out)
      shrub(k, x, z, h, h > 1.1 ? '#475a36' : '#617443')
    }
  },
} satisfies Place
