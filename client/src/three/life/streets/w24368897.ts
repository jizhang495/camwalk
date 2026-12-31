import { terrainHeight } from '@camwalk/shared'
import { shelter, spin, tables, turn } from '../../regional/places/plans/bradfieldCentre'
import type { StreetLife } from '../districtRoster'

// The Bradfield Centre, w36539929. Visitors sit opposite one another
// at the lake end of the shelter. The table is level on a sloping bank.
// https://www.bradfieldcentre.com/assets/images/uploads/14.-The-Bradfield-Centre-2.jpg
const [u, v] = tables[2]
const seatTop = terrainHeight(...shelter([u, v])) + 0.4645

function guest(side: number): [number, number, number, number] {
  const [x, z] = shelter([u + side * 0.71, v - 0.427 - side * 0.118])
  return [x, z, turn + spin + (side * Math.PI) / 2, seatTop - terrainHeight(x, z)]
}

export default {
  walks: [
    [4, 0.157, 1.48, 13.81, 0.38, 1.19, 1],
    [6, 0, 2.22, 18.82, 1.48, 1.04, 2],
  ],
  stops: [],
  seats: [guest(-1), guest(1)],
} satisfies StreetLife
