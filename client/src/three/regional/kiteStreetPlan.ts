import type { Vec2 } from '../../geo'

// Street furniture north of the Kite.
// Seen: the two timber poles on the north side of Maids' Causeway in the photographs of Nos 27 to 33
// and 39 to 53 (https://britishlistedbuildings.co.uk/101347789, autumn 2022), with a young plane beside
// the second one. The lantern on Fair Street on 23 April 2021, https://www.geograph.org.uk/photo/6815448.
// The columns on Jesus Lane in https://britishlistedbuildings.co.uk/101068782. The column on Brunswick Terrace
// in the particulars of No 9 (2025), https://www.rightmove.co.uk/properties/165689528.
// Measured: the planes and their height, from the Environment Agency survey of 2022.
// Estimates: every place to about two metres, and the wires. No bicycles are drawn against the area railings
// of 65 to 71 Jesus Lane: which railings hold one is not known, and they closed the pavement beside the areas.
type End = [x: number, y: number, z: number]
export const poles: { at: Vec2; high: number; ends: End[] }[] = [
  {
    at: [833, -432.3],
    high: 8.2,
    ends: [[818.4, 6.4, -438.6], [828.6, 6.6, -439.6], [837.6, 6.4, -440.4], [851, 6.6, -441.2], [834, 9.4, -417.2], [849.4, 9.6, -418.4]], // prettier-ignore
  },
  {
    at: [876.3, -437.3],
    high: 8.4,
    ends: [[859.4, 6.8, -442.1], [866, 6.8, -442.8], [880.4, 7, -444.2], [892.6, 7, -446.1], [900.4, 7, -447.8], [866.4, 9.6, -419.4], [886, 9.6, -421]], // prettier-ignore
  },
]
export const planes: [x: number, z: number, height: number, crown: number, genus: string][] = [
  [880.4, -438, 6.3, 4.2, 'Platanus'],
  [903.4, -441.8, 5.7, 4, 'Platanus'],
  [932.6, -447.3, 7.8, 5, 'Platanus'],
]
/** Heritage lantern beside the wall of 24 Maids' Causeway. */
export const fairLantern: Vec2 = [803.25, -397.8]
export const columns: { at: Vec2; yaw: number; high: number; black?: boolean }[] = [
  { at: [599.65, -429.05], yaw: Math.PI, high: 7.6, black: true },
  { at: [637.5, -420.75], yaw: Math.PI, high: 9 },
  { at: [901.05, -499.4], yaw: 1.35, high: 5.8 },
]
/** North edge of the lane before 65 to 71 Jesus Lane, where the pavement ends. */
export const laneKerb: Vec2[] = [
  [611.4, -431.1],
  [633.5, -426.6],
]
/**
 * Island of the Four Lamps junction between the arms of Jesus Lane. The other islands there are paved too,
 * https://www.geograph.org.uk/photo/8137470. The outline follows the mapped lanes, with blunt ends.
 */
export const islands: Vec2[][] = [
  [
    [625.7, -437.35],
    [628.9, -438.25],
    [629.25, -436.05],
    [625.7, -436.75],
  ],
  [
    [630.75, -438.75],
    [633.7, -440.55],
    [634.4, -440.3],
    [634.55, -434.95],
    [634.05, -434.6],
    [631.1, -435.65],
  ],
]
/** The whole space between the lanes. */
export const islandGround: Vec2[][] = [
  [
    [622.8, -436.85],
    [629.1, -438.9],
    [629.6, -435.4],
  ],
  [
    [630.4, -438.9],
    [634.9, -441.6],
    [635, -433.9],
    [630.9, -435.4],
  ],
]
