import type { Vec2 } from '../../../../geo'
import { behind, boxAt, facing, offsetAt, solids, type Thing } from '../../laidStreet'
import { backs, kerbs, parker, terrace } from '../../parkerStreets'
import type { PlacePlan } from '../../places'

// Parker Street from Parker's Piece to Emmanuel Road. The kerbs are in
// parkerStreets.ts. Seen in:
//   https://www.geograph.org.uk/photo/710742 (22 February 2008), looking west from Park Lodge
//   https://www.geograph.org.uk/photo/3815280 (26 October 2013), bins at the arches of 1 to 6
//   https://www.geograph.org.uk/photo/6027806 (29 August 2018), black lamp at Emmanuel House
//   https://www.geograph.org.uk/photo/6027807 (29 August 2018), grey column at the Hostel
//   https://www.geograph.org.uk/photo/710735 (22 February 2008), traffic lights at the Piece
//   https://www.geograph.org.uk/photo/7176434 (26 June 2021), sign of Park Terrace
const { parkerNorth: north, parkerSouth: south } = kerbs
const wall = (line: 'north' | 'south', s: number, out: number): Vec2 => {
  const right = offsetAt(line === 'north' ? backs.parkerNorth : backs.parkerSouth, s)
  return parker.at(s, right - Math.sign(right) * (0.1 + out))
}
const thing = (s: number, out: number, kind: number, turn = 0): Thing => ({
  at: wall('north', s, out),
  yaw: facing(parker, north, s) + turn,
  kind,
})
export const bikes = [thing(45.4, 0.26, 5, 0.03), thing(48.6, 0.26, 2, Math.PI), thing(50.5, 0.26, 7, 0.04)]
export const bins = [thing(84.6, 0.36, 0, 0.04), thing(110.8, 0.36, 0, -0.03)]
/** The black lamp stands against the low wall of the House, at the back of the narrow pavement. */
export const blackLamps = [{ at: wall('south', 121.4, 0.3), yaw: facing(parker, south, 121) }]
export const greyLamps = [92, 57, 25].map((s) => ({
  at: behind(parker, south, s, 0.4),
  yaw: facing(parker, south, s),
}))
/** Lights for traffic towards the Piece, on both pavements. They look back along Parker Street. */
export const signals = [behind(parker, north, 13.2, 0.45), behind(parker, south, 12.6, 0.42)]
export const signalYaw = parker.yaw(12) + Math.PI / 2
export const bollard = behind(parker, north, 9.4, 0.5)
/** Name plate and grey cabinet between Park Terrace and the path along the Piece. Both face the Piece. */
export const terraceSign = terrace.at(15, -3.3),
  cabinet = terrace.at(12.9, -3.35),
  signYaw = terrace.yaw(14) + Math.PI

export default {
  bounds: [537, -92, 675, 3],
  ways: ['w172879649'],
  unraised: ['w172879649'],
  solids: [
    ...solids.bins(bins),
    ...solids.bikes(bikes),
    ...solids.posts(
      'lamp',
      [...blackLamps, ...greyLamps].map(({ at }) => at),
      0.18,
      6
    ),
    ...solids.posts('signal', signals, 0.2, 3.4),
    ...solids.posts('bollard', [bollard], 0.18, 1),
    ['terrace-sign', boxAt(terraceSign, signYaw, 1.4, 0.12), 0.75],
    ['cabinet', boxAt(cabinet, signYaw, 1.1, 0.42), 1.3],
  ],
} satisfies PlacePlan
