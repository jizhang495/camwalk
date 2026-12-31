import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { sheetSign } from '../kingStreetEast'
import { roadTwenty } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip, tuft } from '../ruralParts'
import plan, { sign } from './plans/grantchesterMillApproach'

const mill = region.roads.find((f) => f.id === 'w4159692')!
const shingle = 'aggregate:#d5ba9d'

// A small green footpath blade pointing north, fixed between two bands.
// The other end of this path has its own sign by the Old Vicarage.
function fingerpost(k: Kit) {
  const zinc = 'metal:#a5a49c'
  k.cyl(0, 1.15, 0, 0.037, 0.041, 2.5, zinc, 10)
  k.cyl(0, 2.4, 0, 0.036, 0.04, 0.014, zinc, 10)
  for (const y of [2.214, 2.343]) {
    k.cyl(0, y, 0, 0.044, 0.044, 0.018, 'metal:#cfccc2', 10)
    k.box(0.068, y, 0, 0.076, 0.014, 0.019, zinc)
  }
  k.at(0.062, 2.278, 0, 0, () => {
    const paint = 'enamel:#193d32'
    k.box(0.111, 0, 0, 0.222, 0.137, 0.014, paint)
    for (const z of [-0.007, 0.007]) k.tri([0.222, -0.069, z], [0.267, 0, z], [0.222, 0.069, z], paint)
    sheetSign(
      k,
      [0.133, 0, 0.009],
      0.266,
      0.137,
      1040,
      (ctx, w, h) => {
        ctx.scale(w / 266, h / 137)
        ctx.strokeStyle = ctx.fillStyle = '#f7f5ea'
        ctx.lineWidth = 6
        ctx.lineJoin = 'round'
        ctx.stroke(new Path2D('M5 5H218L260 68L218 132H5Z'))
        ctx.fill(new Path2D('M185 24H204L234 68L204 112H185L215 68Z'))
        ctx.textAlign = 'center'
        ctx.font = 'bold 42px Arial'
        ctx.fillText('Public', 98, 59, 164)
        ctx.fillText('Footpath', 98, 105, 164)
      },
      { clear: true }
    )
  })
}

export default {
  // The shingle broadens to the garage door. Stop under the back of the
  // dropped pavement, leaving Mill Way and the bridge surface intact.
  ribbon(k, _way, _index, section) {
    strip(k, section, -1.8, 1.8, shingle, -0.021, 0, 17.4 / section.d)
    pave(
      k,
      [
        [-1378.3, 3151],
        [-1372.68, 3151],
        [-1372.58, 3156.35],
        [-1374.9, 3156.43],
        [-1378.9, 3156.12],
      ],
      -0.021,
      shingle,
      gravelUV
    )
  },
  *paint(k) {
    // The westbound roundel replaces the older SLOW lettering in
    // https://www.geograph.org.uk/photo/5054720 (30 July 2016).
    roadTwenty(k, [-1381.05, 3160.49], Math.atan2(13, 1.1))
    terrain(k, () => {
      for (let i = 0; i <= 2; i++) {
        const s = roadSection(mill, i)
        const start = i === 0 ? 10 / s.d : 0
        const end = i === 2 ? 3.8 / s.d : 1
        for (const gap of [0.18, 0.32])
          strip(k, s, s.half - gap - 0.061, s.half - gap, 'marking:#d7b653', -0.002, start, end)
      }
    })
    rigid(k, k.ground(...sign), () => k.at(sign[0], 0, sign[1], Math.PI / 2 + 0.1, () => fingerpost(k)))
    yield
    for (const [side, line, depth, height] of plan.walls)
      clippedHedge(k, line, height, depth, side === 'drive' ? '#526b33' : '#4c6b38')
    shrub(k, -1367.16, 3155.15, 0.71)
    shrub(k, -1372.49, 3155.27, 0.49)
    for (let i = 0; i < 31; i++) {
      const x = -1367.42 - 0.16 * i
      tuft(k, x, 3155.44 + i * 0.015 + Math.sin(i * 9) * 0.11, 0.13 + (i % 4) * 0.029, '#7e8d45')
    }
  },
} satisfies Place
