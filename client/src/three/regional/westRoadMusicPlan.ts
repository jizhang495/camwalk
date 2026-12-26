import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// The hall stands 6.6 degrees off the map. U runs across it to the east and
// V along it to the south, both from the middle of the auditorium. The
// Environment Agency's 2022 surface, moved to the mapped outline, gives them.
export const hallCentre: Vec2 = [-695, 182]
export const hallTurn = 0.115
export const inHall = frameAt(hallCentre, hallTurn)

/** Outer walls of the low ranges, the clerestory and the auditorium. */
export const hall = {
  west: -12.4,
  east: 8.6,
  north: -14.9,
  south: 13.1,
  // The seven fins stand one bay apart, the first one bay from each end.
  bays: 8,
}

export const eastFront: [Vec2, Vec2] = [
  [-669.3, 213.5],
  [-677.2, 153.2],
]
const front = frameOf(...eastFront)

/** Entrance canopy, measured along the east front from its middle. The map puts
 * 11 West Road close to the hall, so it stands 3.4 metres north of the survey. */
export const canopy = { middle: 12.35, reach: 5.5, width: 5.7, low: 3.4, high: 3.95, pier: 0.75 }
export const piers: Vec2[] = [-1, 1].flatMap((s): Vec2[] => {
  const u = canopy.middle + s * (canopy.width / 2 - canopy.pier / 2 - 0.12)
  return [
    [u, canopy.reach - canopy.pier / 2 - 0.12],
    [u, canopy.pier / 2],
  ]
})
/** White cycle hoops on the south side of the canopy. */
export const hoops: Vec2[] = [6.2, 7.2, 8.2].map((u) => [u, 1.25])
export const hoop = { reach: 1.7, high: 0.82 }

/** The name board on the drive, with a yew hedge between it and the pavement. */
export const board = { at: [-664.7, 150] as Vec2, yaw: Math.PI - 0.12, wide: 2.6, low: 1, high: 2.95 }
export const yew: Vec2[] = [
  [-663.2, 148.1],
  [-676.5, 149.5],
]
export const yewSize = { deep: 0.85, high: 0.9 }

const boardAt = frameAt(board.at, board.yaw)
export const westRoadMusicSolids: Solid[] = [
  ...piers.map(([u, v], i) => solidBox(`music-pier-${i}`, front, u, v, canopy.pier, canopy.pier, canopy.low)),
  ...hoops.map(([u, v], i) => solidBox(`music-hoop-${i}`, front, u, v, 0.08, hoop.reach, hoop.high)),
  solidBox('music-board', boardAt, 0, 0, board.wide + 0.3, 0.14, board.high),
  ...solidLine('music-yew', yew, yewSize.deep, yewSize.high),
]
