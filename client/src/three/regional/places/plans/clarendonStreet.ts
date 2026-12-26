import { clarendon, kerbs, lines } from '../../clarendonStreet'
import { behind, facing, offsetAt, parkedRow, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Clarendon Street from Jesus Terrace to Parker Street. The kerbs are in clarendonStreet.ts.
// Cars stand on the west side in https://www.geograph.org.uk/photo/1182410 (17 February 2009)
// and bicycles lean beside the vet in https://www.geograph.org.uk/photo/8450292 (2026).
// The models and places of both are illustrative.
export const cars = parkedRow(clarendon, kerbs.west, [
  [81.4, 2],
  [94.2, 3, true],
  [136.4, 6],
  [144.6, 4],
])
const wall = (s: number, out: number, kind: number, turn = 0): Thing => {
  const right = offsetAt(lines.back.west, s)
  return { at: clarendon.at(s, right - 0.12 - out), yaw: facing(clarendon, kerbs.west, s) + turn, kind }
}
export const bikes = [wall(77.6, 0.3, 2, 0.05), wall(82.6, 0.3, 5, Math.PI)]
export const bins = [wall(104.8, 0.42, 0), wall(43.6, 0.42, 1)]
export const plates = [72.4, 97].map((s) => ({
  at: behind(clarendon, kerbs.west, s, 0.3),
  yaw: facing(clarendon, kerbs.west, s),
}))

const end = clarendon.long
export default {
  bounds: [667, -182, 762, -13],
  ways: ['w3986857'],
  unraised: ['w3986857'],
  kerbs: {
    w3986857: {
      [-1]: [
        [0, 3, 4.7],
        [17, 3, 4.7],
        [27, 2.35, 4.6],
        [33, 2, 3.4],
        [106, 2.2, 3.7],
        [118, 2.6, 4.6],
        [130, 3, 4.8],
        [end, 3, 4.7],
      ],
      1: [
        [0, 3, 4.7],
        [27, 3, 5.3],
        [109, 3, 5],
        [end, 3, 4.6],
      ],
    },
  },
  solids: [
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ...solids.bins(bins),
    ...solids.posts(
      'plate',
      plates.map(({ at }) => at),
      0.1,
      2.6
    ),
  ],
} satisfies PlacePlan
