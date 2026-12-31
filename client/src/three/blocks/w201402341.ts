import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import {
  apex,
  chimney,
  cottage,
  cut,
  east,
  eave,
  finish,
  front,
  rearWing,
  reed,
  ridge,
  top,
} from './grantCottages'
import { lights, lime, wall } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The half hip recorded in list entry 1309488 is at the east end.
// The tiled addition and its exposed chimney stand at the west.
function hip(k: Kit) {
  const hip = 4.655,
    edge = -0.282
  const high: P3 = [apex, top, ridge]
  const low: P3 = [edge, eave, front]
  const far: P3 = [edge, 2.893, -6.157]
  const a: P3 = [edge, hip, front + ((ridge - front) * (hip - eave)) / (top - eave)]
  const b: P3 = [edge, hip, far[2] + ((ridge - far[2]) * (hip - far[1])) / (top - far[1])]
  sheet(k, [low, [apex, eave, front], high, a], reed)
  sheet(k, [[apex, 2.296, -8.981], far, high], reed)
  sheet(k, [far, b, high], reed)
  sheet(k, [b, a, high], reed)
  const lower = ([x, y, z]: P3): P3 => [x, y - 0.273, z]
  for (const [l, r] of [
    [far, b],
    [b, a],
    [a, low],
  ])
    sheet(k, [lower(l), lower(r), r, l], cut)
  k.box((apex + edge) / 2, eave - 0.127, 0.248, apex - edge, 0.264, 0.753, '#493f32')
  k.at(0, 0, -5.813, -Math.PI / 2, () => {
    wall(k, 0, 5.813, 3.269)
    lights(k, 3.652, 2.054, 1.081, 0.942)
  })
  sheet(
    k,
    [
      [0, 3.266, -5.813],
      [0, 3.266, 0],
      [0, hip - 0.143, a[2]],
      [0, hip - 0.143, b[2]],
    ],
    lime
  )
}

export default {
  id: 'w201402341',
  name: '9 Coton Road',
  partOf: 'w179316483',
  view: [-1691.51, 2557.44, -1694.22, 2568.58, 2.926],
  ...finish,
  mass(k, b) {
    return cottage(k, b, 0, east, [2.967], 4.988, () => {
      hip(k)
      chimney(k, 2.862, 7.958)
      rearWing(k, 1.71, east)
      k.at(1.71, 0, -11.273, -Math.PI / 2, () => wall(k, 0, 5.479, 2.769))
      k.at(1.71, 0, -5.81, Math.PI, () => wall(k, 0, 1.71, 3.283))
    })
  },
} satisfies BuildingDetail
