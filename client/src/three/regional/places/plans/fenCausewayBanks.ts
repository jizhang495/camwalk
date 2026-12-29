import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Sheep's Green and Coe Fen around the main Cam crossing, w3993075.
// Heights from the EA 1 m first returns. Stems and crown spreads estimated
// from the returns and Roy Hughes, 21 May 2022, Geograph 7179880.
// https://www.geograph.org.uk/photo/7179880
// The nearest peak is at [41.55,754.41], east of the path and distinct
// from the mapped stem at [35,757.1]. Keep its foot off the path.
export const nearTree: [number, number, number, number] = [40.5, 754.5, 18.86, 12]

// Only the woody cores on the dry side of w169783540 impede walking.
const west: Vec2[] = [
  [42.7, 742.9],
  [44.7, 741.1],
  [46.35, 740],
]
const east: Vec2[] = [
  [68.95, 744.3],
  [68.65, 747.2],
  [66.9, 751.7],
]
// This stretch of the east bank is visible through the arch. End the
// scrub short of the north footway and the bridge's masonry return.
const north: Vec2[] = [
  [67.12, 705.33],
  [66.98, 709.6],
  [67.92, 715.35],
  [67.42, 718.1],
  [67.8, 722.35],
]

export default {
  bounds: [39, 703, 90, 760],
  trees: [
    nearTree,
    // The tall crowns overhang the eastern bank. Use one stem for the
    // overlapping peaks at [66.77,747.14] and [61.51,756.00].
    [67.8, 749.3, 27.9, 14],
    [69, 742.6, 15.6, 8],
    // On the north side the smaller crowns rise behind the parapet.
    // Keep a gap over the river between w395353419 and w3998382.
    [45.9, 710.3, 18.1, 12.2],
    [67.2, 713.8, 11.7, 8.5],
    [68.9, 720.2, 11.6, 7.8],
    [75.6, 719.4, 10, 8.1],
    [82.3, 726.7, 14.6, 12.1],
  ],
  walls: [
    ['west', west, 2.15, 3.6],
    ['east', east, 1.76, 2.16],
    ['north', north, 2.17, 3.34],
  ],
} satisfies PlacePlan
