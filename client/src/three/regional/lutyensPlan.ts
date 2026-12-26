import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidPost, type Solid } from './solidSpans'

// Trees beside the east corner of the Lutyens Building: the great willow over
// the river lawn and a clipped yew by the first staircase. The painters and
// the route planner read the same places. Both are scaled from photographs.
// https://gedmartin.net/martinalia-mainmenu-3/341-magdalene-cambridge-lutyens-building (November 2019)
// https://commons.wikimedia.org/wiki/File:1125505_II_MAGDALENE_COLLEGE,_BENSON_COURT_MAIN_BLOCK_Cambridge_20260523_0002.jpg
// https://www.geograph.org.uk/photo/743993 (22 March 2008)
export const willow = { at: [-115.4, -605.6] as Vec2, girth: 0.5, h: 10.2, r: 6.1 }
export const yew = { at: [-122.2, -626.8] as Vec2, r: 1.02, h: 3.6 }
/** Low stone edge round the bed of the yew, square with the front. */
export const yewBed = { w: 3, d: 2.3, h: 0.36, yaw: Math.atan2(49.4, -50.9) }

export const lutyensSolids: Solid[] = [
  solidPost('lutyens-willow', willow.at, 1, 3),
  solidPost('lutyens-yew', yew.at, 1.6, 3.4),
  solidBox('lutyens-yew-bed', frameAt(yew.at, yewBed.yaw), 0, 0, yewBed.w, yewBed.d, yewBed.h),
]
