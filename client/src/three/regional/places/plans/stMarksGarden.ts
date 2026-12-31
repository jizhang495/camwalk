import type { Vec2 } from '../../../../geo'
import { boxAt, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { trunks } from '../../yorkPlanting'

// North lawn of w174922647, Barton Road. The cross is OSM n6184564695.
// Estimate the two openings and planting from John Sutton, Geograph 7092141
// (10 Feb 2022). The church sits closer to the road in the map than in the
// height survey, so keep the mapped cross and lead the path round its east side.
export const cross: Vec2 = [-632.1, 828.06]
export const board: Vec2 = [-626.7, 827.45]
export const pole: Vec2 = [-623.45, 828.9]
export const sign: Vec2 = [-624.4, 825.87]
export const facing = Math.PI - 0.105

// Just inside the back of the raised pavement on w44960951.
const hedges: Vec2[][] = [
  [
    [-618.1, 826.36],
    [-627.4, 825.47],
  ],
  [
    [-630, 825.22],
    [-634.25, 824.76],
  ],
  [
    [-635.95, 824.57],
    [-645.2, 823.52],
  ],
]
export const planting: [number, number, number, string][] = [
  // Taller evergreen clump, then the gold-leaved shrub behind the flagpole.
  [-618.8, 829.3, 2.12, '#777f51'],
  [-619.6, 831.4, 2.93, '#718752'],
  [-621.65, 832.9, 1.86, '#6a7c42'],
  [-623.25, 833.35, 1.36, '#8d794e'],
  [-624.7, 833.2, 1.91, '#c4c654'],
  [-626.1, 833.25, 0.88, '#819d54'],
  [-628.15, 832.75, 0.78, '#788e4e'],
  [-629.25, 832.6, 0.83, '#718544'],
  // Back of the west lawn below the spreading crown, clear of the drive.
  [-643.95, 833.8, 2.35, '#647743'],
  [-644.55, 832.08, 1.75, '#5b6d3f'],
  [-644.68, 830.58, 1.54, '#53673d'],
]

export default {
  bounds: [-647, 822, -616, 836],
  // The private spur ends in the Red Bull yard. Its locked gate
  // (n14060881545) and the adjoining white screen belong to w174752202.
  closed: ['w209556881'],
  trees: [
    [-643.8, 827.8, 12, 13],
    // Bare branches at the left of 7092141. Estimate the summer crown
    // over the pub gate from John Sutton, Geograph 7846398, August 2024.
    [-617.1, 827.27, 7, 5.6],
  ],
  walls: hedges.map((line, i) => ['hedge-' + i, line, 0.68, 0.68]),
  solids: [
    ['memorial', boxAt(cross, facing, 1.65, 1.65), 4.15],
    ['noticeboard', boxAt(board, facing, 1.48, 0.2), 2.28],
    ...solids.posts('flagpole', [pole], 0.1, 6.1),
    ...solids.posts('sign', [sign], 0.09, 2.95),
    ...trunks(planting),
  ],
} satisfies PlacePlan
