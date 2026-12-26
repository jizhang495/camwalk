import type { Vec2 } from '../../../../geo'
import { behind, boxAt, facing, offsetAt, parkedRow, solids, type Thing } from '../../laidStreet'
import { backs, earl, kerbs } from '../../parkerStreets'
import type { PlacePlan } from '../../places'

// Earl Street from Emmanuel Road to Clarendon Street. The kerbs are in
// parkerStreets.ts. Seen in:
//   https://www.geograph.org.uk/photo/5469291 (20 July 2017), bays, pole and plates
//   https://www.geograph.org.uk/photo/710726 (22 February 2008), lamp and bins by Clarendon Street
//   https://www.geograph.org.uk/photo/1182394 (17 February 2009), bicycles at 2 and 2A
// The cars stand where the 2022 height survey caught them, in the bays on the
// south side in the west and on the north side from 14 on. Their models are illustrative.
const { earlNorth: north, earlSouth: south } = kerbs
export const bays: [side: 'north' | 'south', from: number, to: number][] = [
  ['south', 33.6, 57.4],
  ['north', 59, 118.4],
]
export const cars = [
  ...parkedRow(earl, south, [
    [36.6, 4],
    [42.6, 1],
    [54.4, 6, true],
  ]),
  ...parkedRow(earl, north, [
    [61.8, 2],
    [67.8, 5, true],
    [73.6, 4],
    [79.6, 0],
    [91.2, 3, true],
    [97.2, 1],
    [103.2, 6],
    [109.4, 2, true],
    [115.4, 4],
  ]),
]
const wall = (line: 'north' | 'south', s: number, out: number): Vec2 => {
  const right = offsetAt(line === 'north' ? backs.earlNorth : backs.earlSouth, s)
  return earl.at(s, right - Math.sign(right) * (0.1 + out))
}
const thing = (line: 'north' | 'south', s: number, out: number, kind: number, turn = 0): Thing => ({
  at: wall(line, s, out),
  yaw: facing(earl, line === 'north' ? north : south, s) + turn,
  kind,
})
export const bikes = [
  thing('north', 29.4, 0.3, 5, 0.05),
  thing('north', 33.6, 0.3, 2, Math.PI - 0.04),
  thing('north', 35.5, 0.3, 7, 0.06),
]
export const bins = [
  thing('south', 129.6, 0.45, 0),
  thing('south', 130.4, 0.45, 0),
  thing('north', 120.6, 0.42, 0),
]
/** Timber pole with the wires of both terraces. */
export const pole = behind(earl, south, 84, 0.34)
/** Ends of its wires: at the eaves of the homes nearby. */
export const wires = [
  ...[61, 70, 79, 90, 99, 108].map((s): [number, number, number] => {
    const [x, z] = wall('north', s, -0.05)
    return [x, 6, z]
  }),
  ...[66, 74, 91, 98, 106].map((s): [number, number, number] => {
    const [x, z] = wall('south', s, s < 81.5 ? -1.2 : -0.05)
    return [x, s < 81.5 ? 7.4 : 5.7, z]
  }),
]
export const lamp = { at: behind(earl, south, 116.5, 0.4), yaw: facing(earl, south, 116.5) }
/** Posts of the parking plates, at both ends of the bays. */
export const plates = [
  { at: behind(earl, north, 58.6, 0.32), yaw: facing(earl, north, 58.6) },
  { at: behind(earl, north, 88, 0.32), yaw: facing(earl, north, 88) },
  { at: behind(earl, south, 58, 0.34), yaw: facing(earl, south, 58) },
  { at: behind(earl, south, 121.6, 0.34), yaw: facing(earl, south, 121.6) },
]
/** Low name plate at the garden wall of 13. */
export const sign = { at: wall('north', 10.2, 0.14), yaw: facing(earl, north, 10.2) }

export default {
  bounds: [609, -189, 733, -120],
  ways: ['w22117876'],
  unraised: ['w22117876'],
  solids: [
    ...solids.cars(cars),
    ...solids.bins(bins),
    ...solids.bikes(bikes),
    ...solids.posts('pole', [pole], 0.3, 8),
    ...solids.posts('lamp', [lamp.at], 0.18, 6),
    ...solids.posts(
      'plate',
      plates.map(({ at }) => at),
      0.1,
      2.6
    ),
    ['sign', boxAt(sign.at, sign.yaw, 1.2, 0.12), 0.7],
  ],
} satisfies PlacePlan
