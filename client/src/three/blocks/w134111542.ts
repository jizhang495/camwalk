import { westPair } from '../regional/millPairs'
import type { BuildingDetail } from './types'

// Pair of houses with a low room, a square bay under orange tiles and rendered walls to the pavement.
//   https://capturingcambridge.org/mill-road-area/mill-road/278-mill-road/ (picture of 30 August 2021)
export default {
  id: 'w134111542',
  name: '278 Mill Road and the house beside it',
  view: [2140.6, 763.2, 2141.8, 769.7, 2.6],
  wall: '#94855f',
  roof: '#54423a',
  roofRise: 2.3,
  eaves: 5.72,
  mass: westPair,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
