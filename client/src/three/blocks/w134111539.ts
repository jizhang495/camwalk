import { eastPair } from '../regional/millPairs'
import type { BuildingDetail } from './types'

// Pair of houses with one low brick room and one in render before their fronts.
//   https://capturingcambridge.org/mill-road-area/mill-road/286-mill-road/ (picture of 30 August 2021)
export default {
  id: 'w134111539',
  name: 'Pair of houses east of 278 Mill Road',
  view: [2154.2, 763.2, 2155.6, 770, 2.6],
  wall: '#94855f',
  roof: '#54423a',
  roofRise: 2.17,
  eaves: 5.65,
  mass: eastPair,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
