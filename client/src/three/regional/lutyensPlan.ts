import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, frameOf, solidBox, solidPost, type Solid } from './solidSpans'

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

// ---- Twenty-five equal bays along the court, with a staircase door in the third of each five
export const bay = 2.78,
  bays = 25
export const numbers = Array.from({ length: bays }, (_, i) => i + 1)
export const stair = (i: number) => i % 5 === 3
export const place = (i: number, w: number) => (i - (bays + 1) / 2) * bay + w / 2
/** Sill of a staircase door over the level of the building, where the ground lies at `grade`. */
export const sillAt = (grade: number) => Math.max(0.36, grade + 0.05)
/** Two worn steps before each door: middle and depth out from the wall, width, and drop from the sill. */
export const doorSteps = [
  { out: 0.24, deep: 0.62, w: 1.9, drop: 0 },
  { out: 0.52, deep: 0.7, w: 2.2, drop: 0.16 },
]
/** Towards the river the steps are too high to walk over. */
const highSteps = (): Solid[] => {
  const ring = region.buildings.find((b) => b.id === 'w23694373')?.points
  if (!ring) return []
  const [, east, north] = ring,
    at = frameOf(east, north),
    heights = ring.map(([x, z]) => terrainHeight(x, z)).sort((a, b) => a - b),
    level = (heights[1] + heights[2]) / 2
  return numbers.filter(stair).flatMap((i) => {
    const x = place(i, 0),
      ground = terrainHeight(...at(x, 0.4)) - level
    return doorSteps.flatMap(({ out, deep, w, drop }, j) => {
      const height = sillAt(ground) - drop - ground
      return height > 0.35 ? [solidBox(`lutyens-step-${i}-${j}`, at, x, out, w, deep, height)] : []
    })
  })
}

export const lutyensSolids: Solid[] = [
  ...highSteps(),
  solidPost('lutyens-willow', willow.at, 1, 3),
  solidPost('lutyens-yew', yew.at, 1.6, 3.4),
  solidBox('lutyens-yew-bed', frameAt(yew.at, yewBed.yaw), 0, 0, yewBed.w, yewBed.d, yewBed.h),
]
