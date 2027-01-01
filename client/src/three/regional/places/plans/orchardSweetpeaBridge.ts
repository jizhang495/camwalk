import type { PlacePlan } from '../../places'
import { coveredDrive } from '../../orchardCoveredDrives'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// Two separate service lanes under the houses at 36 and 39. The survey
// puts the second centreline near the doorway. The splayed left reveal
// allows it to continue right through into the court.
const red = frameAt([119.4, -3160.9], Math.atan2(-1.1, -13.1))
const buff = frameAt([207, -3170.3], Math.atan2(6.2, 7.5))
export const limit = 2.362
export const drives = {
  w262427078: coveredDrive(
    red,
    [0, 0, 0.603, 5.87, 13.146],
    [6.878, -0.034, 0.576, 5.824, 13.047],
    limit,
    7.189
  ),
  w262596726: coveredDrive(buff, [0, 0, 1.682, 5.963, 9.731], [6.721, 0, 1.527, 5.942, 9.815], limit, 8.269),
}
export const orchardSweetpeaPassages = {
  w262427078: drives.w262427078.footprint,
  w262596726: drives.w262596726.footprint,
}
export const posts = [red(6.215, 0.778), red(7.997, 0.779)]
export const ground: Yard = {
  paving: [
    { ring: drives.w262427078.upper, finish: 'asphalt:#605b59', y: -0.018 },
    {
      ring: [red(-5.881, -1.422), red(13.488, -0.093), red(15.551, 3.349), red(-5.649, 3.468)],
      finish: 'asphalt:#746965',
      y: -0.017,
    },
    { ring: drives.w262596726.upper, finish: 'herringbone:#927c64', y: -0.016 },
    {
      ring: [buff(-0.151, -0.136), buff(9.917, -0.049), buff(9.911, 4.886), buff(-0.389, 4.636)],
      finish: 'herringbone:#b69d81',
      y: -0.017,
    },
  ],
}
const { walls, solids } = guards(ground)
for (const [i, p] of posts.entries()) solids.push(['bollard-' + i, post(p, 0.101), 0.991])
export default {
  homes: ['w262427078', 'w262596726', 'w869928293'],
  bounds: [102, -3184, 220, -3150],
  walls,
  solids,
} satisfies PlacePlan
