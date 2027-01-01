import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// The simplified road loses the flush crossing n11420016212 at station
// 308.64 m. Keep the striped crossing and both sets of signal posts in
// the same frame. Leave the shared path w1383083466 clear on the north.
export const axis: Vec2[] = [
  [-630.7, 818.7],
  [-518.8, 829.4],
]
export const crossing = 68.69
export const at = (s: number, r: number) => offset(axis, s, r)
export const youngTree = at(12.32, -5.68)
export const heads = [at(crossing - 2.2, -5.9), at(crossing + 2.2, 4.28)]
export const lamp = at(58, -5.9)
// n533791211 Grantchester Street. The survey records a flag and no shelter.
export const stop = at(54.9, 4.34)

// Cambridge City Council, Barton Road street appraisal p.13:
// https://www.greatercambridgeplanning.org/media/sglbrhgx/suburbs-and-approaches-barton-road.pdf#page=17
// The beech hedge runs along the field, not around the public path.
// EA first returns on TL4055 indicate ~1.6 m by the crossing, rising
// to 2.7–3.5 m in front of no. 2. Leave the gate at n8662367746 clear.
export const notices: Vec2 = [-596.62, 812.77]
export const boardAngle = -0.96
export const path: Vec2[] = [
  [-623.68, 810.63],
  [-595.07, 815.42],
  [-576.46, 820.21],
]
export const north: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [
        [-620.36, 805.24],
        [-620.5, 807.35],
        [-615.1, 808.02],
        [-607.2, 810.27],
        [-595.95, 811.73],
      ],
      depth: 1.07,
      height: 2.89,
      tint: '#4c6832',
      sprays: 6,
    },
    {
      kind: 'leaves',
      line: [
        [-581.13, 814.81],
        [-581.32, 816.16],
        [-550, 819.09],
        [-519.2, 821.98],
        [-494.52, 824.31],
        [-489.18, 823.53],
      ],
      depth: 1.04,
      height: 1.59,
      tint: '#567138',
      sprays: 2,
    },
  ],
  // The surfaced cycleway fans out at the Clare Road entrance. Join
  // its near edge to the pavement before it runs behind the island.
  paving: [
    {
      ring: [at(-1.8, -5.76), at(-1.8, -9.46), at(7, -9.98), at(34.1, -7.85), at(34.1, -5.76)],
      finish: 'asphalt:#8e8c86',
      y: -0.024,
    },
  ],
}

