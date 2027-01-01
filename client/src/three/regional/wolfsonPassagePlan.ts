import type { Feature } from '../../geo'
import type { OpenFloor } from './homePlan'
import { ruler } from './laidStreet'

// Bredon House to M staircase, under the College Office. Distances along
// the garden front and out towards East Court. 1.5 m clear between jambs,
// estimated from the two paved approaches and the college photographs.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-visitors
export const link = { west: 20.6, east: 25.3, north: 0.759, south: 2.259 }
export const passageId = 'w137260094'
export function passageFloor(site: Feature): OpenFloor {
  const [a, b, c, d, e, f, g, h] = site.points
  const { at } = ruler([h, a])
  const { west, east, north, south } = link
  const nw = at(west, north),
    sw = at(west, south),
    se = at(east, south),
    ne = at(east, north)
  const mid = (north + south) / 2
  return {
    solid: [
      [a, nw, ne, d, e, f, g, h],
      [sw, b, c, se],
    ],
    ceilings: [[nw, sw, se, ne]],
    walks: [[at(west - 1, mid), at(east + 1, mid)]],
  }
}
