import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Where everything stands on the long sides of the Stephen Hawking Building.
// Distances run from the north end of each side in metres.
//
// The mapped outline is 5 m shorter than the roof in the 2022 survey. A camera
// was fitted to four photographs with the outline stretched to the survey, and
// the results were pressed back into the mapped length. They agree to about
// 0.4 m where two photographs show one window. See the model for the pages.
export type Opening = {
  at: number
  w: number
  /** slot: three storeys of small windows. door: the same over a garden door. */
  kind: 'slot' | 'door' | 'stair' | 'entry' | 'grid' | 'bay' | 'garage'
  /** Half of the slot with the short window, seen from outside. */
  short?: 'L' | 'R'
  /** First storey with a window, where something else is below. */
  from?: number
}
const slots = (short: 'L' | 'R', at: number[]): Opening[] =>
  at.map((s, i) => ({ at: s, w: 1.6, kind: 'slot', short: i % 2 ? (short === 'L' ? 'R' : 'L') : short }))

export const west: Opening[] = [
  // From the tower of the University Library, 21 November 2006.
  ...slots('L', [2.2, 5.3, 8.1, 11.05]),
  // Tall and dark in that view, level with the north stair. Its bars are estimated.
  { at: 13.95, w: 2.5, kind: 'stair' },
  // Hidden by the redwood in every photograph. The rhythm is an estimate.
  { at: 17.4, w: 1.6, kind: 'slot', short: 'L', from: 1 },
  { at: 20.6, w: 1.6, kind: 'slot', short: 'R', from: 1 },
  { at: 19.9, w: 4.6, kind: 'garage' },
  ...slots('L', [23.8, 27]),
  // From the garden terrace, 15 July 2019.
  { at: 33, w: 3.9, kind: 'grid' },
  ...slots('L', [36.9, 39.9, 43.6]),
  { at: 47, w: 2.9, kind: 'stair' },
  { at: 50.4, w: 1.6, kind: 'door', short: 'R' },
  { at: 54.2, w: 1.7, kind: 'door', short: 'L' },
  { at: 58, w: 1.9, kind: 'door', short: 'R' },
]
export const east: Opening[] = [
  // From the lodge, 29 September 2006 and 4 January 2007.
  ...slots('L', [2.65, 7.2, 11.5]),
  { at: 15.6, w: 3, kind: 'entry' },
  ...slots('R', [19.35, 22.6, 26]),
  { at: 32.2, w: 7, kind: 'bay' },
  ...slots('L', [39.4, 43]),
  // Round the bend. The south stair and its door face the mapped path, the rest is estimated.
  ...slots('L', [46.4, 49.7]),
  { at: 53.3, w: 2.7, kind: 'entry' },
  ...slots('L', [57.7]),
]
export const pipes = {
  west: [9.6, 22.62, 29.6, 41.7, 52.2],
  east: [9.55, 21, 37.6, 47.9],
}

/**
 * The recess under the bay on the east side is open ground, 7 m wide and 2.3 m deep, with
 * a door at its back. The mapped outline runs along the bay above it. The corners are
 * measured on the curved wall of the model, from south to north.
 */
export const recess: [Vec2, Vec2, Vec2, Vec2] = [
  [-509.16, 177.49],
  [-511.24, 178.47],
  [-514.22, 172.14],
  [-512.14, 171.16],
]
const outline = region.buildings.find((b) => b.id === 'w26378100')?.points ?? []
/** Walking outline. A resurvey of the map falls back to its own outline. */
export const hawkingRing =
  outline.length === 26 ? [...outline.slice(0, 15), ...recess, ...outline.slice(16)] : undefined

/** Position of the roof’s middle strip between west and east, from north to south. */
export const strip: Vec2[] = [
  [0.095, 0.43],
  [0.16, 0.46],
  [0.24, 0.5],
  [0.34, 0.54],
  [0.45, 0.56],
  [0.56, 0.55],
  [0.65, 0.53],
  [0.73, 0.51],
  [0.8, 0.48],
  [0.87, 0.45],
  [1, 0.42],
]
/** Where the hipped north end meets the strip. */
export const apex = strip[0][0]
/** Pairs of vents beside the strip, and the round lantern, as shares of the roof. */
export const vents: Vec2[] = [
  [0.18, 0.54],
  [0.235, 0.57],
  [0.18, 0.31],
  [0.235, 0.34],
  [0.73, 0.58],
  [0.79, 0.555],
  [0.73, 0.39],
  [0.79, 0.36],
]
export const lantern: Vec2 = [0.456, 0.755]