// Trees of lower Barton Road, Grange Road, St Mark's Court and Clare Road. Places, heights and
// crowns are the peaks of the Environment Agency 1 m first return survey of 11 December 2019,
// so some have grown or gone since. A trunk can stand up to 4 m aside, clear of walls, paths
// and kerbs. Kinds are unknown.
export default {
  bounds: [-633, 804, -487, 831],
  walls: guards(north).walls,
  solids: [
    ['board', plot(notices, boardAngle, 1.02, 0.13), 2.2],
    ...solids.posts('sapling', [youngTree], 0.12, 2.3),
    ...solids.posts('crossing', heads, 0.13, 3.95),
    ...solids.posts('lamp', [lamp], 0.18, 6.2),
    ...solids.posts('flag', [stop], 0.11, 3),
  ],
  trees: [
    // Barton Road and its front gardens, from the west
    [-947.8, 804.2, 14, 12],
    [-944.6, 773.5, 15.7, 8],
    [-931.6, 775.4, 12.7, 10.5],
    [-916.8, 777.4, 9.6, 5],
    [-910.8, 771.8, 8.9, 7.5],
    [-904.8, 784.6, 12, 8],
    [-900.4, 779.8, 10.7, 3],
    [-877.8, 782.6, 16.3, 10],
    [-859.2, 769.2, 14.4, 12],
    [-848.8, 785.8, 13.3, 12],
    [-823.2, 788.1, 20.9, 10],
    [-813.2, 771.8, 7.3, 6],
    [-807.8, 788.8, 14.6, 12],
    [-773.6, 792.8, 14.6, 12],
    [-750.8, 795, 11.9, 9],
    [-746.2, 772.6, 10.3, 3],
    [-744.8, 789.8, 7.7, 6],
    [-727.2, 795.8, 9.6, 8],
    [-710.2, 797.8, 7.7, 6],
    [-680.2, 784.2, 15.3, 11],
    [-679.2, 768.8, 22.9, 11.5],
    [-678.2, 792.2, 11.2, 5],
    [-676.8, 801.2, 16.3, 11],
    [-663.2, 801.2, 10, 8],
    [-655.2, 771.2, 17, 12],
    [-648.8, 790.8, 7.2, 6],
    [-644.2, 806, 15.2, 12],
    [-643.2, 795.2, 10.6, 6],
    [-635.2, 773.2, 7.3, 6.5],
    [-633.9, 805, 13.2, 9],
    [-633.3, 792.2, 20.5, 7.5],
    // Clare Road to Hardwick Street. EA first and last returns show
    // overlapping canopies by the sports ground entrance and a broad crown just
    // north of the point where the segregated cycle path meets the road.
    [-627.08, 804.95, 12.3, 9.5],
    [-619.8, 808.06, 12.8, 10.2],
    [-601.2, 773.2, 15.2, 4],
    [-590.04, 814.05, 7.3, 7.1],
    // The distant crowns beyond the signals in the August 2024 view.
    // Two peaks overhang cycleway w48714564. Their trunks stand in
    // the verge east of the asphalt, 3.1 m or more from its centre.
    [-477.6, 855.3, 17.1, 13],
    [-467.3, 846.6, 13.3, 9],
    [-455.5, 821.6, 13, 6],
    [-451.9, 813.4, 12.3, 6],
    [-442.2, 808.3, 10.7, 9.4],
    [-430, 801.7, 11.8, 10],
    // Between Barton Road and Champneys Walk, west of Grange Road
    [-943.8, 706.8, 13.2, 8],
    [-938.8, 689.8, 9, 6.5],
    [-938.8, 675.8, 7, 5.5],
    [-932.2, 680.2, 10.6, 11],
    [-928.2, 692.8, 18.4, 12],
    [-922.2, 677.2, 7.3, 9.5],
    [-917.2, 716.8, 16.1, 4],
    [-912.2, 752.2, 12.3, 8.5],
    [-907.8, 686.2, 8.1, 4.5],
    [-902.2, 747.8, 16.7, 12],
    [-901.8, 715.8, 8.5, 10.5],
    [-893.2, 698.8, 10.1, 5],
    [-892.2, 677.2, 9.9, 7],
    // Grange Road and the gardens behind St Mark's Court
    [-876.5, 680.4, 10.3, 3],
    [-875.4, 762.6, 7.2, 5.5],
    [-874.8, 728.8, 13, 11.5],
    [-869.2, 696, 7.7, 9],
    [-860.2, 754.8, 13.9, 12],
    [-854.8, 686.2, 9.9, 6],
    [-854.8, 694.2, 9.3, 7.5],
    [-853, 704.2, 16.6, 12],
    [-852.8, 744.2, 15.4, 12],
    [-846.2, 720.2, 8.3, 7],
    [-837.2, 746.8, 12.3, 9],
    [-833.4, 673, 15.1, 3],
    [-828.2, 718.8, 12.4, 6],
    [-826, 673.4, 16.5, 6],
    [-821.2, 745.2, 8.8, 5],
    [-815.2, 714.8, 13.4, 9.5],
    [-815.2, 763.8, 7.3, 6],
    [-814.2, 672.8, 8.7, 6],
    [-812.2, 749.8, 14.9, 9],
    [-809.8, 731.2, 7.6, 9.5],
    [-809.2, 705.8, 10.4, 12],
    [-803.8, 674.2, 14.8, 5],
    [-795.2, 679.2, 12.8, 9],
    [-793.8, 745.2, 11.6, 3],
    [-787.8, 672.8, 8.6, 10],
    [-784.8, 689.2, 14.6, 11],
    [-778.2, 742.2, 10.1, 8.5],
    [-774.8, 726.2, 7.7, 8],
    [-771.2, 680.2, 8, 8],
    // St Mark's Court, Champneys Walk and Clare Road
    [-766.2, 732.8, 11.8, 7.5],
    [-763.8, 696.2, 8.2, 7.5],
    [-754.2, 725.8, 9.1, 4],
    [-738.9, 695.6, 15.9, 12],
    [-729.2, 705.2, 10.4, 7],
    [-720.8, 766.8, 10.3, 4],
    [-716.2, 733.2, 13.3, 5.5],
    [-715.8, 714.2, 14.1, 12],
    [-708.2, 755.2, 8.2, 4.5],
    [-707.2, 763.8, 9.9, 5.5],
    [-703.2, 746.8, 17.8, 8],
    [-692.8, 748.8, 9.3, 8],
    [-691.2, 762.8, 8.4, 9],
    [-615.8, 731.8, 20.6, 12],
    [-615.2, 744.8, 14.8, 7.5],
    [-613.2, 717.2, 10.2, 7],
    [-602.2, 729.2, 15.1, 5],
    [-599.2, 702.8, 9.2, 5],
    [-596.2, 758.2, 8.1, 3],
    [-589.8, 700.8, 7.6, 6],
  ],
} satisfies PlacePlan
