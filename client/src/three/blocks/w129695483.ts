import { paintMillcroftCourt } from '../regional/romseyHouses'
import type { BuildingDetail } from './types'

// Millcroft Court, flats of two floors behind the post office on Mill Road.
//
// Measured: the three hipped roofs, in the survey of the Environment Agency of December 2019.
// Estimates: bricks, windows, doors and porches. No photograph of the flats was found.
export default {
  id: 'w129695483',
  name: 'Millcroft Court',
  view: [1931.5, 787, 1942.2, 813.6, 3.6],
  eaves: 5.45,
  mass: paintMillcroftCourt,
} satisfies BuildingDetail
