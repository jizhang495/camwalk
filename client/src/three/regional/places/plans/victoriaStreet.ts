import type { Vec2 } from '../../../../geo'
import { behind, facing, offsetAt, parkedRow, solids, type Thing } from '../../laidStreet'
import { backs, kerbs, victoria } from '../../parkerStreets'
import type { PlacePlan } from '../../places'

// Victoria Street from Clarendon Street to the Unitarian Church. The kerbs are in
// parkerStreets.ts. Seen in:
//   https://www.geograph.org.uk/photo/1131399 (23 December 2008), cars, pole, bay and plates
//   https://www.geograph.org.uk/photo/711187 (22 February 2008), from Emmanuel Road
//   https://www.geograph.org.uk/photo/710731 (22 February 2008), from Clarendon Street
//   https://www.geograph.org.uk/photo/5365210 (21 April 2017), yellow bicycle and trade bin at 19A
//   https://www.geograph.org.uk/photo/1131402 (23 December 2008), bicycles at the area of 8
// The cars stand where the 2022 height survey caught them, but for gaps to cross
// at the doors. Their models are illustrative.
const { victoriaNorth: north, victoriaSouth: south } = kerbs
export const bays: [side: 'north' | 'south', from: number, to: number][] = [
  ['north', 18.6, 93.6],
  ['south', 95.6, 111.4],
]
export const cars = [
  ...parkedRow(victoria, north, [
    [21.4, 3],
    [27.4, 0],
    [33.3, 6, true],
    [39.4, 2],
    [51, 4],
    [57, 1, true],
    [62.8, 6],
    [74.8, 5],
    [80.6, 2],
    [90.8, 4, true],
  ]),
  ...parkedRow(victoria, south, [
    [98.4, 1],
    [108.4, 0, true],
  ]),
]
const wall = (line: 'north' | 'south', s: number, out: number): Vec2 => {
  const right = offsetAt(line === 'north' ? backs.victoriaNorth : backs.victoriaSouth, s)
  return victoria.at(s, right - Math.sign(right) * (0.1 + out))
}
const thing = (line: 'north' | 'south', s: number, out: number, kind: number, turn = 0): Thing => ({
  at: wall(line, s, out),
  yaw: facing(victoria, line === 'north' ? north : south, s) + turn,
  kind,
})
export const bikes = [
  thing('north', 66, 0.28, 0, 0.05),
  thing('north', 68, 0.28, 7, Math.PI),
  thing('north', 73.4, 0.28, 2, 0.04),
  thing('south', 18.2, 0.3, 3, 0.05),
  thing('south', 62.4, 0.3, 5, -0.04),
]
export const bins = [
  thing('north', 114.2, 0.42, 1),
  thing('north', 103.4, 0.42, 0),
  thing('south', 26.8, 0.42, 0),
  thing('south', 27.6, 0.42, 2),
]
/** Purple trade bin beside the painted wall of 19A. */
export const tradeBin = { at: wall('south', 14.8, 0.72), yaw: facing(victoria, south, 14.8) }
export const pole = behind(victoria, south, 47.6, 0.34)
export const wires = [
  ...[26, 35, 43, 52, 60, 69].map((s): [number, number, number] => {
    const [x, z] = wall('north', s, -0.05)
    return [x, 5.6, z]
  }),
  ...[30, 38, 55, 64, 72].map((s): [number, number, number] => {
    const [x, z] = wall('south', s, -0.05)
    return [x, 5.6, z]
  }),
]
export const lamp = { at: behind(victoria, south, 94, 0.38), yaw: facing(victoria, south, 94) }
/** Grey lamp at the wall of the church: https://www.geograph.org.uk/photo/7818044 (16 July 2023). */
export const churchLamp = { at: wall('south', 120.3, 0.16), yaw: facing(victoria, south, 120.3) }
export const plates = [
  { at: behind(victoria, north, 70.2, 0.3), yaw: facing(victoria, north, 70.2) },
  { at: behind(victoria, north, 17.4, 0.3), yaw: facing(victoria, north, 17.4) },
  { at: behind(victoria, south, 21.4, 0.34), yaw: facing(victoria, south, 21.4) },
]

export default {
  bounds: [583, -140, 704, -72],
  ways: ['w147495433'],
  unraised: ['w147495433'],
  solids: [
    ...solids.cars(cars),
    ...solids.bins(bins),
    ...solids
      .bins([{ ...tradeBin, kind: 0 }])
      .map(([, outline, height]): ReturnType<typeof solids.bins>[number] => ['trade-bin', outline, height]),
    ...solids.bikes(bikes),
    ...solids.posts('pole', [pole], 0.3, 8),
    ...solids.posts('lamp', [lamp.at, churchLamp.at], 0.18, 6),
    ...solids.posts(
      'plate',
      plates.map(({ at }) => at),
      0.1,
      2.6
    ),
  ],
} satisfies PlacePlan
