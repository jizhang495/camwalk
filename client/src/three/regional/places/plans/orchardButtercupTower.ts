import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Ties to the southern wall of w868477871. Both footways follow the
// openings in the hedges below the staircase and the pair of gables.
export const yaw = Math.atan2(2, 22.2)
const south = frameAt([34.7, -3118.4], yaw)
export const lamps = [south(-10.082, 9.857), south(13.368, 8.716)]
export const garden: Yard = {
  paving: [
    {
      ring: [south(-19.558, 0), south(-9.288, 0), south(-9.244, 4.462), south(-19.874, 4.458)],
      finish: 'flags:#bda387',
      y: -0.019,
    },
    {
      ring: [south(-9.388, 0), south(14.33, 0), south(14.266, 3.698), south(-9.381, 3.666)],
      finish: 'pavement:#9e806a',
      y: -0.018,
    },
    {
      ring: [south(-24.669, 0.258), south(-19.933, 0.127), south(-19.989, 5.372), south(-26.514, 5.367)],
      finish: 'herringbone:#98664e',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [south(-18.647, 1.719), south(-14.523, 1.717)],
      height: 1.179,
      depth: 0.856,
      tint: '#78823b',
    },
    {
      kind: 'leaves',
      line: [south(-13.937, 1.724), south(-11.501, 1.723)],
      height: 1.142,
      depth: 0.889,
      tint: '#596a32',
    },
    {
      kind: 'privet',
      line: [south(15.957, 1.217), south(18.847, 1.215)],
      height: 1.163,
      depth: 0.928,
      tint: '#6b732e',
    },
    {
      kind: 'leaves',
      line: [south(-20.144, 9.307), south(-10.369, 8.749), south(2.851, 8.639), south(12.402, 7.748)],
      height: 1.239,
      depth: 1.611,
      tint: '#485b29',
      sprays: 2.959,
    },
    {
      kind: 'leaves',
      line: [south(13.492, 7.383), south(19.573, 5.926), south(25.712, 4.435)],
      height: 1.157,
      depth: 1.158,
      tint: '#536c2d',
      sprays: 3.091,
    },
  ],
  shrubs: [
    [...south(-7.028, 1.268), 0.914, '#49552b'],
    [...south(-7.816, 1.383), 0.862, '#444f2f'],
    [...south(-6.477, 1.477), 0.686, '#64732f'],
    [...south(3.501, 7.614), 0.779, '#677537'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.141), 6.079])
for (const [u, w, d] of [
  [-12.686, 2.348, 0.487],
  [-5.487, 4.921, 0.594],
  [8.618, 4.384, 0.929],
]) {
  solids.push(['bay-' + u, plot(south(u, d / 2), yaw, w, d), 8.514])
}
for (const u of [-2.139, -0.221, 0.631, 5.211]) solids.push(['leg-' + u, post(south(u, 0.965), 0.061), 6.671])

export default {
  homes: ['w262226519', 'w262226520', 'w868477872', 'w868477871'],
  bounds: [7, -3132, 61, -3102],
  walls,
  solids,
} satisfies PlacePlan
