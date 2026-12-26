import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { brooksideRings } from './brooksideWalls'
import { hotelOverhead } from './eddingtonHotelPlan'
import { marketLane } from './eddingtonMarketLane'
import { fennersRoofs } from './fennersPassage'
import { glassHalls } from './places/plans/mathsCentre'
import { hallBay } from './places/plans/stAndrewsBend'
import { foundationLevel } from '../foundations'
import { lodgeCeilings, lodgeOpening } from './stEdmundsAccess'
import { schoolOutline, schoolWing } from './unionSchoolFront'
import { whiteSwanRing } from './whiteSwanPlan'
import { region } from '../../geo/region'
import { doors, toMap, type UV } from './rayDolbyDecks'

// The map draws one outline for all storeys. These buildings stand open below
// or beside an upper floor, so walkers need the outline of the lower walls.
// The map and the models keep the original.
const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []

const dolby = 'r17935287',
  mott = 'w14473333'
/** The open corner below the south terrace, on the first floor and in the garden under it. */
const corner = [
  [0, doors.pier],
  [doors.line, doors.pier],
  [doors.line, doors.wall],
  [doors.recess, doors.wall],
  [doors.recess, 1.7],
  [0, 1.7],
].map((p) => toMap(p as UV))
const ring = points(dolby),
  // The outline runs south from the west end of this corner to the avenue.
  start = ring.findIndex(([x, z], i) => {
    const [u, v] = toMap([0, 0]),
      [p, q] = ring[(i + 1) % ring.length]
    return Math.hypot(p - u, q - v) < 0.1 && Math.hypot(x - u, z - v) > 20
  })
const lab = points(mott)

/** Walking outline by building. A resurvey of the map falls back to its own outline. */
export const openRings = new Map<string, Vec2[]>()
for (const [id, ring] of brooksideRings(points)) openRings.set(id, ring)
const lodge = lodgeOpening(points('w60375445'))
if (lodge) openRings.set('w60375445', lodge)
const unionWing = region.buildings.find((b) => b.id === schoolWing)
if (unionWing) openRings.set(schoolWing, schoolOutline(unionWing))
// The White Swan's entrance cuts across the corner of Mill Road and Kingston Street.
const swan = points('w134949669')
if (swan.length === 8) openRings.set('w134949669', whiteSwanRing(swan))
if (start >= 0) openRings.set(dolby, [...ring.slice(0, start + 1), ...corner, ...ring.slice(start + 1)])
if (lab.length === 10)
  openRings.set(
    mott,
    lab.filter((_, i) => i !== 3 && i !== 4)
  )

/** Upper storeys and door canopies above open ground, as ceilings for the camera. */
export const overhead: { roof: Vec2[]; low: number; high: number }[] =
  lab.length === 10 ? [{ roof: lab.slice(2, 6), low: 12.9, high: 16.8 }] : []

overhead.push(...fennersRoofs, ...hotelOverhead, ...lodgeCeilings)
// The low canopy spans the path from St Andrew’s Hall to its annexe.
const hall = region.buildings.find((b) => b.id === 'w114457677')
if (hall?.points.length === 16) {
  const floor = foundationLevel(hall)
  overhead.push({ roof: hallBay(9.28, 15.36, 9.01, 11.65), low: floor + 3.15, high: floor + 3.38 })
}
if (marketLane) {
  openRings.set(marketLane.id, marketLane.solid)
  overhead.push(marketLane.ceiling)
}
// The outside walk passes below the terrace edge between the maths
// pavilion windows and the solid brick stairs.
for (const { id, first, roof, wall } of glassHalls) {
  const outline = points(id)
  if (!roof.every(([x, z], i) => outline[first + i]?.[0] === x && outline[first + i]?.[1] === z)) continue
  openRings.set(id, [...outline.slice(0, first), ...wall, ...outline.slice(first + roof.length)])
  overhead.push({ roof, low: 8.93, high: 9.35 })
}

// The zinc canopy over the west doors of the Maxwell Centre, and the cheek on
// each side of it, as modelled in blocks/w390253291.ts.
const [from, to] = points('w390253291').slice(6)
if (from && to) {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1]),
    [x, z] = [(to[0] - from[0]) / w, (to[1] - from[1]) / w]
  /** Metres along the front from the doors, and out from the wall. */
  const front = (along: number, out: number): Vec2 => {
    const u = w / 2 + 11.9 + along
    return [from[0] + u * x - out * z, from[1] + u * z + out * x]
  }
  const floor = terrainHeight(...front(0, 0.3))
  for (const [l, r, low, high] of [
    [-2.68, 2.68, 3.9, 4.2],
    [-2.68, -2.44, 2.45, 3.9],
    [2.44, 2.68, 2.45, 3.9],
  ])
    overhead.push({
      roof: [front(r, 0), front(l, 0), front(l, 1.8), front(r, 1.8)],
      low: floor + low,
      high: floor + high,
    })
}

/** Walls that a camera on a raised floor beside them could otherwise look over, in metres. */
export const tallWalls = new Map([[dolby, 11]])
