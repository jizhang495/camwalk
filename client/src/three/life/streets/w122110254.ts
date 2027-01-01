import { terrainHeight } from '@camwalk/shared'
import { map, office418, tables } from '../../regional/places/plans/sciencePark418'
import type { StreetLife } from '../districtRoster'

// Two colleagues on the facing benches of the central picnic table at w32554651.
// https://www.brocktoneverlast.com/portfolio/building-418-cambridge-science-park/
const [u, v] = tables[1]
const seatTop = terrainHeight(...map(u, v)) + 0.4645

function visitor(side: number): [number, number, number, number] {
  const [x, z] = map(u + side * 0.71, v + 0.386 - side * 0.139)
  return [x, z, office418[3] + (side * Math.PI) / 2, seatTop - terrainHeight(x, z)]
}

export default {
  walks: [[3, 0, 1.427, 12.317, 1.038, 1.22, 1]],
  stops: [],
  seats: [visitor(-1), visitor(1)],
} satisfies StreetLife
